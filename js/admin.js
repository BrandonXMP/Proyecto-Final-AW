let usuarioActual = JSON.parse(sessionStorage.getItem('usuarioActual'));
document.getElementById('nombreUsuario').innerText = usuarioActual ? usuarioActual.nombre : 'Invitado';

const carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');
document.getElementById('carrito').innerText = carrito.length;

const contenedor = document.getElementById('productos');

async function cargarProductos(categoria = 'womens-dresses') {
  contenedor.innerHTML = '<div class="text-center">Cargando productos...</div>';

  try {
    const categoriasCompatibles = {
      "all": ['womens-dresses', 'mens-shirts'],
      "women's clothing": 'womens-dresses',
      "men's clothing": 'mens-shirts'
    };
    const categoriaApi = categoriasCompatibles[categoria.toLowerCase()] || categoria;
    const categoriasApi = Array.isArray(categoriaApi) ? categoriaApi : [categoriaApi];
    const respuestas = await Promise.all(categoriasApi.map(categoriaApi =>
      fetch('https://dummyjson.com/products/category/' + encodeURIComponent(categoriaApi))
    ));
    if (respuestas.some(res => !res.ok)) throw new Error('No se pudieron cargar los productos');
    const datos = await Promise.all(respuestas.map(res => res.json()));
    const productos = datos.flatMap(data => data.products || []);

    if (!productos || productos.length === 0) {
      contenedor.innerHTML = '<div class="text-center">No hay productos</div>';
      return;
    }

    contenedor.innerHTML = '';
    productos.forEach(p => {
      const imagen = p.thumbnail || p.images?.[0] || '';
      const datos = JSON.stringify({ id: p.id, title: p.title, price: p.price, image: imagen }).replace(/'/g, '&#39;');

      contenedor.innerHTML += `<div class="col-md-6 col-lg-3">
                                  <div class="card shadow-sm h-100">
                                    <img src="${imagen}" class="card-img-top p-3" style="height:200px;object-fit:contain" alt="${p.title}">
                                    <div class="card-body d-flex flex-column">
                                      <h6 class="card-title">
                                        <a href="detalle.html?id=${p.id}" class="stretched-link text-reset text-decoration-none">${p.title}</a>
                                      </h6>
                                      <p class="card-text fw-bold">$${p.price}</p>
                                      <div class="mt-auto">
                                        <button class="btn btn-sm btn-primary w-100 position-relative" style="z-index:2" data-info='${datos}'>En existencia</button>
                                      </div>
                                    </div>
                                  </div>
                                </div>`;
    });

    document.querySelectorAll('.btnAgregar').forEach(btn => {
      btn.addEventListener('click', () => {
        
        const producto = JSON.parse(btn.dataset.info);
        agregarAlCarrito(producto);
      });
    });

  } catch (error) {
    contenedor.innerHTML = '<div class="text-danger">Error al cargar productos</div>';
    alert('Ocurrió un error al cargar los productos. Por favor, inténtalo de nuevo más tarde.');
    console.log(error);
  }
}

cargarProductos();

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

document.getElementById('categoriaSelect').addEventListener('change',() => {
  cargarProductos(document.getElementById('categoriaSelect').value);
});


document.getElementById('filtro').addEventListener('keyup',() => {
  const texto = document.getElementById('filtro').value.toLowerCase();
  
  document.querySelectorAll('.card').forEach(card => {
    const title = card.querySelector('.card-title').textContent.toLowerCase();
    card.closest('.col-md-6').style.display = title.includes(texto) ? '' : 'none';
  });
});


















//---Template

/*`<div class="col-md-3">
                              <div class="card shadow-sm h-100">
                                <img src="${p.image}" class="card-img-top p-3" style="height:200px;object-fit:contain" alt="${p.title}">
                                <div class="card-body d-flex flex-column">
                                  <h6 class="card-title">${p.title}</h6>
                                  <p class="card-text fw-bold">$${p.price}</p>
                                  <div class="mt-auto">
                                    <button class="btn btn-sm btn-primary w-100 btnAgregar" data-info='${datos}'>Agregar al carrito</button>
                                  </div>
                                </div>
                              </div>
                            </div>`*/
