const btnTema = document.getElementById('btnTema');
const iconeTema = document.getElementById('iconeTema');
const html = document.documentElement;

if (btnTema && iconeTema) {
    btnTema.addEventListener('click', () => {
        const temaAtual = html.getAttribute('data-bs-theme');
        const novoTema = temaAtual === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-bs-theme', novoTema);
        iconeTema.className = novoTema === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    });
}

const btnCopiarEmail = document.getElementById('btnCopiarEmail');

if (btnCopiarEmail) {
    btnCopiarEmail.addEventListener('click', () => {
        navigator.clipboard.writeText('marcusviniciusjrofc2009@gmail.com');
        const textoOriginal = btnCopiarEmail.innerHTML;
        btnCopiarEmail.innerHTML = '<i class="bi bi-check2 me-2"></i>Copiado!';
        setTimeout(() => {
            btnCopiarEmail.innerHTML = textoOriginal;
        }, 2000);
    });
}

// Menu hambúrguer: fecha ao clicar num link e funciona mesmo sem CDN
const btnMenu = document.querySelector('.navbar-toggler');
const menuCollapse = document.getElementById('navbarNav');
const linksMenu = document.querySelectorAll('#navbarNav .nav-link');

if (btnMenu && menuCollapse) {
    btnMenu.addEventListener('click', () => {
        if (typeof bootstrap === 'undefined') {
            const aberto = menuCollapse.classList.toggle('show');
            btnMenu.setAttribute('aria-expanded', String(aberto));
        }
    });

    linksMenu.forEach((link) => {
        link.addEventListener('click', () => {
            if (menuCollapse.classList.contains('show')) {
                if (typeof bootstrap !== 'undefined') {
                    bootstrap.Collapse.getOrCreateInstance(menuCollapse).hide();
                } else {
                    menuCollapse.classList.remove('show');
                    btnMenu.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
}