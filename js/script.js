const btnTema = document.getElementById('btnTema');
const iconeTema = document.getElementById('iconeTema');
const html = document.documentElement;

btnTema.addEventListener('click', () => {
    const temaAtual = html.getAttribute('data-bs-theme');
    const novoTema = temaAtual === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-bs-theme', novoTema);
    iconeTema.className = novoTema === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
});