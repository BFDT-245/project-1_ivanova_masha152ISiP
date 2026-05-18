document.addEventListener('DOMContentLoaded', function() {
  const themeButton = document.querySelector('.theme-btn');
  const body = document.body;

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.classList.add(savedTheme);
  }

  themeButton.addEventListener('click', function() {
    body.classList.toggle('dark-theme');

    if (body.classList.contains('dark-theme')) {
      localStorage.setItem('theme', 'dark-theme');
    } else {
      localStorage.removeItem('theme');
    }
  });
});
