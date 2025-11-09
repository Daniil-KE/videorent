import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface AdminPanelProps {
  onNavigate: (page: 'home' | 'catalog' | 'about' | 'admin' | 'profile' | 'movie') => void;
}

export default function AdminPanel({ onNavigate }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'movies' | 'users' | 'rentals' | 'add-movie'>('movies');
  
  const movies = useQuery(api.movies.getMovies, {}) || [];
  const users = useQuery(api.users.getAllUsers) || [];
  const rentals = useQuery(api.rentals.getAllRentals) || [];
  
  const deleteMovie = useMutation(api.movies.deleteMovie);
  const updateUserRole = useMutation(api.users.updateUserRole);

  const handleDeleteMovie = async (movieId: string) => {
    if (confirm('Вы уверены, что хотите удалить этот фильм?')) {
      try {
        await deleteMovie({ movieId: movieId as any });
        toast.success('Фильм удален');
      } catch (error) {
        toast.error('Ошибка при удалении фильма');
      }
    }
  };

  const handleRoleChange = async (userId: string, role: 'user' | 'moderator' | 'admin') => {
    try {
      await updateUserRole({ targetUserId: userId as any, role });
      toast.success('Роль пользователя обновлена');
    } catch (error) {
      toast.error('Ошибка при обновлении роли');
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Панель администратора</h1>
        <p className="text-gray-400">Управление системой VideoRent Pro</p>
      </div>

      {/* Tabs */}
      <div className="bg-gray-800 rounded-lg p-1">
        <div className="flex space-x-1">
          {[
            { id: 'movies', label: 'Фильмы' },
            { id: 'users', label: 'Пользователи' },
            { id: 'rentals', label: 'Аренды' },
            { id: 'add-movie', label: 'Добавить фильм' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-red-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Movies Tab */}
      {activeTab === 'movies' && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Управление фильмами</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-3">Название</th>
                  <th className="pb-3">Жанр</th>
                  <th className="pb-3">Год</th>
                  <th className="pb-3">Цена</th>
                  <th className="pb-3">Доступен</th>
                  <th className="pb-3">Действия</th>
                </tr>
              </thead>
              <tbody>
                {movies.map((movie) => (
                  <tr key={movie._id} className="border-b border-gray-700">
                    <td className="py-3">{movie.title}</td>
                    <td className="py-3">{movie.genre}</td>
                    <td className="py-3">{movie.year}</td>
                    <td className="py-3">${movie.price}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-sm ${
                        movie.available ? 'bg-green-600' : 'bg-red-600'
                      }`}>
                        {movie.available ? 'Да' : 'Нет'}
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        onClick={() => handleDeleteMovie(movie._id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Управление пользователями</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-3">Имя</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Роль</th>
                  <th className="pb-3">Действия</th>
                </tr>
              </thead>
              <tbody>
                {users.map((userWithProfile) => (
                  userWithProfile.user && (
                    <tr key={userWithProfile.user._id} className="border-b border-gray-700">
                    <td className="py-3">
                      {userWithProfile.profile?.firstName} {userWithProfile.profile?.lastName}
                    </td>
                    <td className="py-3">{userWithProfile.user!.email}</td>
                    <td className="py-3">
                      <select
                        value={userWithProfile.profile?.role || 'user'}
                        onChange={(e) => handleRoleChange(
                          userWithProfile.user!._id, 
                          e.target.value as any
                        )}
                        className="bg-gray-700 border border-gray-600 rounded px-2 py-1"
                      >
                        <option value="user">Пользователь</option>
                        <option value="moderator">Модератор</option>
                        <option value="admin">Администратор</option>
                      </select>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-sm ${
                        userWithProfile.profile?.role === 'admin' ? 'bg-red-600' :
                        userWithProfile.profile?.role === 'moderator' ? 'bg-yellow-600' :
                        'bg-blue-600'
                      }`}>
                        {userWithProfile.profile?.role === 'admin' ? 'Админ' :
                         userWithProfile.profile?.role === 'moderator' ? 'Модер' : 'Юзер'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Rentals Tab */}
      {activeTab === 'rentals' && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Управление арендами</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-3">Пользователь</th>
                  <th className="pb-3">Фильм</th>
                  <th className="pb-3">Дата аренды</th>
                  <th className="pb-3">Истекает</th>
                  <th className="pb-3">Статус</th>
                </tr>
              </thead>
              <tbody>
                {rentals.map((rental) => (
                  <tr key={rental._id} className="border-b border-gray-700">
                    <td className="py-3">
                      {rental.user.profile?.firstName} {rental.user.profile?.lastName}
                    </td>
                    <td className="py-3">{rental.movie?.title}</td>
                    <td className="py-3">
                      {new Date(rental.rentedAt).toLocaleDateString()}
                    </td>
                    <td className="py-3">
                      {new Date(rental.expiresAt).toLocaleDateString()}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-sm ${
                        rental.returned ? 'bg-gray-600' :
                        rental.expiresAt > Date.now() ? 'bg-green-600' : 'bg-red-600'
                      }`}>
                        {rental.returned ? 'Возвращен' :
                         rental.expiresAt > Date.now() ? 'Активна' : 'Просрочена'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Movie Tab */}
      {activeTab === 'add-movie' && (
        <AddMovieForm />
      )}
    </div>
  );
}

function AddMovieForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    genre: '',
    year: new Date().getFullYear(),
    duration: 0,
    rating: 0,
    posterUrl: '',
    trailerUrl: '',
    price: 0,
  });

  const addMovie = useMutation(api.movies.addMovie);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addMovie({
        ...formData,
        trailerUrl: formData.trailerUrl || undefined,
      });
      toast.success('Фильм добавлен успешно');
      setFormData({
        title: '',
        description: '',
        genre: '',
        year: new Date().getFullYear(),
        duration: 0,
        rating: 0,
        posterUrl: '',
        trailerUrl: '',
        price: 0,
      });
    } catch (error) {
      toast.error('Ошибка при добавлении фильма');
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Добавить новый фильм</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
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
        
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
        >
          Добавить фильм
        </button>
      </form>
    </div>
  );
}
