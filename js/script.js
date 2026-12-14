const btnTema = document.getElementById('btnTema');
const iconeTema = document.getElementById('iconeTema');
const html = document.documentElement;

btnTema.addEventListener('click', () => {
    const temaAtual = html.getAttribute('data-bs-theme');
    const novoTema = temaAtual === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-bs-theme', novoTema);
    iconeTema.className = novoTema === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
});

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