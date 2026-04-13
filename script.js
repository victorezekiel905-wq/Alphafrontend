document.addEventListener('DOMContentLoaded', function () {
  const body = document.body;
  const currentPage = body ? body.dataset.page : '';

  const dropdown = document.querySelector('.nav-dropdown');
  const dropdownToggle = document.querySelector('.nav-dropdown-toggle');
  if (dropdown && dropdownToggle && !dropdown.dataset.dropdownBound) {
    dropdown.dataset.dropdownBound = 'true';
    dropdownToggle.setAttribute('aria-expanded', 'false');

    dropdownToggle.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      const isOpen = dropdown.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    dropdown.querySelectorAll('.nav-dropdown-menu a').forEach(function (link) {
      link.addEventListener('click', function () {
        dropdown.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (event) {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (typeof window.showSection === 'function') {
    const pageMap = {
      dashboard: 'overview',
      transactions: 'transactions',
      profile: 'profile'
    };

    if (pageMap[currentPage]) {
      const target = document.querySelector('[data-page-link="' + currentPage + '"]');
      window.showSection(pageMap[currentPage], target || undefined);
      const title = document.getElementById('topbarTitle');
      if (title && currentPage === 'dashboard') title.textContent = 'Dashboard';
      if (title && currentPage === 'transactions') title.textContent = 'Transactions';
      if (title && currentPage === 'profile') title.textContent = 'Profile';
    }

    if (currentPage === 'transfer') {
      const target = document.querySelector('[data-page-link="transfer"]');
      window.showSection('overview');
      document.querySelectorAll('.nav-item').forEach(function (item) { item.classList.remove('active'); });
      if (target) target.classList.add('active');
      const title = document.getElementById('topbarTitle');
      if (title) title.textContent = 'Transfer';
      setTimeout(function () {
        if (typeof window.openSendModal === 'function') {
          window.openSendModal();
        }
      }, 250);
    }
  }

  document.querySelectorAll('[data-page-link]').forEach(function (link) {
    link.classList.toggle('active', link.dataset.pageLink === currentPage);
  });

  document.querySelectorAll('.sidebar .nav-item, .sidebar .banking-link').forEach(function (link) {
    if (link.dataset.mobileCloseBound) return;
    link.dataset.mobileCloseBound = 'true';
    link.addEventListener('click', function () {
      if (window.innerWidth <= 900 && typeof window.closeSidebar === 'function') {
        window.closeSidebar();
      }
    });
  });

  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (typeof window.closeMobileNav === 'function') window.closeMobileNav();
      if (typeof window.closeSidebar === 'function') window.closeSidebar();
      if (typeof window.closeSendModal === 'function') window.closeSendModal();
      if (dropdown) dropdown.classList.remove('open');
    }
  });
});
