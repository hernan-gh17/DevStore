const contadorCarrito = document.querySelector('#contador-carrito');
const botonesAgregar = document.querySelectorAll('.btn-agregar');

let totalProductos = 0;

botonesAgregar.forEach((boton) =>{
    boton.addEventListener('click', () => {

        totalProductos = totalProductos + 1;
        contadorCarrito.textContent = totalProductos;

        boton.textContent = '¡Agregado! ✓';
        setTimeout(() => {
            boton.textContent = 'Agregar al carrito';
        }, 1000);
    });
});