

    const burger = document.getElementById('burger');
    const mainNav = document.getElementById('main-nav');

    function closeMenu() {
    mainNav.classList.remove('open');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
}

    burger.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    burger.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

    // Referme le menu si on repasse en affichage desktop
    window.matchMedia('(min-width: 479px)').addEventListener('change', (e) => {
    if (e.matches) closeMenu();
});
