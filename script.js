document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.menu').forEach((menu) => {
        const toggle = menu.querySelector('.menu-toggle');
        const links = menu.querySelector('ul');

        if (!toggle || !links) return;

        toggle.addEventListener('click', () => {
            const isOpen = links.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
            toggle.textContent = isOpen ? '✕' : '☰';
        });

        links.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                links.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.setAttribute('aria-label', 'Abrir menú');
                toggle.textContent = '☰';
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 650) {
                links.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.textContent = '☰';
            }
        });
    });
});