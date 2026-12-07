const carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');
document.getElementById('carrito').innerText = carrito.length;

// El id llega en la dirección: detalle.html?id=5
const id = new URLSearchParams(window.location.search).get('id');

const imagenProducto = document.getElementById('imagenProducto');
const nombreProducto = document.getElementById('nombreProducto');
const precioProducto = document.getElementById('precioProducto');
const descripcionProducto = document.getElementById('descripcionProducto');
const btnAgregar = document.getElementById('btnAgregar');

let producto = null;

async function cargarDetalle() {
  if (!id) {
    nombreProducto.textContent = 'No se indicó qué producto mostrar';
    return;
  }

  try {
    const res = await fetch('https://dummyjson.com/products/' + encodeURIComponent(id));
    if (!res.ok) throw new Error('No se pudo cargar el producto');
    const p = await res.json();

    const imagen = p.thumbnail || p.images?.[0] || '';
    producto = { id: p.id, title: p.title, price: p.price, image: imagen };

    imagenProducto.src = imagen;
    imagenProducto.alt = p.title;
    nombreProducto.textContent = p.title;
    precioProducto.textContent = '$' + p.price;
    descripcionProducto.textContent = p.description;
    document.title = p.title + ' | Pibble Fashion';
    btnAgregar.disabled = false;

  } catch (error) {
    nombreProducto.textContent = 'Error al cargar el producto';
    console.log(error);
  }
}

cargarDetalle();

btnAgregar.addEventListener('click', () => agregarAlCarrito(producto));

function agregarAlCarrito(producto) {
  const indice = carrito.findIndex(p => p.id === producto.id);
  if (indice >= 0) {
    carrito[indice].cantidad += 1;
  } else {
    producto.cantidad = 1;
    carrito.push(producto);
  }
  sessionStorage.setItem('carrito', JSON.stringify(carrito));

  document.getElementById('carrito').innerText = carrito.length;
  alert('Producto agregado al carrito');
}