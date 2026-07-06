const toggleButton = document.getElementById('theme-toggle');
const icon = toggleButton.querySelector('i');

toggleButton.addEventListener('click', () => {
    // Toggles the light theme configuration on the body element
    document.body.classList.toggle('light-theme');
    
    // Updates the icon display visually depending on current mode
    if (document.body.classList.contains('light-theme')) {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
});