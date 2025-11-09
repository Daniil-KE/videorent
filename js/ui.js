// UI Management System
class UIManager {
  constructor() {
    this.init();
  }

  init() {
    this.bindGlobalEvents();
    this.initializeModals();
    this.initializeNavigation();
  }

  bindGlobalEvents() {
    // Close modals when clicking outside
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal')) {
        this.hideModal(e.target.id);
      }
    });

    // Close modals with close button
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-close')) {
        const modal = e.target.closest('.modal');
        if (modal) {
          this.hideModal(modal.id);
        }
      }
    });

    // Handle escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.hideAllModals();
      }
    });

    // Handle hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
      });
    }

    // Close mobile menu when clicking on links
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav-link') && navMenu) {
        navMenu.classList.remove('active');
      }
    });
  }

  initializeModals() {
    // Prevent modal content from closing modal when clicked
    document.querySelectorAll('.modal-content').forEach(content => {
      content.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    });
  }

  initializeNavigation() {
    // Handle navigation links
    document.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-page')) {
        e.preventDefault();
        const page = e.target.getAttribute('data-page');
        if (window.app) {
          window.app.navigateToPage(page);
        }
      }
    });

    // Update active nav link
    this.updateActiveNavLink('home');
  }

  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  hideAllModals() {
    document.querySelectorAll('.modal.active').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }

  showToast(message, type = 'info', duration = 4000) {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    // Auto remove toast
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, duration);

    // Allow manual removal
    toast.addEventListener('click', () => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    });
  }

  updateActiveNavLink(activePage) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-page') === activePage) {
        link.classList.add('active');
      }
    });
  }

  showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.classList.add('active');
    }

    // Update navigation
    this.updateActiveNavLink(pageId.replace('Page', ''));
  }

  createMovieCard(movie, options = {}) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-movie-id', movie.id);

    const posterUrl = movie.posterUrl || 'https://via.placeholder.com/300x400/374151/9CA3AF?text=No+Image';
    
    card.innerHTML = `
      <img src="${posterUrl}" alt="${movie.title}" class="movie-poster" 
           onerror="this.src='https://via.placeholder.com/300x400/374151/9CA3AF?text=No+Image'">
      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <div class="movie-meta">${movie.genre} • ${movie.year}</div>
        <div class="movie-meta">${movie.duration} мин</div>
        <div class="movie-price">$${movie.price}/день</div>
        <div class="movie-rating">
          <span class="rating-star">★</span>
          <span>${movie.rating}/10</span>
        </div>
        ${!movie.available ? '<div class="status-badge status-unavailable">Недоступен</div>' : ''}
      </div>
    `;

    // Add click handler
    card.addEventListener('click', () => {
      if (options.onClick) {
        options.onClick(movie);
      } else {
        this.showMovieDetails(movie);
      }
    });

    return card;
  }

  showMovieDetails(movie) {
    const modal = document.getElementById('movieModal');
    const detailsContainer = document.getElementById('movieDetails');
    
    if (!modal || !detailsContainer) return;

    const currentUser = window.authManager.getCurrentUser();
    const hasActiveRental = currentUser ? 
      window.dataManager.hasActiveRental(currentUser.id, movie.id) : false;
    
    const canEdit = window.authManager.canEditMovies();
    const canRent = window.authManager.canRentMovies() && movie.available && !hasActiveRental;

    const posterUrl = movie.posterUrl || 'https://via.placeholder.com/400x600/374151/9CA3AF?text=No+Image';

    detailsContainer.innerHTML = `
      <div class="movie-header">
        <img src="${posterUrl}" alt="${movie.title}" class="movie-poster-large"
             onerror="this.src='https://via.placeholder.com/400x600/374151/9CA3AF?text=No+Image'">
        <div class="movie-info-large">
          <h1 class="movie-title-large">${movie.title}</h1>
          <div class="movie-tags">
            <span class="movie-tag">${movie.genre}</span>
            <span class="movie-tag">${movie.year}</span>
            <span class="movie-tag">${movie.duration} мин</span>
            <span class="movie-tag">★ ${movie.rating}/10</span>
          </div>
          
          ${canEdit ? `
            <button class="btn btn-secondary" onclick="window.moviesManager.showEditMovieModal('${movie.id}')">
              Редактировать
            </button>
          ` : ''}
          
          <div class="rental-section">
            <div class="rental-price">$${movie.price}/день</div>
            
            ${hasActiveRental ? `
              <div class="status-badge status-active">У вас есть активная аренда</div>
            ` : canRent ? `
              <div class="rental-controls">
                <select id="rentalDays">
                  <option value="1">1 день</option>
                  <option value="2">2 дня</option>
                  <option value="3">3 дня</option>
                  <option value="7">7 дней</option>
                  <option value="14">14 дней</option>
                  <option value="30">30 дней</option>
                </select>
                <button class="btn btn-primary" onclick="window.moviesManager.rentMovie('${movie.id}')">
                  Арендовать
                </button>
              </div>
              <div class="rental-total">
                Итого: $<span id="rentalTotal">${movie.price}</span>
              </div>
            ` : !movie.available ? `
              <div class="status-badge status-unavailable">Недоступен для аренды</div>
            ` : !currentUser ? `
              <button class="btn btn-primary" onclick="window.authManager.showLoginModal()">
                Войти для аренды
              </button>
            ` : ''}
          </div>
        </div>
      </div>
      
      <div class="movie-description">
        <h3>Описание</h3>
        <p>${movie.description}</p>
      </div>
      
      ${movie.trailerUrl ? `
        <div class="movie-trailer">
          <h3>Трейлер</h3>
          <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
            <iframe src="${movie.trailerUrl}" 
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
                    frameborder="0" allowfullscreen></iframe>
          </div>
        </div>
      ` : ''}
    `;

    // Update rental total when days change
    const rentalDaysSelect = document.getElementById('rentalDays');
    const rentalTotalSpan = document.getElementById('rentalTotal');
    
    if (rentalDaysSelect && rentalTotalSpan) {
      rentalDaysSelect.addEventListener('change', () => {
        const days = parseInt(rentalDaysSelect.value);
        const total = (movie.price * days).toFixed(2);
        rentalTotalSpan.textContent = total;
      });
    }

    this.showModal('movieModal');
  }

  createTableRow(data, columns) {
    const row = document.createElement('tr');
    
    columns.forEach(column => {
      const cell = document.createElement('td');
      
      if (typeof column === 'string') {
        cell.textContent = data[column] || '';
      } else if (typeof column === 'function') {
        cell.innerHTML = column(data);
      } else if (column.render) {
        cell.innerHTML = column.render(data);
      } else {
        cell.textContent = data[column.key] || '';
      }
      
      row.appendChild(cell);
    });
    
    return row;
  }

  formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('ru-RU');
  }

  formatDateTime(timestamp) {
    return new Date(timestamp).toLocaleString('ru-RU');
  }

  formatPrice(price) {
    return `$${price.toFixed(2)}`;
  }

  formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}ч ${mins}м` : `${mins}м`;
  }

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Loading states
  showLoading(element) {
    if (element) {
      element.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
          <div style="display: inline-block; width: 40px; height: 40px; border: 4px solid #374151; border-radius: 50%; border-top-color: #dc2626; animation: spin 1s ease-in-out infinite;"></div>
          <p style="margin-top: 1rem; color: #9ca3af;">Загрузка...</p>
        </div>
      `;
    }
  }

  showError(element, message) {
    if (element) {
      element.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
          <p style="color: #ef4444; margin-bottom: 1rem;">❌ ${message}</p>
          <button class="btn btn-secondary" onclick="location.reload()">Обновить страницу</button>
        </div>
      `;
    }
  }

  showEmpty(element, message) {
    if (element) {
      element.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
          <p style="color: #9ca3af; font-size: 1.125rem;">${message}</p>
        </div>
      `;
    }
  }

  // Form helpers
  getFormData(formElement) {
    const formData = new FormData(formElement);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
      // Handle checkboxes
      if (formElement.querySelector(`[name="${key}"]`).type === 'checkbox') {
        data[key] = formElement.querySelector(`[name="${key}"]`).checked;
      }
      // Handle numbers
      else if (formElement.querySelector(`[name="${key}"]`).type === 'number') {
        data[key] = parseFloat(value) || 0;
      }
      // Handle regular inputs
      else {
        data[key] = value;
      }
    }
    
    return data;
  }

  resetForm(formElement) {
    if (formElement) {
      formElement.reset();
    }
  }

  // Validation helpers
  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  validateRequired(value) {
    return value && value.toString().trim().length > 0;
  }

  validateUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}

// Create global instance
window.uiManager = new UIManager();
