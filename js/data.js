// Data Management System
class DataManager {
  constructor() {
    this.initializeData();
  }

  initializeData() {
    // Initialize with sample data if not exists
    if (!localStorage.getItem('movies')) {
      this.resetToSampleData();
    }
  }

  resetToSampleData() {
    const sampleMovies = [
      {
        id: '1',
        title: 'Интерстеллар',
        description: 'Группа исследователей использует недавно обнаруженный пространственно-временной туннель, чтобы превзойти ограничения человеческих космических путешествий и покорить огромные расстояния, связанные с межзвездным путешествием.',
        genre: 'Научная фантастика',
        year: 2014,
        duration: 169,
        rating: 8.6,
        posterUrl: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
        price: 4.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '2',
        title: 'Темный рыцарь',
        description: 'Когда угроза, известная как Джокер, сеет хаос и разрушения среди жителей Готэма, Темный рыцарь должен принять один из величайших психологических и физических испытаний своей способности бороться с несправедливостью.',
        genre: 'Боевик',
        year: 2008,
        duration: 152,
        rating: 9.0,
        posterUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
        price: 3.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '3',
        title: 'Побег из Шоушенка',
        description: 'Два заключенных сближаются на протяжении нескольких лет, находя утешение и окончательное искупление через акты общей порядочности.',
        genre: 'Драма',
        year: 1994,
        duration: 142,
        rating: 9.3,
        posterUrl: 'https://images.unsplash.com/photo-1489599162810-1e666c4b3b8d?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/6hB3S9bIaco',
        price: 2.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '4',
        title: 'Криминальное чтиво',
        description: 'Жизни двух киллеров мафии, боксера, гангстера и его жены, и пары грабителей закусочных переплетаются в четырех рассказах о насилии и искуплении.',
        genre: 'Криминал',
        year: 1994,
        duration: 154,
        rating: 8.9,
        posterUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/s7EdQ4FqbhY',
        price: 3.49,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '5',
        title: 'Форрест Гамп',
        description: 'Президенты, война во Вьетнаме, Уотергейт и другие исторические события разворачиваются с точки зрения человека из Алабамы с IQ 75, чье единственное желание - воссоединиться со своей возлюбленной детства.',
        genre: 'Драма',
        year: 1994,
        duration: 142,
        rating: 8.8,
        posterUrl: 'https://images.unsplash.com/photo-1489599162810-1e666c4b3b8d?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/bLvqoHBptjg',
        price: 2.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '6',
        title: 'Начало',
        description: 'Вор, который крадет корпоративные секреты с помощью технологии совместного сновидения, получает обратную задачу - внедрить идею в разум генерального директора.',
        genre: 'Научная фантастика',
        year: 2010,
        duration: 148,
        rating: 8.7,
        posterUrl: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
        price: 4.49,
        available: false,
        createdBy: 'admin'
      },
      {
        id: '7',
        title: 'Матрица',
        description: 'Компьютерный хакер узнает от таинственных повстанцев о истинной природе своей реальности и своей роли в войне против ее контролеров.',
        genre: 'Научная фантастика',
        year: 1999,
        duration: 136,
        rating: 8.7,
        posterUrl: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/vKQi3bBA1y8',
        price: 3.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '8',
        title: 'Крестный отец',
        description: 'Стареющий патриарх династии организованной преступности передает контроль над своей тайной империей своему неохотному сыну.',
        genre: 'Криминал',
        year: 1972,
        duration: 175,
        rating: 9.2,
        posterUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/sY1S34973zA',
        price: 2.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '9',
        title: 'Властелин колец: Возвращение короля',
        description: 'Гэндальф и Арагорн ведут Мир Людей в последнюю битву у Черных Врат Мордора, чтобы отвлечь внимание Саурона от Фродо и Сэма, которые приближаются к Роковой Горе со своей миссией по уничтожению Кольца.',
        genre: 'Фэнтези',
        year: 2003,
        duration: 201,
        rating: 9.0,
        posterUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/r5X-hFf6Bwo',
        price: 4.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '10',
        title: 'Список Шиндлера',
        description: 'В оккупированной немцами Польше промышленник Оскар Шиндлер постепенно начинает беспокоиться о своих еврейских рабочих после того, как стал свидетелем их преследования нацистами.',
        genre: 'Драма',
        year: 1993,
        duration: 195,
        rating: 9.0,
        posterUrl: 'https://images.unsplash.com/photo-1489599162810-1e666c4b3b8d?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/gG22XNhtnoY',
        price: 3.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '11',
        title: 'Мстители: Финал',
        description: 'После разрушительных событий "Войны бесконечности" вселенная находится в руинах. При помощи оставшихся союзников Мстители собираются еще раз, чтобы отменить действия Таноса и восстановить порядок во вселенной.',
        genre: 'Боевик',
        year: 2019,
        duration: 181,
        rating: 8.4,
        posterUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/TcMBFSGVi1c',
        price: 5.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '12',
        title: 'Титаник',
        description: 'Семнадцатилетняя аристократка влюбляется в доброго, но бедного художника на борту роскошного и злополучного R.M.S. Титаник.',
        genre: 'Романтика',
        year: 1997,
        duration: 194,
        rating: 7.9,
        posterUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/2e-eXJ6HgkQ',
        price: 3.49,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '13',
        title: 'Джокер',
        description: 'В Готэме 1981 года неудачливый комик-стендапер сходит с ума и превращается в жизнь преступности и хаоса, в то время как становится печально известной психопатической фигурой преступности.',
        genre: 'Триллер',
        year: 2019,
        duration: 122,
        rating: 8.4,
        posterUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/zAGVQLHvwOY',
        price: 4.99,
        available: true,
        createdBy: 'admin'
      },
      {
        id: '14',
        title: 'Паразиты',
        description: 'Жадность и классовая дискриминация угрожают недавно сформированным симбиотическим отношениям между богатой семьей Пак и кланом Ким.',
        genre: 'Триллер',
        year: 2019,
        duration: 132,
        rating: 8.5,
        posterUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY',
        price: 4.49,
        available: false,
        createdBy: 'admin'
      },
      {
        id: '15',
        title: 'Гладиатор',
        description: 'Бывший римский генерал намеревается отомстить коррумпированному императору, который убил его семью и отправил его в рабство.',
        genre: 'Боевик',
        year: 2000,
        duration: 155,
        rating: 8.5,
        posterUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop',
        trailerUrl: 'https://www.youtube.com/embed/owK1qxDselE',
        price: 3.99,
        available: true,
        createdBy: 'admin'
      }
    ];

    const sampleUsers = [
      {
        id: 'admin',
        email: 'admin@test.com',
        password: 'admin123',
        firstName: 'Админ',
        lastName: 'Администратор',
        role: 'admin',
        phone: '+7 (999) 123-45-67'
      },
      {
        id: 'mod',
        email: 'mod@test.com',
        password: 'mod123',
        firstName: 'Модератор',
        lastName: 'Системы',
        role: 'moderator',
        phone: '+7 (999) 234-56-78'
      },
      {
        id: 'user',
        email: 'user@test.com',
        password: 'user123',
        firstName: 'Пользователь',
        lastName: 'Обычный',
        role: 'user',
        phone: '+7 (999) 345-67-89'
      },
      {
        id: 'user2',
        email: 'anna@test.com',
        password: 'user123',
        firstName: 'Анна',
        lastName: 'Петрова',
        role: 'user',
        phone: '+7 (999) 456-78-90'
      },
      {
        id: 'user3',
        email: 'ivan@test.com',
        password: 'user123',
        firstName: 'Иван',
        lastName: 'Сидоров',
        role: 'user',
        phone: '+7 (999) 567-89-01'
      }
    ];

    const sampleRentals = [
      {
        id: '1',
        userId: 'user',
        movieId: '1',
        rentedAt: Date.now() - 2 * 24 * 60 * 60 * 1000, // 2 days ago
        expiresAt: Date.now() + 5 * 24 * 60 * 60 * 1000, // 5 days from now
        returned: false,
        days: 7
      },
      {
        id: '2',
        userId: 'user',
        movieId: '3',
        rentedAt: Date.now() - 10 * 24 * 60 * 60 * 1000, // 10 days ago
        expiresAt: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago (expired)
        returned: true,
        days: 7
      },
      {
        id: '3',
        userId: 'user2',
        movieId: '2',
        rentedAt: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago
        expiresAt: Date.now() + 2 * 24 * 60 * 60 * 1000, // 2 days from now
        returned: false,
        days: 3
      },
      {
        id: '4',
        userId: 'user3',
        movieId: '7',
        rentedAt: Date.now() - 5 * 24 * 60 * 60 * 1000, // 5 days ago
        expiresAt: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago (expired)
        returned: false,
        days: 4
      },
      {
        id: '5',
        userId: 'user2',
        movieId: '11',
        rentedAt: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago
        expiresAt: Date.now() + 11 * 24 * 60 * 60 * 1000, // 11 days from now
        returned: false,
        days: 14
      }
    ];

    localStorage.setItem('movies', JSON.stringify(sampleMovies));
    localStorage.setItem('users', JSON.stringify(sampleUsers));
    localStorage.setItem('rentals', JSON.stringify(sampleRentals));
  }

  // Movies CRUD
  getMovies(filters = {}) {
    const movies = JSON.parse(localStorage.getItem('movies') || '[]');
    let filteredMovies = [...movies];

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredMovies = filteredMovies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.description.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.genre) {
      filteredMovies = filteredMovies.filter(movie => movie.genre === filters.genre);
    }

    if (filters.sort) {
      filteredMovies.sort((a, b) => {
        const aValue = a[filters.sort];
        const bValue = b[filters.sort];
        
        if (typeof aValue === 'string') {
          return filters.order === 'desc' 
            ? bValue.localeCompare(aValue)
            : aValue.localeCompare(bValue);
        }
        
        return filters.order === 'desc' ? bValue - aValue : aValue - bValue;
      });
    }

    return filteredMovies;
  }

  getMovie(id) {
    const movies = this.getMovies();
    return movies.find(movie => movie.id === id);
  }

  addMovie(movieData) {
    const movies = this.getMovies();
    const newMovie = {
      id: Date.now().toString(),
      ...movieData,
      available: true,
      createdBy: this.getCurrentUser()?.id || 'admin'
    };
    movies.push(newMovie);
    localStorage.setItem('movies', JSON.stringify(movies));
    return newMovie;
  }

  updateMovie(id, movieData) {
    const movies = this.getMovies();
    const index = movies.findIndex(movie => movie.id === id);
    if (index !== -1) {
      movies[index] = { ...movies[index], ...movieData };
      localStorage.setItem('movies', JSON.stringify(movies));
      return movies[index];
    }
    return null;
  }

  deleteMovie(id) {
    const movies = this.getMovies();
    const filteredMovies = movies.filter(movie => movie.id !== id);
    localStorage.setItem('movies', JSON.stringify(filteredMovies));
    
    // Also remove related rentals
    const rentals = this.getRentals();
    const filteredRentals = rentals.filter(rental => rental.movieId !== id);
    localStorage.setItem('rentals', JSON.stringify(filteredRentals));
    
    return true;
  }

  getGenres() {
    const movies = this.getMovies();
    const genres = [...new Set(movies.map(movie => movie.genre))];
    return genres.sort();
  }

  // Users CRUD
  getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  getUser(id) {
    const users = this.getUsers();
    return users.find(user => user.id === id);
  }

  getUserByEmail(email) {
    const users = this.getUsers();
    return users.find(user => user.email === email);
  }

  updateUser(id, userData) {
    const users = this.getUsers();
    const index = users.findIndex(user => user.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...userData };
      localStorage.setItem('users', JSON.stringify(users));
      return users[index];
    }
    return null;
  }

  // Authentication
  getCurrentUser() {
    const currentUserId = localStorage.getItem('currentUser');
    return currentUserId ? this.getUser(currentUserId) : null;
  }

  login(email, password) {
    const user = this.getUserByEmail(email);
    if (user && user.password === password) {
      localStorage.setItem('currentUser', user.id);
      return user;
    }
    return null;
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  // Rentals CRUD
  getRentals(userId = null) {
    const rentals = JSON.parse(localStorage.getItem('rentals') || '[]');
    if (userId) {
      return rentals.filter(rental => rental.userId === userId);
    }
    return rentals;
  }

  getRental(id) {
    const rentals = this.getRentals();
    return rentals.find(rental => rental.id === id);
  }

  addRental(rentalData) {
    const rentals = this.getRentals();
    const newRental = {
      id: Date.now().toString(),
      ...rentalData,
      rentedAt: Date.now(),
      returned: false
    };
    rentals.push(newRental);
    localStorage.setItem('rentals', JSON.stringify(rentals));
    return newRental;
  }

  updateRental(id, rentalData) {
    const rentals = this.getRentals();
    const index = rentals.findIndex(rental => rental.id === id);
    if (index !== -1) {
      rentals[index] = { ...rentals[index], ...rentalData };
      localStorage.setItem('rentals', JSON.stringify(rentals));
      return rentals[index];
    }
    return null;
  }

  hasActiveRental(userId, movieId) {
    const rentals = this.getRentals(userId);
    return rentals.some(rental => 
      rental.movieId === movieId && 
      !rental.returned && 
      rental.expiresAt > Date.now()
    );
  }

  getActiveRentals(userId) {
    const rentals = this.getRentals(userId);
    return rentals.filter(rental => !rental.returned && rental.expiresAt > Date.now());
  }

  // Enhanced rental methods with movie details
  getRentalsWithDetails(userId = null) {
    const rentals = this.getRentals(userId);
    return rentals.map(rental => ({
      ...rental,
      movie: this.getMovie(rental.movieId),
      user: this.getUser(rental.userId)
    }));
  }

  getUserRentalsWithMovies(userId) {
    const rentals = this.getRentals(userId);
    return rentals.map(rental => ({
      ...rental,
      movie: this.getMovie(rental.movieId)
    }));
  }

  // Statistics
  getStats() {
    const movies = this.getMovies();
    const users = this.getUsers();
    const rentals = this.getRentals();
    const currentUser = this.getCurrentUser();

    const stats = {
      totalMovies: movies.length,
      totalUsers: users.length,
      totalRentals: rentals.length,
      availableMovies: movies.filter(m => m.available).length
    };

    if (currentUser) {
      const userRentals = this.getRentals(currentUser.id);
      stats.userRentals = userRentals.length;
      stats.userActiveRentals = this.getActiveRentals(currentUser.id).length;
      stats.userTotalSpent = userRentals.reduce((total, rental) => {
        const movie = this.getMovie(rental.movieId);
        return total + (movie ? movie.price * rental.days : 0);
      }, 0);
    }

    return stats;
  }

  // Utility methods
  generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('ru-RU');
  }

  formatDateTime(timestamp) {
    return new Date(timestamp).toLocaleString('ru-RU');
  }

  isExpired(timestamp) {
    return timestamp < Date.now();
  }

  getDaysUntilExpiry(timestamp) {
    const diff = timestamp - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
}

// Create global instance
window.dataManager = new DataManager();
