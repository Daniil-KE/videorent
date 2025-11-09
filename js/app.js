// Main Application Controller
class App {
  constructor() {
    this.currentPage = 'home';
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadInitialPage();
  }

  bindEvents() {
    // Logo click - go to home
    const logo = document.querySelector('.logo');
    if (logo) {
      logo.addEventListener('click', () => this.navigateToPage('home'));
    }

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.page) {
        this.showPage(e.state.page);
      }
    });
  }

  loadInitialPage() {
    // Load home page content
    this.navigateToPage('home');
  }

  navigateToPage(page) {
    // Check admin access
    if (page === 'admin' && !window.authManager.hasRole('admin')) {
      window.uiManager.showToast('У вас нет доступа к админ панели', 'error');
      return;
    }

    this.currentPage = page;
    this.showPage(page);
    
    // Update browser history
    const url = page === 'home' ? '/' : `/${page}`;
    history.pushState({ page }, '', url);
  }

  showPage(page) {
    // Update UI
    window.uiManager.showPage(page + 'Page');
    
    // Load page-specific content
    switch (page) {
      case 'home':
        this.loadHomePage();
        break;
      case 'catalog':
        this.loadCatalogPage();
        break;
      case 'about':
        // Static content, no loading needed
        break;
      case 'admin':
        this.loadAdminPage();
        break;
    }
  }

  loadHomePage() {
    // Load featured movies
    window.moviesManager.loadFeaturedMovies();
    
    // Update stats
    const stats = window.dataManager.getStats();
    const totalMoviesElement = document.getElementById('totalMovies');
    if (totalMoviesElement) {
      totalMoviesElement.textContent = stats.totalMovies + '+';
    }
  }

  loadCatalogPage() {
    // Load genres for filter
    window.moviesManager.loadGenres();
    
    // Load movies
    window.moviesManager.loadMovies();
  }

  loadAdminPage() {
    if (!window.authManager.requireRole('admin')) {
      this.navigateToPage('home');
      return;
    }

    // Load default tab (movies)
    window.adminManager.switchTab('movies');
  }

  refreshCurrentPage() {
    this.showPage(this.currentPage);
  }

  // Utility methods
  showLoading() {
    // Could add a global loading indicator here
  }

  hideLoading() {
    // Could hide global loading indicator here
  }

  handleError(error) {
    console.error('Application error:', error);
    window.uiManager.showToast('Произошла ошибка приложения', 'error');
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
  } catch (error) {
    console.error('Failed to initialize app:', error);
  }
});

// Global error handler
window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
});
