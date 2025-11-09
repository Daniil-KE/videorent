export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold mb-6">О VideoRent Pro</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Мы предоставляем лучший сервис проката фильмов с 2020 года, 
          делая кинематограф доступным для каждого.
        </p>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-800 rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">Наша миссия</h2>
        <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
          Мы стремимся сделать качественные фильмы доступными для всех, 
          предоставляя удобную платформу для аренды с широким выбором 
          контента и справедливыми ценами.
        </p>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Почему выбирают нас</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">🎬</div>
            <h3 className="text-xl font-semibold mb-3">Огромный каталог</h3>
            <p className="text-gray-400">
              Тысячи фильмов всех жанров и годов выпуска
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">💎</div>
            <h3 className="text-xl font-semibold mb-3">HD качество</h3>
            <p className="text-gray-400">
              Все фильмы доступны в высоком разрешении
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3">Мгновенный доступ</h3>
            <p className="text-gray-400">
              Начните просмотр сразу после аренды
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-3">Доступные цены</h3>
            <p className="text-gray-400">
              Справедливые цены на аренду для всех
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-3">Безопасность</h3>
            <p className="text-gray-400">
              Защищенные платежи и данные пользователей
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-3">Удобство</h3>
            <p className="text-gray-400">
              Простой и интуитивный интерфейс
            </p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-gradient-to-r from-red-900 to-gray-900 rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-8 text-center">Наши достижения</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-red-400 mb-2">10,000+</div>
            <p className="text-gray-300">Довольных клиентов</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-red-400 mb-2">5,000+</div>
            <p className="text-gray-300">Фильмов в каталоге</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-red-400 mb-2">99.9%</div>
            <p className="text-gray-300">Время работы</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-red-400 mb-2">4.8/5</div>
            <p className="text-gray-300">Рейтинг пользователей</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Наша команда</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="w-24 h-24 bg-gray-600 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">Алексей Иванов</h3>
            <p className="text-red-400 mb-2">CEO & Основатель</p>
            <p className="text-gray-400 text-sm">
              15 лет опыта в индустрии развлечений
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="w-24 h-24 bg-gray-600 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">Мария Петрова</h3>
            <p className="text-red-400 mb-2">CTO</p>
            <p className="text-gray-400 text-sm">
              Эксперт по технологиям и разработке
            </p>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="w-24 h-24 bg-gray-600 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold mb-2">Дмитрий Сидоров</h3>
            <p className="text-red-400 mb-2">Директор по контенту</p>
            <p className="text-gray-400 text-sm">
              Куратор лучших фильмов для нашего каталога
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gray-800 rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-6">Свяжитесь с нами</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold mb-2">📧 Email</h3>
            <p className="text-gray-400">support@videorentpro.com</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">📞 Телефон</h3>
            <p className="text-gray-400">+7 (495) 123-45-67</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">🏢 Адрес</h3>
            <p className="text-gray-400">Москва, ул. Примерная, 123</p>
          </div>
        </div>
      </section>
    </div>
  );
}
