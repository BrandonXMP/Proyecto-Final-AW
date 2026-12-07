let carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');

const contenedor = document.getElementById('carritoProductos');

function mostrarCarrito() {
  if (carrito.length === 0) {
    contenedor.innerHTML = '<p>El carrito está vacío</p>';
    return;
  }

  let total = 0;
  contenedor.innerHTML = '';

  carrito.forEach(p => {
    const subtotal = p.price * p.cantidad;
    total += subtotal;

    contenedor.innerHTML += `<div class="card shadow-sm mb-3">
                          <div class="card-body d-flex align-items-center flex-wrap gap-3">
                            <img src="${p.image}" width="80" height="80" style="object-fit:contain" alt="${p.title}">
                            <div class="flex-grow-1 text-start">
                              <h6 class="card-title">${p.title}</h6>
                              <p class="mb-0">$${p.price} c/u</p>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                              <button class="btn btn-sm btn-outline-light btnRestar" data-id="${p.id}">-</button>
                              <span class="cantidad-carrito">${p.cantidad}</span>
                              <button class="btn btn-sm btn-outline-light btnSumar" data-id="${p.id}">+</button>
                            </div>
                            <p class="mb-0 fw-bold subtotal-carrito">$${subtotal.toFixed(2)}</p>
                            <button class="btn btn-sm btn-danger btnEliminar" data-id="${p.id}">Eliminar</button>
                          </div>
                        </div>`;
  });

  contenedor.innerHTML += `<h4 class="text-end">Total: $${total.toFixed(2)}</h4>
                           <button class="btn btn-outline-danger" id="btnVaciar">Vaciar carrito</button>`;

  document.querySelectorAll('.btnSumar').forEach(btn => {
    btn.addEventListener('click', () => cambiarCantidad(Number(btn.dataset.id), 1));
  });

  document.querySelectorAll('.btnRestar').forEach(btn => {
    btn.addEventListener('click', () => cambiarCantidad(Number(btn.dataset.id), -1));
  });

  document.querySelectorAll('.btnEliminar').forEach(btn => {
    btn.addEventListener('click', () => eliminarProducto(Number(btn.dataset.id)));
  });

  document.getElementById('btnVaciar').addEventListener('click', vaciarCarrito);
}

function cambiarCantidad(id, cambio) {
  const producto = carrito.find(p => p.id === id);
  producto.cantidad += cambio;
  if (producto.cantidad < 1) producto.cantidad = 1;
  guardarCarrito();
}

function eliminarProducto(id) {
  carrito = carrito.filter(p => p.id !== id);
  guardarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
}

function guardarCarrito() {
  sessionStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

mostrarCarrito();