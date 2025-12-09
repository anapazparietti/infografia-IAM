document.addEventListener('DOMContentLoaded', () => {

// ======================== ======================== 
// SCRIPT NAVEGADOR: ABRIR PÁGINAS DENTRO DEL NAVEGADOR.

    const links = document.querySelectorAll('.ventana .cambio-btn');

    links.forEach(link => {
    link.addEventListener('click', () => {
    const ventana = link.closest('.ventana'); // la ventana actual
    const paginas = ventana.querySelectorAll('.pagina');

    paginas.forEach(p => p.style.display = 'none');

    const destino = link.dataset.pagina || 'about'; 
    const paginaDestino = ventana.querySelector(`#pagina-${destino}`);

    if (paginaDestino) {
        paginaDestino.style.display = 'block';
        }
    });
});

});



