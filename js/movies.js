// Movies Management System
class MoviesManager {
  constructor() {
    this.currentFilters = {
      search: '',
      genre: '',
      sort: 'title',
      order: 'asc'
    };
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', 
        window.uiManager.debounce((e) => {
          this.currentFilters.search = e.target.value;
          this.loadMovies();
        }, 300)
      );
    }

    // Genre filter
    const genreFilter = document.getElementById('genreFilter');
    if (genreFilter) {
      genreFilter.addEventListener('change', (e) => {
        this.currentFilters.genre = e.target.value;
        this.loadMovies();
      });
    }

    // Sort filter
    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
      sortFilter.addEventListener('change', (e) => {
        this.currentFilters.sort = e.target.value;
        this.loadMovies();
      });
    }
  }

  loadFeaturedMovies() {
    const container = document.getElementById('featuredMovies');
    if (!container) return;

    const movies = window.dataManager.getMovies().slice(0, 6);
    
    if (movies.length === 0) {
      window.uiManager.showEmpty(container, 'Фильмы не найдены');
      return;
    }

    container.innerHTML = '';
    movies.forEach(movie => {
      const card = window.uiManager.createMovieCard(movie);
      container.appendChild(card);
    });
  }

  loadMovies() {
    const container = document.getElementById('moviesGrid');
    const resultsCount = document.getElementById('resultsCount');
    
    if (!container) return;

    // Show loading
    window.uiManager.showLoading(container);

    // Simulate loading delay for better UX
    setTimeout(() => {
      const movies = window.dataManager.getMovies(this.currentFilters);
      
      // Update results count
      if (resultsCount) {
        resultsCount.textContent = `Найдено фильмов: ${movies.length}`;
      }

      if (movies.length === 0) {
        window.uiManager.showEmpty(container, 'Фильмы не найдены. Попробуйте изменить параметры поиска.');
        return;
      }

      container.innerHTML = '';
      movies.forEach(movie => {
        const card = window.uiManager.createMovieCard(movie);
        container.appendChild(card);
      });
    }, 300);
  }

  loadGenres() {
    const genreFilter = document.getElementById('genreFilter');
    if (!genreFilter) return;

    const genres = window.dataManager.getGenres();
    
    // Clear existing options except "All genres"
    const firstOption = genreFilter.firstElementChild;
    genreFilter.innerHTML = '';
    genreFilter.appendChild(firstOption);

    genres.forEach(genre => {
      const option = document.createElement('option');
      option.value = genre;
      option.textContent = genre;
      genreFilter.appendChild(option);
    });
  }

  rentMovie(movieId) {
    if (!window.authManager.requireAuth()) return;

    const currentUser = window.authManager.getCurrentUser();
    const movie = window.dataManager.getMovie(movieId);
    const rentalDaysSelect = document.getElementById('rentalDays');
    
    if (!movie || !rentalDaysSelect) {
      window.uiManager.showToast('Ошибка при аренде фильма', 'error');
      return;
    }

    const days = parseInt(rentalDaysSelect.value);
    const expiresAt = Date.now() + (days * 24 * 60 * 60 * 1000);

    // Check if user already has active rental
    if (window.dataManager.hasActiveRental(currentUser.id, movieId)) {
      window.uiManager.showToast('У вас уже есть активная аренда этого фильма', 'warning');
      return;
    }

    const rental = window.dataManager.addRental({
      userId: currentUser.id,
      movieId: movieId,
      days: days,
      expiresAt: expiresAt
    });

    if (rental) {
      window.uiManager.showToast(`Фильм "${movie.title}" успешно арендован на ${days} дней!`, 'success');
      window.uiManager.hideModal('movieModal');
      
      // Refresh current page if needed
      if (window.app) {
        window.app.refreshCurrentPage();
      }
    } else {
      window.uiManager.showToast('Ошибка при аренде фильма', 'error');
    }
  }

  showEditMovieModal(movieId) {
    if (!window.authManager.requireRole('moderator')) return;

    const movie = window.dataManager.getMovie(movieId);
    if (!movie) {
      window.uiManager.showToast('Фильм не найден', 'error');
      return;
    }

    // Fill form with movie data
    document.getElementById('editMovieId').value = movie.id;
    document.getElementById('editMovieTitle').value = movie.title;
    document.getElementById('editMovieGenre').value = movie.genre;
    document.getElementById('editMovieYear').value = movie.year;
    document.getElementById('editMovieDuration').value = movie.duration;
    document.getElementById('editMovieRating').value = movie.rating;
    document.getElementById('editMoviePrice').value = movie.price;
    document.getElementById('editMovieDescription').value = movie.description;
    document.getElementById('editMoviePoster').value = movie.posterUrl;
    document.getElementById('editMovieTrailer').value = movie.trailerUrl || '';
    document.getElementById('editMovieAvailable').checked = movie.available;

    // Hide movie details modal and show edit modal
    window.uiManager.hideModal('movieModal');
    window.uiManager.showModal('editMovieModal');
  }

  handleEditMovie(e) {
    e.preventDefault();
    
    if (!window.authManager.requireRole('moderator')) return;

    const form = e.target;
    const movieId = document.getElementById('editMovieId').value;
    const movieData = window.uiManager.getFormData(form);

    // Validate required fields
    if (!movieData.title || !movieData.genre || !movieData.description) {
      window.uiManager.showToast('Пожалуйста, заполните все обязательные поля', 'error');
      return;
    }

    // Validate URL
    if (movieData.posterUrl && !window.uiManager.validateUrl(movieData.posterUrl)) {
      window.uiManager.showToast('Некорректный URL постера', 'error');
      return;
    }

    if (movieData.trailerUrl && !window.uiManager.validateUrl(movieData.trailerUrl)) {
      window.uiManager.showToast('Некорректный URL трейлера', 'error');
      return;
    }

    const updatedMovie = window.dataManager.updateMovie(movieId, movieData);
    
    if (updatedMovie) {
      window.uiManager.showToast('Фильм успешно обновлен', 'success');
      window.uiManager.hideModal('editMovieModal');
      
      // Refresh current page
      if (window.app) {
        window.app.refreshCurrentPage();
      }
    } else {
      window.uiManager.showToast('Ошибка при обновлении фильма', 'error');
    }
  }

  deleteMovie(movieId) {
    if (!window.authManager.requireRole('admin')) return;

    const movie = window.dataManager.getMovie(movieId);
    if (!movie) {
      window.uiManager.showToast('Фильм не найден', 'error');
      return;
    }

    if (confirm(`Вы уверены, что хотите удалить фильм "${movie.title}"?`)) {
      const success = window.dataManager.deleteMovie(movieId);
      
      if (success) {
        window.uiManager.showToast('Фильм успешно удален', 'success');
        
        // Refresh current page
        if (window.app) {
          window.app.refreshCurrentPage();
        }
      } else {
        window.uiManager.showToast('Ошибка при удалении фильма', 'error');
      }
    }
  }

  // User rental management
  getUserRentals() {
    const currentUser = window.authManager.getCurrentUser();
    if (!currentUser) return [];

    return window.dataManager.getUserRentalsWithMovies(currentUser.id);
  }

  getActiveRentals() {
    const currentUser = window.authManager.getCurrentUser();
    if (!currentUser) return [];

    const rentals = this.getUserRentals();
    return rentals.filter(rental => !rental.returned && rental.expiresAt > Date.now());
  }

  returnMovie(rentalId) {
    if (!window.authManager.requireAuth()) return;

    const rental = window.dataManager.getRental(rentalId);
    if (!rental) {
      window.uiManager.showToast('Аренда не найдена', 'error');
      return;
    }

    const currentUser = window.authManager.getCurrentUser();
    if (rental.userId !== currentUser.id) {
      window.uiManager.showToast('Вы не можете вернуть чужую аренду', 'error');
      return;
    }

    const updatedRental = window.dataManager.updateRental(rentalId, { returned: true });
    
    if (updatedRental) {
      const movie = window.dataManager.getMovie(rental.movieId);
      window.uiManager.showToast(`Фильм "${movie?.title}" успешно возвращен`, 'success');
      
      // Refresh current page
      if (window.app) {
        window.app.refreshCurrentPage();
      }
    } else {
      window.uiManager.showToast('Ошибка при возврате фильма', 'error');
    }
  }

  // Statistics
  getMovieStats() {
    const movies = window.dataManager.getMovies();
    const rentals = window.dataManager.getRentals();
    
    return {
      totalMovies: movies.length,
      availableMovies: movies.filter(m => m.available).length,
      totalRentals: rentals.length,
      activeRentals: rentals.filter(r => !r.returned && r.expiresAt > Date.now()).length,
      genreDistribution: this.getGenreDistribution(movies),
      popularMovies: this.getPopularMovies(movies, rentals)
    };
  }

  getGenreDistribution(movies) {
    const distribution = {};
    movies.forEach(movie => {
      distribution[movie.genre] = (distribution[movie.genre] || 0) + 1;
    });
    return distribution;
  }

  getPopularMovies(movies, rentals) {
    const movieRentals = {};
    rentals.forEach(rental => {
      movieRentals[rental.movieId] = (movieRentals[rental.movieId] || 0) + 1;
    });

    return movies
      .map(movie => ({
        ...movie,
        rentalCount: movieRentals[movie.id] || 0
      }))
      .sort((a, b) => b.rentalCount - a.rentalCount)
      .slice(0, 5);
  }
}

// Create global instance
window.moviesManager = new MoviesManager();

// Bind edit movie form
document.addEventListener('DOMContentLoaded', () => {
  const editMovieForm = document.getElementById('editMovieForm');
  if (editMovieForm) {
    editMovieForm.addEventListener('submit', (e) => {
      window.moviesManager.handleEditMovie(e);
    });
  }
});
