const contenedor = document.querySelector('.cards-img');
const btnIzq = document.getElementById('izquierda');
const btnDer = document.getElementById('derecha');

btnIzq.addEventListener('click', function() {
    contenedor.scrollBy({ left: -300, behavior: 'smooth' });
});

btnDer.addEventListener('click', function() {
    contenedor.scrollBy({ left: 300, behavior: 'smooth' });
});