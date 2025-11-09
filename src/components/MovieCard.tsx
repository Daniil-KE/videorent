import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface MovieCardProps {
  movieId: string;
  onBack: () => void;
  canEdit: boolean;
}

export default function MovieCard({ movieId, onBack, canEdit }: MovieCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [rentalDays, setRentalDays] = useState(1);
  
  const movie = useQuery(api.movies.getMovie, { movieId: movieId as any });
  const hasActiveRental = useQuery(api.rentals.hasActiveRental, { movieId: movieId as any });
  const userRentals = useQuery(api.rentals.getUserRentals) || [];
  
  const rentMovie = useMutation(api.rentals.rentMovie);
  const returnMovie = useMutation(api.rentals.returnMovie);
  const updateMovie = useMutation(api.movies.updateMovie);

  const activeRental = userRentals.find(
    rental => rental.movieId === movieId && !rental.returned && rental.expiresAt > Date.now()
  );

  const handleRent = async () => {
    try {
      await rentMovie({ movieId: movieId as any, days: rentalDays });
      toast.success('Фильм успешно арендован!');
    } catch (error) {
      toast.error('Ошибка при аренде фильма');
    }
  };

  const handleReturn = async () => {
    if (activeRental) {
      try {
        await returnMovie({ rentalId: activeRental._id });
        toast.success('Фильм возвращен');
      } catch (error) {
        toast.error('Ошибка при возврате фильма');
      }
    }
  };

  if (!movie) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
        <p className="mt-4 text-gray-400">Загрузка...</p>
      </div>
    );
  }

  if (isEditing && canEdit) {
    return <EditMovieForm movie={movie} onSave={() => setIsEditing(false)} onCancel={() => setIsEditing(false)} />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center text-gray-400 hover:text-white transition-colors"
      >
        ← Назад к каталогу
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Movie Poster */}
        <div className="lg:col-span-1">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full rounded-lg shadow-lg"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/400x600/374151/9CA3AF?text=No+Image';
            }}
          />
          
          {/* Rental Actions */}
          <div className="mt-6 space-y-4">
            {hasActiveRental ? (
              <div className="bg-green-800 p-4 rounded-lg">
                <p className="text-green-200 mb-2">✓ У вас есть активная аренда</p>
                {activeRental && (
                  <>
                    <p className="text-sm text-green-300">
                      До: {new Date(activeRental.expiresAt).toLocaleDateString()}
                    </p>
                    <button
                      onClick={handleReturn}
                      className="w-full mt-3 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
                    >
                      Вернуть фильм
                    </button>
                  </>
                )}
              </div>
            ) : movie.available ? (
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-lg font-bold text-red-500 mb-3">${movie.price}/день</p>
                <div className="mb-3">
                  <label className="block text-sm font-medium mb-2">Количество дней:</label>
                  <select
                    value={rentalDays}
                    onChange={(e) => setRentalDays(parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    {[1, 2, 3, 7, 14, 30].map(days => (
                      <option key={days} value={days}>
                        {days} {days === 1 ? 'день' : days < 5 ? 'дня' : 'дней'}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-sm text-gray-400 mb-3">
                  Итого: ${(movie.price * rentalDays).toFixed(2)}
                </p>
                <button
                  onClick={handleRent}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  Арендовать
                </button>
              </div>
            ) : (
              <div className="bg-gray-800 p-4 rounded-lg text-center">
                <p className="text-gray-400">Фильм недоступен для аренды</p>
              </div>
            )}
          </div>
        </div>

        {/* Movie Details */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-4xl font-bold">{movie.title}</h1>
            {canEdit && (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Редактировать
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm">
              {movie.genre}
            </span>
            <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
              {movie.year}
            </span>
            <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
              {movie.duration} мин
            </span>
            <div className="flex items-center bg-yellow-600 text-white px-3 py-1 rounded-full text-sm">
              <span className="mr-1">★</span>
              <span>{movie.rating}/10</span>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Описание</h2>
            <p className="text-gray-300 leading-relaxed">{movie.description}</p>
          </div>

          {movie.trailerUrl && (
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Трейлер</h2>
              <div className="aspect-video">
                <iframe
                  src={movie.trailerUrl}
                  className="w-full h-full rounded-lg"
                  allowFullScreen
                  title={`${movie.title} trailer`}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EditMovieForm({ movie, onSave, onCancel }: { 
  movie: any; 
  onSave: () => void; 
  onCancel: () => void; 
}) {
  const [formData, setFormData] = useState({
    title: movie.title,
    description: movie.description,
    genre: movie.genre,
    year: movie.year,
    duration: movie.duration,
    rating: movie.rating,
    posterUrl: movie.posterUrl,
    trailerUrl: movie.trailerUrl || '',
    price: movie.price,
    available: movie.available,
  });

  const updateMovie = useMutation(api.movies.updateMovie);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateMovie({
        movieId: movie._id,
        ...formData,
        trailerUrl: formData.trailerUrl || undefined,
      });
      toast.success('Фильм обновлен');
      onSave();
    } catch (error) {
      toast.error('Ошибка при обновлении фильма');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Редактировать фильм</h1>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ✕ Отмена
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Название</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Жанр</label>
            <input
              type="text"
              value={formData.genre}
              onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Год</label>
            <input
              type="number"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Длительность (мин)</label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Рейтинг (1-10)</label>
            <input
              type="number"
              min="1"
              max="10"
              step="0.1"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Цена ($)</label>
            <input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>
        </div>
        
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.available}
              onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
              className="mr-2"
            />
            Доступен для аренды
          </label>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Описание</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">URL постера</label>
          <input
            type="url"
            value={formData.posterUrl}
            onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">URL трейлера (опционально)</label>
          <input
            type="url"
            value={formData.trailerUrl}
            onChange={(e) => setFormData({ ...formData, trailerUrl: e.target.value })}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        
        <div className="flex space-x-4">
          <button
            type="submit"
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            Сохранить изменения
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
}
