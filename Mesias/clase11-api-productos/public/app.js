const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const buscarNombre = document.getElementById('buscarNombre');
const btnBuscar = document.getElementById('btnBuscar');
const btnLimpiar = document.getElementById('btnLimpiar');

// DELETE: elimina un producto por su id
async function eliminarProducto(id) {
  const respuesta = await fetch(`/productos/${id}`, {
    method: 'DELETE'
  });
  const datos = await respuesta.json();
  if (!respuesta.ok) {
    alert(datos.error || 'Error al eliminar el producto');
    return;
  }
  const terminoActual = buscarNombre.value.trim();
  if (terminoActual) {
    buscarProductos();
  } else {
    cargarProductos();
  }
}

function mostrarProductos(productos, mostrarEliminar = false) {
  lista.innerHTML = '';
  if (productos.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No se encontraron productos.';
    lista.appendChild(li);
    return;
  }
  productos.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.id} - ${p.nombre}: $${p.precio}` + (p.categoria ? ` (${p.categoria})` : '');

    if (mostrarEliminar) {
      const btnEliminar = document.createElement('button');
      btnEliminar.type = 'button';
      btnEliminar.textContent = 'Eliminar';
      btnEliminar.addEventListener('click', () => eliminarProducto(p.id));

      li.appendChild(document.createTextNode(' '));
      li.appendChild(btnEliminar);
    }

    lista.appendChild(li);
  });
}

// GET: obtiene y muestra todos los productos (sin botón Eliminar)
async function cargarProductos() {
  const respuesta = await fetch('/productos');
  const productos = await respuesta.json();
  mostrarProductos(productos, false);
}

// GET: busca productos por nombre usando req.query
async function buscarProductos() {
  const nombre = buscarNombre.value.trim();
  if (!nombre) {
    return cargarProductos();
  }
  const respuesta = await fetch(`/buscar?nombre=${encodeURIComponent(nombre)}`);
  const datos = await respuesta.json();
  if (!respuesta.ok) {
    alert(datos.error || 'Error al buscar');
    return;
  }
  mostrarProductos(datos, true);
}

btnBuscar.addEventListener('click', buscarProductos);

buscarNombre.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    buscarProductos();
  }
});

btnLimpiar.addEventListener('click', () => {
  buscarNombre.value = '';
  cargarProductos();
});

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  const respuesta = await fetch('/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: document.getElementById('nombre').value,
      precio: document.getElementById('precio').value,
      categoria: document.getElementById('categoria').value
    })
  });
  const datos = await respuesta.json();
  if (!respuesta.ok) {
    alert(datos.error || 'Error al agregar el producto');
    return;
  }
  formulario.reset();
  cargarProductos();
});

cargarProductos();