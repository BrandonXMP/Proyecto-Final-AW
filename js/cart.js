
const contenido = document.getElementById('contenidoCarrito');
const vaciar = document.getElementById('vaciarBtn');

function cargarCarrito(){
    const carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');

    document.getElementById('carrito').innerText = '(' + carrito.length + ' articulos)';
    if(carrito.length == 0){
        contenido.innerHTML = '<div class = "alert alert-info">El carrito esta vacio</div>'
        return;
    }
    let total = 0;
    let lista = '<div class="list-group">';

    carrito.forEach((p, i) => {
        total += p.price * p.cantidad;
        lista += `<div class="list-group-item d-flex align-items-center">
                    <img src="${p.image}" style="height:60px" class="me-3">
                    <div class="flex-grow-1">
                        <h6 class="mb-1">${p.title}</h6>
                        <h6 class="mb-1">Precio: $${p.price}</h6>
                        SubTotal: <small>$${(p.price * p.cantidad).toFixed(2)}</small>
                    </div>
                    <div>
                        <button class="btn btn-sm btn-outline-secondary me-2 disminuir" data-index="${i}">-</button>
                        <small class="me-2">${p.cantidad}</small>
                        <button class="btn btn-sm btn-outline-secondary aumentar" data-index="${i}">+</button>
                        
                        <button class="btn btn-sm btn-danger ms-2 eliminar" data-index=${i}"">Eliminar</button>
                    </div>
                </div>`;
    });

    lista += `</div>
              <div class="mt-3 text-light"><h5>Total $${total.toFixed(2)}</h5></div>`
    contenido.innerHTML = lista;

    document.querySelectorAll('.aumentar').forEach(btn => btn.addEventListener('click', () => {
        const j = parseInt(btn.dataset.index);
        cambiarCantidad(carrito, j, 1);
    }));
    document.querySelectorAll('.disminuir').forEach(btn => btn.addEventListener('click', () => {
        const j = parseInt(btn.dataset.index);
        cambiarCantidad(carrito, j, -1);
    }));
    document.querySelectorAll('.eliminar').forEach(btn => btn.addEventListener('click', () => {
        const j = parseInt(btn.dataset.index);
        eliminar(carrito, j);
    }));

}

cargarCarrito();

function cambiarCantidad(carrito, index, valor){
    carrito[index].cantidad += valor;
    if(carrito[index].cantidad <= 0)
        carrito[index].cantidad = 1;
    sessionStorage.setItem('carrito', JSON.stringify(carrito));
    cargarCarrito();
}
function eliminar(carrito, index){
    carrito.splice(index, 1);
    
    sessionStorage.setItem('carrito', JSON.stringify(carrito));
    cargarCarrito();
    
}
vaciar.addEventListener('click', () => {
    if(confirm('¿Deseas vaciar el carrito?')){
        sessionStorage.setItem('carrito', JSON.stringify([]));
        cargarCarrito();
    }
});

















//---Template

/*'<div class="list-group">'


`<div class="list-group-item d-flex align-items-center">
                    <img src="" style="height:60px" class="me-3">
                    <div class="flex-grow-1">
                        <h6 class="mb-1"></h6>
                        <h6 class="mb-1">Precio: </h6>
                        SubTotal: <small>$</small>
                    </div>
                    <div>
                        <button class="btn btn-sm btn-outline-secondary me-2 disminuir" data-index="">-</button>
                        <small class="me-2"></small>
                        <button class="btn btn-sm btn-outline-secondary aumentar" data-index="">+</button>
                        
                        <button class="btn btn-sm btn-danger ms-2 eliminar" data-index="">Eliminar</button>
                    </div>
                </div>`


`</div>
              <div class="mt-3"><h5>Total: $</h5></div>`*/
