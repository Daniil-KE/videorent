// Authentication System
class AuthManager {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  init() {
    this.loadCurrentUser();
    this.bindEvents();
  }

  loadCurrentUser() {
    const user = window.dataManager.getCurrentUser();
    if (user) {
      this.setCurrentUser(user);
    }
  }

  bindEvents() {
    // Login button
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
      loginBtn.addEventListener('click', () => this.showLoginModal());
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.logout());
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    }
  }

  showLoginModal() {
    window.uiManager.showModal('loginModal');
  }

  hideLoginModal() {
    window.uiManager.hideModal('loginModal');
  }

  async handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      window.uiManager.showToast('Пожалуйста, заполните все поля', 'error');
      return;
    }

    const user = window.dataManager.login(email, password);
    
    if (user) {
      this.setCurrentUser(user);
      this.hideLoginModal();
      window.uiManager.showToast(`Добро пожаловать, ${user.firstName}!`, 'success');
      
      // Reset form
      document.getElementById('loginForm').reset();
      
      // Refresh current page
      if (window.app) {
        window.app.refreshCurrentPage();
      }
    } else {
      window.uiManager.showToast('Неверный email или пароль', 'error');
    }
  }

  logout() {
    window.dataManager.logout();
    this.currentUser = null;
    this.updateUI();
    window.uiManager.showToast('Вы вышли из системы', 'success');
    
    // Redirect to home if on admin page
    if (window.app && window.app.currentPage === 'admin') {
      window.app.navigateToPage('home');
    } else if (window.app) {
      window.app.refreshCurrentPage();
    }
  }

  setCurrentUser(user) {
    this.currentUser = user;
    this.updateUI();
  }

  updateUI() {
    const authSection = document.getElementById('authSection');
    const userSection = document.getElementById('userSection');
    const userName = document.getElementById('userName');
    const adminOnlyElements = document.querySelectorAll('.admin-only');
    const moderatorOnlyElements = document.querySelectorAll('.moderator-only');

    if (this.currentUser) {
      // Show user section, hide auth section
      authSection.classList.add('hidden');
      userSection.classList.remove('hidden');
      userName.textContent = `${this.currentUser.firstName} ${this.currentUser.lastName}`;

      // Show/hide admin elements
      adminOnlyElements.forEach(element => {
        if (this.currentUser.role === 'admin') {
          element.classList.remove('hidden');
        } else {
          element.classList.add('hidden');
        }
      });

      // Show/hide moderator elements
      moderatorOnlyElements.forEach(element => {
        if (this.currentUser.role === 'admin' || this.currentUser.role === 'moderator') {
          element.classList.remove('hidden');
        } else {
          element.classList.add('hidden');
        }
      });
    } else {
      // Show auth section, hide user section
      authSection.classList.remove('hidden');
      userSection.classList.add('hidden');

      // Hide admin and moderator elements
      adminOnlyElements.forEach(element => {
        element.classList.add('hidden');
      });
      moderatorOnlyElements.forEach(element => {
        element.classList.add('hidden');
      });
    }
  }

  isLoggedIn() {
    return !!this.currentUser;
  }

  hasRole(role) {
    if (!this.currentUser) return false;
    
    switch (role) {
      case 'admin':
        return this.currentUser.role === 'admin';
      case 'moderator':
        return this.currentUser.role === 'admin' || this.currentUser.role === 'moderator';
      case 'user':
        return true; // All logged in users are users
      default:
        return false;
    }
  }

  requireAuth() {
    if (!this.isLoggedIn()) {
      this.showLoginModal();
      return false;
    }
    return true;
  }

  requireRole(role) {
    if (!this.requireAuth()) return false;
    
    if (!this.hasRole(role)) {
      window.uiManager.showToast('У вас нет прав для выполнения этого действия', 'error');
      return false;
    }
    return true;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  getUserRole() {
    return this.currentUser ? this.currentUser.role : null;
  }

  canEditMovies() {
    return this.hasRole('moderator');
  }

  canDeleteMovies() {
    return this.hasRole('admin');
  }

  canManageUsers() {
    return this.hasRole('admin');
  }

  canRentMovies() {
    return this.isLoggedIn();
  }
}

// Create global instance
window.authManager = new AuthManager();
