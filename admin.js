document.addEventListener('DOMContentLoaded', function () {
  if (document.body && document.body.dataset.page === 'admin') {
    document.querySelectorAll('.action-btn').forEach(function (button) {
      button.setAttribute('aria-label', button.getAttribute('title') || 'Admin action');
    });
  }
});
