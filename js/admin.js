// Admin Panel Management System
class AdminManager {
  constructor() {
    this.currentTab = 'movies';
    this.init();
  }

  init() {
    this.bindEvents();
  }

  bindEvents() {
    // Tab switching
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('tab-btn')) {
        this.switchTab(e.target.getAttribute('data-tab'));
      }
    });

    // Add movie form
    const addMovieForm = document.getElementById('addMovieForm');
    if (addMovieForm) {
      addMovieForm.addEventListener('submit', (e) => this.handleAddMovie(e));
    }
  }

  switchTab(tabName) {
    if (!window.authManager.requireRole('admin')) return;

    this.currentTab = tabName;

    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-tab') === tabName) {
        btn.classList.add('active');
      }
    });

    // Update tab content
    document.querySelectorAll('.tab-pane').forEach(pane => {
      pane.classList.remove('active');
    });

    const targetPane = document.getElementById(tabName + 'Tab');
    if (targetPane) {
      targetPane.classList.add('active');
    }

    // Load content based on tab
    switch (tabName) {
      case 'movies':
        this.loadMoviesTable();
        break;
      case 'users':
        this.loadUsersTable();
        break;
      case 'rentals':
        this.loadRentalsTable();
        break;
      case 'add-movie':
        // Form is already loaded
        break;
    }
  }

  loadMoviesTable() {
    const tbody = document.getElementById('moviesTableBody');
    if (!tbody) return;

    const movies = window.dataManager.getMovies();
    tbody.innerHTML = '';

    movies.forEach(movie => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${movie.title}</td>
        <td>${movie.genre}</td>
        <td>${movie.year}</td>
        <td>$${movie.price}</td>
        <td>
          <span class="status-badge ${movie.available ? 'status-available' : 'status-unavailable'}">
            ${movie.available ? 'Да' : 'Нет'}
          </span>
        </td>
        <td>
          <button class="btn btn-small btn-secondary" onclick="window.moviesManager.showEditMovieModal('${movie.id}')">
            Редактировать
          </button>
          <button class="btn btn-small" style="background-color: var(--error-color); margin-left: 0.5rem;" 
                  onclick="window.moviesManager.deleteMovie('${movie.id}')">
            Удалить
          </button>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  loadUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    const users = window.dataManager.getUsers();
    tbody.innerHTML = '';

    users.forEach(user => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${user.firstName} ${user.lastName}</td>
        <td>${user.email}</td>
        <td>
          <select onchange="window.adminManager.changeUserRole('${user.id}', this.value)" 
                  class="form-control" style="padding: 0.25rem; background-color: var(--background-light); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 4px;">
            <option value="user" ${user.role === 'user' ? 'selected' : ''}>Пользователь</option>
            <option value="moderator" ${user.role === 'moderator' ? 'selected' : ''}>Модератор</option>
            <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Администратор</option>
          </select>
        </td>
        <td>
          <span class="status-badge ${
            user.role === 'admin' ? 'status-active' : 
            user.role === 'moderator' ? 'status-badge' : 'status-badge'
          }" style="background-color: ${
            user.role === 'admin' ? 'var(--error-color)' : 
            user.role === 'moderator' ? 'var(--warning-color)' : 'var(--secondary-color)'
          }">
            ${user.role === 'admin' ? 'Админ' : user.role === 'moderator' ? 'Модер' : 'Юзер'}
          </span>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  loadRentalsTable() {
    const tbody = document.getElementById('rentalsTableBody');
    if (!tbody) return;

    const rentals = window.dataManager.getRentalsWithDetails();
    tbody.innerHTML = '';

    rentals.forEach(rental => {
      const row = document.createElement('tr');
      const user = rental.user;
      const movie = rental.movie;
      
      let status = '';
      let statusClass = '';
      
      if (rental.returned) {
        status = 'Возвращен';
        statusClass = 'status-returned';
      } else if (rental.expiresAt > Date.now()) {
        status = 'Активна';
        statusClass = 'status-active';
      } else {
        status = 'Просрочена';
        statusClass = 'status-expired';
      }

      row.innerHTML = `
        <td>${user ? `${user.firstName} ${user.lastName}` : 'Неизвестно'}</td>
        <td>${movie ? movie.title : 'Фильм удален'}</td>
        <td>${window.uiManager.formatDate(rental.rentedAt)}</td>
        <td>${window.uiManager.formatDate(rental.expiresAt)}</td>
        <td>
          <span class="status-badge ${statusClass}">
            ${status}
          </span>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  handleAddMovie(e) {
    e.preventDefault();
    
    if (!window.authManager.requireRole('moderator')) return;

    const form = e.target;
    const movieData = window.uiManager.getFormData(form);

    // Validate required fields
    if (!movieData.title || !movieData.genre || !movieData.description) {
      window.uiManager.showToast('Пожалуйста, заполните все обязательные поля', 'error');
      return;
    }

    // Validate URLs
    if (movieData.posterUrl && !window.uiManager.validateUrl(movieData.posterUrl)) {
      window.uiManager.showToast('Некорректный URL постера', 'error');
      return;
    }

    if (movieData.trailerUrl && movieData.trailerUrl.trim() && !window.uiManager.validateUrl(movieData.trailerUrl)) {
      window.uiManager.showToast('Некорректный URL трейлера', 'error');
      return;
    }

    // Clean up trailer URL
    if (!movieData.trailerUrl || !movieData.trailerUrl.trim()) {
      delete movieData.trailerUrl;
    }

    const newMovie = window.dataManager.addMovie(movieData);
    
    if (newMovie) {
      window.uiManager.showToast('Фильм успешно добавлен', 'success');
      window.uiManager.resetForm(form);
      
      // Refresh movies table if it's active
      if (this.currentTab === 'movies') {
        this.loadMoviesTable();
      }
    } else {
      window.uiManager.showToast('Ошибка при добавлении фильма', 'error');
    }
  }

  changeUserRole(userId, newRole) {
    if (!window.authManager.requireRole('admin')) return;

    const currentUser = window.authManager.getCurrentUser();
    if (currentUser.id === userId && newRole !== 'admin') {
      window.uiManager.showToast('Вы не можете изменить свою собственную роль', 'error');
      return;
    }

    const updatedUser = window.dataManager.updateUser(userId, { role: newRole });
    
    if (updatedUser) {
      window.uiManager.showToast('Роль пользователя обновлена', 'success');
      this.loadUsersTable();
    } else {
      window.uiManager.showToast('Ошибка при обновлении роли', 'error');
    }
  }

  // Statistics and analytics
  getAdminStats() {
    const movies = window.dataManager.getMovies();
    const users = window.dataManager.getUsers();
    const rentals = window.dataManager.getRentals();

    const now = Date.now();
    const activeRentals = rentals.filter(r => !r.returned && r.expiresAt > now);
    const expiredRentals = rentals.filter(r => !r.returned && r.expiresAt <= now);

    return {
      totalMovies: movies.length,
      availableMovies: movies.filter(m => m.available).length,
      totalUsers: users.length,
      adminUsers: users.filter(u => u.role === 'admin').length,
      moderatorUsers: users.filter(u => u.role === 'moderator').length,
      regularUsers: users.filter(u => u.role === 'user').length,
      totalRentals: rentals.length,
      activeRentals: activeRentals.length,
      expiredRentals: expiredRentals.length,
      returnedRentals: rentals.filter(r => r.returned).length,
      totalRevenue: rentals.reduce((sum, rental) => {
        const movie = window.dataManager.getMovie(rental.movieId);
        return sum + (movie ? movie.price * rental.days : 0);
      }, 0)
    };
  }

  exportData() {
    if (!window.authManager.requireRole('admin')) return;

    const data = {
      movies: window.dataManager.getMovies(),
      users: window.dataManager.getUsers().map(u => ({ ...u, password: undefined })), // Remove passwords
      rentals: window.dataManager.getRentals(),
      exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `videorent-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    window.uiManager.showToast('Данные экспортированы', 'success');
  }

  resetData() {
    if (!window.authManager.requireRole('admin')) return;

    if (confirm('Вы уверены, что хотите сбросить все данные? Это действие нельзя отменить!')) {
      window.dataManager.resetToSampleData();
      window.uiManager.showToast('Данные сброшены к начальному состоянию', 'success');
      
      // Refresh current tab
      this.switchTab(this.currentTab);
      
      // Update auth state
      window.authManager.logout();
    }
  }
}

// Create global instance
window.adminManager = new AdminManager();
