(function () {
  const SESSION_KEY = 'alphabank-session';

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    } catch (error) {
      return null;
    }
  }

  function setSession(session) {
    const safeSession = {
      email: session.email || '',
      name: session.name || 'Alpha Bank User',
      initials: session.initials || 'AB',
      role: session.role || 'user',
      accountType: session.accountType || 'personal',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeSession));
    return safeSession;
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function getInitials(name) {
    const parts = String(name || 'Alpha Bank User').trim().split(/\s+/).filter(Boolean);
    return parts.slice(0, 2).map(part => part.charAt(0).toUpperCase()).join('') || 'AB';
  }

  function redirectToLogin() {
    window.location.href = 'https://alphabank910.github.io/Dashboard/';
  }

  function requireSession(requiredRole) {
    const session = getSession();
    if (!session) {
      redirectToLogin();
      return null;
    }
    if (requiredRole === 'admin' && session.role !== 'admin') {
      redirectToLogin();
      return null;
    }
    return session;
  }

  function logout(target) {
    clearSession();
    window.location.href = target || 'https://alphabank910.github.io/Dashboard/';
  }

  window.AlphaBankAuth = {
    getSession,
    setSession,
    clearSession,
    requireSession,
    logout,
    getInitials
  };

  document.addEventListener('DOMContentLoaded', function () {
    const body = document.body;
    const page = body ? body.dataset.page : '';
    const protectedRole = body ? body.dataset.protected : '';
    const session = protectedRole ? requireSession(protectedRole) : getSession();

    if (page === 'login' || page === 'signup') {
      if (session) {
        window.location.href = 'https://alphabank910.github.io/Dashboard/';
        return;
      }
    }

    if (session) {
      document.querySelectorAll('.user-name').forEach(function (el) {
        if (page !== 'admin') el.textContent = session.name;
      });
      document.querySelectorAll('.user-avatar').forEach(function (el) {
        if (!el.closest('.signup-item') && !el.closest('td')) {
          el.textContent = session.role === 'admin' ? 'AD' : (session.initials || getInitials(session.name));
        }
      });
    }

    document.querySelectorAll('[data-logout-link], .logout-link').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        logout('https://alphabank910.github.io/Dashboard/');
      });
    });
  });
})();
