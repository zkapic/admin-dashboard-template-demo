// Toggle sidebar
document.getElementById('sidebarToggle').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('sidebar-wrapper').classList.toggle('d-none');
});

// Toggle dark mode
document.getElementById('darkModeToggle').addEventListener('click', function() {
  document.body.classList.toggle('dark-mode');
});
