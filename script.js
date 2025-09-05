// Toggle del menú móvil accesible
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');

if (toggle && menu) {
    toggle.addEventListener('click', () => {
        const abierto = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!abierto));
        menu.classList.toggle('abierto');
    });

    // Cerrar al hacer click en un enlace
    menu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('abierto');
        });
    });
}

// Año dinámico en footer
const anio = document.getElementById('anio');
if (anio) anio.textContent = new Date().getFullYear();
