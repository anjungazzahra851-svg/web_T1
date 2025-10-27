const btnTheme = document.getElementById("btnToggleTheme");

btnTheme?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    'theme',
    document.body.classList.contains('dark-mode') ? 'dark' : 'light'
  );
});

// Apply preferensi saat load halaman
if(localStorage.getItem('theme') === 'dark'){
  document.body.classList.add('dark-mode');
}
