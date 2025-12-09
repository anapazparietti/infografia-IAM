document.addEventListener('DOMContentLoaded', () => {

const inicioBtn = document.getElementById('inicio-btn');
const contenidoInicio = document.getElementById('desplegado');

const desplegableBtn = document.querySelectorAll('.desplegado-btn');
const contenidoProgramas = document.getElementById('desplegado-programas');

inicioBtn.addEventListener('click', () => {
        contenidoInicio.style.display = contenidoInicio.style.display === 'block' ? 'none' : 'block';
    });

    // Opcional: cerrar el menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!inicioBtn.contains(e.target) && !contenidoInicio.contains(e.target) && !contenidoProgramas.contains(e.target)) {
            contenidoInicio.style.display = 'none';
            contenidoProgramas.style.display = 'none';
        }
    });

//desplegable programas
const programasBtn = document.getElementById('programas-btn');
programasBtn.addEventListener('click', () => {
        contenidoProgramas.style.display = contenidoProgramas.style.display === 'block' ? 'none' : 'block';
    });

});