import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface HomePageProps {
  onNavigate: (page: 'home' | 'catalog' | 'about' | 'admin' | 'profile' | 'movie') => void;
  onSelectMovie: (movieId: string) => void;
}

export default function HomePage({ onNavigate, onSelectMovie }: HomePageProps) {
  const movies = useQuery(api.movies.getMovies, {}) || [];
  const userProfile = useQuery(api.users.getCurrentUserProfile);
  const userRentals = useQuery(api.rentals.getUserRentals) || [];

  const featuredMovies = movies.slice(0, 6);
  const activeRentals = userRentals.filter(rental => !rental.returned && rental.expiresAt > Date.now());

  const handleMovieClick = (movieId: string) => {
    onSelectMovie(movieId);
    onNavigate('movie');
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-red-900 to-gray-900 rounded-lg">
        <h1 className="text-5xl font-bold mb-6">Добро пожаловать в VideoRent Pro</h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Лучший сервис проката фильмов. Тысячи фильмов в высоком качестве доступны для аренды прямо сейчас.
        </p>
        <button
          onClick={() => onNavigate('catalog')}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors"
        >
          Перейти к каталогу
        </button>
      </section>

      {/* User Greeting */}
      {userProfile?.profile && (
        <section className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">
            Привет, {userProfile.profile.firstName}!
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Ваши активные аренды</h3>
              {activeRentals.length > 0 ? (
                <div className="space-y-2">
                  {activeRentals.slice(0, 3).map((rental) => (
                    <div key={rental._id} className="bg-gray-700 p-3 rounded">
                      <p className="font-medium">{rental.movie?.title}</p>
                      <p className="text-sm text-gray-400">
                        До: {new Date(rental.expiresAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">У вас нет активных аренд</p>
              )}
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Статистика</h3>
              <div className="bg-gray-700 p-4 rounded">
                <p>Всего аренд: {userRentals.length}</p>
                <p>Активных: {activeRentals.length}</p>
                <p>Роль: {userProfile.profile.role === 'admin' ? 'Администратор' : 
                         userProfile.profile.role === 'moderator' ? 'Модератор' : 'Пользователь'}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Movies */}
      <section>
        <h2 className="text-3xl font-bold mb-8">Рекомендуемые фильмы</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredMovies.map((movie) => (
            <div
              key={movie._id}
              className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all cursor-pointer"
              onClick={() => handleMovieClick(movie._id)}
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-64 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/300x400/374151/9CA3AF?text=No+Image';
                }}
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{movie.title}</h3>
                <p className="text-gray-400 text-sm mb-2">{movie.genre} • {movie.year}</p>
                <p className="text-red-500 font-bold">${movie.price}/день</p>
                <div className="flex items-center mt-2">
                  <span className="text-yellow-400">★</span>
                  <span className="ml-1 text-sm">{movie.rating}/10</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-gray-800 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Почему выбирают нас</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-red-500 mb-2">{movies.length}+</div>
            <p className="text-gray-400">Фильмов в каталоге</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-red-500 mb-2">HD</div>
            <p className="text-gray-400">Качество видео</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-red-500 mb-2">24/7</div>
            <p className="text-gray-400">Доступность</p>
          </div>
        </div>
      </section>
    </div>
  );
}
