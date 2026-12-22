// Menú hamburguesa para móvil
var boton = document.querySelector('.menu-toggle');
var lista = document.querySelector('.menu ul');

boton.addEventListener('click', function () {
    lista.classList.toggle('is-open');

    if (lista.classList.contains('is-open')) {
        boton.setAttribute('aria-expanded', 'true');
    } else {
        boton.setAttribute('aria-expanded', 'false');
    }
});
