import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export default function UserProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
  });

  const userProfile = useQuery(api.users.getCurrentUserProfile);
  const userRentals = useQuery(api.rentals.getUserRentals) || [];
  const updateProfile = useMutation(api.users.updateProfile);
  const returnMovie = useMutation(api.rentals.returnMovie);

  // Initialize form data when profile loads
  useState(() => {
    if (userProfile?.profile) {
      setFormData({
        firstName: userProfile.profile.firstName || '',
        lastName: userProfile.profile.lastName || '',
        phone: userProfile.profile.phone || '',
      });
    }
  });

  const activeRentals = userRentals.filter(rental => !rental.returned && rental.expiresAt > Date.now());
  const pastRentals = userRentals.filter(rental => rental.returned || rental.expiresAt <= Date.now());

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfile(formData);
      toast.success('Профиль обновлен');
      setIsEditing(false);
    } catch (error) {
      toast.error('Ошибка при обновлении профиля');
    }
  };

  const handleReturnMovie = async (rentalId: string) => {
    try {
      await returnMovie({ rentalId: rentalId as any });
      toast.success('Фильм возвращен');
    } catch (error) {
      toast.error('Ошибка при возврате фильма');
    }
  };

  if (!userProfile) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
        <p className="mt-4 text-gray-400">Загрузка профиля...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Мой профиль</h1>
        <p className="text-gray-400">Управление аккаунтом и арендами</p>
      </div>

      {/* Profile Information */}
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Информация о профиле</h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {isEditing ? 'Отмена' : 'Редактировать'}
          </button>
        </div>

        {isEditing ? (
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Имя</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Фамилия</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Телефон</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Сохранить изменения
            </button>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-400 mb-1">Email</h3>
              <p className="text-lg">{userProfile.user?.email}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-400 mb-1">Роль</h3>
              <p className="text-lg">
                {userProfile.profile?.role === 'admin' ? 'Администратор' :
                 userProfile.profile?.role === 'moderator' ? 'Модератор' : 'Пользователь'}
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-400 mb-1">Имя</h3>
              <p className="text-lg">
                {userProfile.profile?.firstName || 'Не указано'} {userProfile.profile?.lastName || ''}
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-400 mb-1">Телефон</h3>
              <p className="text-lg">{userProfile.profile?.phone || 'Не указан'}</p>
            </div>
          </div>
        )}
      </div>

      {/* Active Rentals */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">Активные аренды ({activeRentals.length})</h2>
        {activeRentals.length > 0 ? (
          <div className="space-y-4">
            {activeRentals.map((rental) => (
              <div key={rental._id} className="bg-gray-700 rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <img
                    src={rental.movie?.posterUrl}
                    alt={rental.movie?.title}
                    className="w-16 h-24 object-cover rounded"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/64x96/374151/9CA3AF?text=No+Image';
                    }}
                  />
                  <div>
                    <h3 className="text-lg font-semibold">{rental.movie?.title}</h3>
                    <p className="text-gray-400">Арендовано: {new Date(rental.rentedAt).toLocaleDateString()}</p>
                    <p className="text-gray-400">Истекает: {new Date(rental.expiresAt).toLocaleDateString()}</p>
                    <p className={`text-sm ${
                      rental.expiresAt - Date.now() < 24 * 60 * 60 * 1000 ? 'text-red-400' : 'text-green-400'
                    }`}>
                      {rental.expiresAt - Date.now() < 24 * 60 * 60 * 1000 ? 'Истекает скоро!' : 'Активна'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleReturnMovie(rental._id)}
                  className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Вернуть
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">У вас нет активных аренд</p>
        )}
      </div>

      {/* Rental History */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">История аренд ({pastRentals.length})</h2>
        {pastRentals.length > 0 ? (
          <div className="space-y-4">
            {pastRentals.slice(0, 10).map((rental) => (
              <div key={rental._id} className="bg-gray-700 rounded-lg p-4 flex items-center space-x-4">
                <img
                  src={rental.movie?.posterUrl}
                  alt={rental.movie?.title}
                  className="w-12 h-18 object-cover rounded"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/48x72/374151/9CA3AF?text=No+Image';
                  }}
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{rental.movie?.title}</h3>
                  <p className="text-gray-400 text-sm">
                    {new Date(rental.rentedAt).toLocaleDateString()} - {new Date(rental.expiresAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  rental.returned ? 'bg-green-600' : 'bg-red-600'
                }`}>
                  {rental.returned ? 'Возвращен' : 'Просрочен'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">История аренд пуста</p>
        )}
      </div>

      {/* Statistics */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">Статистика</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-red-500 mb-2">{userRentals.length}</div>
            <p className="text-gray-400">Всего аренд</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-500 mb-2">{activeRentals.length}</div>
            <p className="text-gray-400">Активных аренд</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-500 mb-2">
              ${userRentals.reduce((total, rental) => total + (rental.movie?.price || 0), 0).toFixed(2)}
            </div>
            <p className="text-gray-400">Потрачено всего</p>
          </div>
        </div>
      </div>
    </div>
  );
}
