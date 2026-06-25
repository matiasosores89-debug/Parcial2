const API_URL = '/api/productos';

// Elementos del DOM
const productosContainer = document.getElementById('productos-container');
const loadingIndicator = document.getElementById('loading-indicator');
const errorMessage = document.getElementById('error-message');
const productoModalOverlay = document.getElementById('producto-modal-overlay');
const modalTitle = document.getElementById('modal-title');
const productoForm = document.getElementById('producto-form');
const productoIdInput = document.getElementById('producto-id');
const btnNuevoProducto = document.getElementById('btn-nuevo-producto');
const btnCancelarForm = document.getElementById('btn-cancelar-form');
const btnCerrarModal = document.getElementById('btn-cerrar-modal');
const btnGuardarProducto = document.getElementById('btn-guardar-producto');
const formValidationMessage = document.getElementById('form-validation-message');

// Estado
let productos = [];
let editando = false;

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  cargarProductos();
  configurarEventos();
});

// Cargar productos desde la API
async function cargarProductos() {
  mostrarLoading(true);
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error('Error al obtener los productos');
    productos = await respuesta.json();
    renderizarProductos();
    ocultarError();
  } catch (error) {
    console.error(error);
    mostrarError('Error al cargar los productos. Por favor, verifica tu conexión e inténtalo de nuevo.');
    productos = [];
    renderizarProductos();
  } finally {
    mostrarLoading(false);
  }
}

// Mostrar/ocultar indicador de carga
function mostrarLoading(mostrar) {
  if (mostrar) {
    loadingIndicator.classList.remove('hidden');
    productosContainer.classList.add('opacity-50');
  } else {
    loadingIndicator.classList.add('hidden');
    productosContainer.classList.remove('opacity-50');
  }
}

// Mostrar mensaje de error
function mostrarError(mensaje) {
  errorMessage.textContent = mensaje;
  errorMessage.classList.remove('hidden');
}

// Ocultar mensaje de error
function ocultarError() {
  errorMessage.classList.add('hidden');
}

// Renderizar la lista de productos
function renderizarProductos() {
  productosContainer.innerHTML = '';

  if (productos.length === 0) {
    productosContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 11v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-7M9 3a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2c0 1.1-.9 2-2 2H9a2 2 0 0 1-2-2V3z"/>
          </svg>
        </div>
        <h3 class="empty-state-title">No hay productos registrados</h3>
        <p class="empty-state-description">Comienza agregando tu primer producto usando el botón de "Nuevo producto" arriba.</p>
      </div>
    `;
    return;
  }

  productos.forEach(producto => {
    const card = document.createElement('div');
    card.className = 'producto-card';
    card.innerHTML = `
      <div class="producto-header">
        <h3 class="producto-title">
          ${producto.nombre}
          ${producto.stock === 0 ? '<span class="badge bg-error text-xs ml-2">AGOTADO</span>' : ''}
        </h3>
      </div>
      <div class="producto-datos">
        <div class="producto-item">
          <span class="producto-item-label">Categoría:</span>
          <span class="producto-item-value">${producto.categoria}</span>
        </div>
        <div class="producto-item">
          <span class="producto-item-label">Talle:</span>
          <span class="producto-item-value">${producto.talle}</span>
        </div>
        <div class="producto-item">
          <span class="producto-item-label">Color:</span>
          <span class="producto-item-value">${producto.color}</span>
        </div>
        <div class="producto-item">
          <span class="producto-item-label">Precio:</span>
          <span class="producto-item-value">$${parseFloat(producto.precio).toFixed(2)}</span>
        </div>
        <div class="producto-item">
          <span class="producto-item-label">Stock:</span>
          <span class="producto-stock ${producto.stock > 0 ? 'alto' : 'bajo'}">
            ${producto.stock} ${producto.stock === 1 ? 'unidad' : 'unidades'}
          </span>
        </div>
      </div>
      <div class="producto-acciones">
        <button class="btn btn-outline btn-sm flex-1 mec-2 btn-editar" data-id="${producto.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/>
          </svg>
          Editar
        </button>
        <button class="btn btn-error btn-sm flex-1 btn-eliminar" data-id="${producto.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
          </svg>
          Eliminar
        </button>
      </div>
    `;
    productosContainer.appendChild(card);
  });

  // Agregar event listeners a los botones
  document.querySelectorAll('.btn-editar').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.closest('button').dataset.id);
      editarProducto(id);
    });
  });

  document.querySelectorAll('.btn-eliminar').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.target.closest('button').dataset.id);
      eliminarProducto(id);
    });
  });
}

// Abrir modal para crear nuevo producto
btnNuevoProducto.addEventListener('click', () => {
  editando = false;
  modalTitle.textContent = 'Nuevo producto';
  productoForm.reset();
  productoIdInput.value = '';
  limpiarValidacionesFormulario();
  productoModalOverlay.classList.remove('hidden');
  productoModalOverlay.classList.add('active');
  // Enfocar el primer campo
  setTimeout(() => {
    document.getElementById('nombre').focus();
  }, 100);
});

// Cerrar modal
function cerrarModal() {
  productoModalOverlay.classList.add('hidden');
  productoModalOverlay.classList.remove('active');
  productoForm.reset();
  productoIdInput.value = '';
  editando = false;
  limpiarValidacionesFormulario();
  ocultarMensajeValidacionFormulario();
}

btnCancelarForm.addEventListener('click', cerrarModal);
btnCerrarModal.addEventListener('click', cerrarModal);
productoModalOverlay.addEventListener('click', (e) => {
  if (e.target === productoModalOverlay) cerrarModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !productoModalOverlay.classList.contains('hidden')) {
    cerrarModal();
  }
});

// Guardar producto (crear o editar)
productoForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Validar formulario
  if (!validarFormulario()) {
    return;
  }

  const productoData = {
    nombre: document.getElementById('nombre').value.trim(),
    categoria: document.getElementById('categoria').value.trim(),
    talle: document.getElementById('talle').value.trim(),
    color: document.getElementById('color').value.trim(),
    precio: parseFloat(document.getElementById('precio').value),
    stock: parseInt(document.getElementById('stock').value)
  };

  try {
    mostrarLoading(true);
    let respuesta;
    if (editando && productoIdInput.value) {
      // Actualizar producto existente
      respuesta = await fetch(`${API_URL}/${productoIdInput.value}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productoData)
      });
    } else {
      // Crear nuevo producto
      respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productoData)
      });
    }

    if (!respuesta.ok) {
      const errorData = await respuesta.json();
      throw new Error(errorData.error || 'Error al guardar el producto');
    }

    await respuesta.json();
    cerrarModal();
    await cargarProductos();
    mostrarNotificacion('Producto guardado correctamente', 'success');
  } catch (error) {
    console.error(error);
    mostrarMensajeValidacionFormulario(error.message || 'Error al guardar el producto. Por favor, verifica los datos e inténtalo de nuevo.', 'error');
  } finally {
    mostrarLoading(false);
  }
});

// Editar producto
function editarProducto(id) {
  const producto = productos.find(p => p.id === id);
  if (!producto) return;

  editando = true;
  modalTitle.textContent = 'Editar producto';
  productoIdInput.value = producto.id;
  document.getElementById('nombre').value = producto.nombre;
  document.getElementById('categoria').value = producto.categoria;
  document.getElementById('talle').value = producto.talle;
  document.getElementById('color').value = producto.color;
  document.getElementById('precio').value = producto.precio;
  document.getElementById('stock').value = producto.stock;
  productoModalOverlay.classList.remove('hidden');
  productoModalOverlay.classList.add('active');
  limpiarValidacionesFormulario();
  ocultarMensajeValidacionFormulario();

  // Enfocar el primer campo después de un breve retraso
  setTimeout(() => {
    document.getElementById('nombre').focus();
    document.getElementById('nombre').select();
  }, 100);
}

// Eliminar producto
async function eliminarProducto(id) {
  if (!confirm('¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer.')) {
    return;
  }

  try {
    mostrarLoading(true);
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!respuesta.ok) {
      const errorData = await respuesta.json();
      throw new Error(errorData.error || 'Error al eliminar el producto');
    }

    await cargarProductos();
    mostrarNotificacion('Producto eliminado correctamente', 'success');
  } catch (error) {
    console.error(error);
    mostrarError('Error al eliminar el producto. Por favor, inténtalo de nuevo.');
  } finally {
    mostrarLoading(false);
  }
}

// Funciones de validación del formulario
function validarFormulario() {
  limpiarValidacionesFormulario();
  ocultarMensajeValidacionFormulario();

  let esValido = true;

  // Validar nombre
  const nombreInput = document.getElementById('nombre');
  if (!nombreInput.value.trim()) {
    marcarErrorCampo(nombreInput, 'El nombre es obligatorio');
    esValido = false;
  }

  // Validar categoría
  const categoriaInput = document.getElementById('categoria');
  if (!categoriaInput.value.trim()) {
    marcarErrorCampo(categoriaInput, 'La categoría es obligatoria');
    esValido = false;
  }

  // Validar talle
  const talleInput = document.getElementById('talle');
  if (!talleInput.value.trim()) {
    marcarErrorCampo(talleInput, 'El talle es obligatorio');
    esValido = false;
  }

  // Validar color
  const colorInput = document.getElementById('color');
  if (!colorInput.value.trim()) {
    marcarErrorCampo(colorInput, 'El color es obligatorio');
    esValido = false;
  }

  // Validar precio
  const precioInput = document.getElementById('precio');
  const precio = parseFloat(precioInput.value);
  if (isNaN(precio) || precio <= 0) {
    marcarErrorCampo(precioInput, 'El precio debe ser un número mayor a 0');
    esValido = false;
  }

  // Validar stock
  const stockInput = document.getElementById('stock');
  const stock = parseInt(stockInput.value);
  if (isNaN(stock) || stock < 0) {
    marcarErrorCampo(stockInput, 'El stock debe ser un número entero mayor o igual a 0');
    esValido = false;
  }

  return esValido;
}

function marcarErrorCampo(input, mensaje) {
  input.classList.add('is-invalid');
  const feedback = input.parentElement.querySelector('.invalid-feedback');
  if (feedback) {
    feedback.textContent = mensaje;
  }
}

function limpiarValidacionesFormulario() {
  const inputs = productoForm.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.classList.remove('is-invalid', 'is-success');
  });

  const feedbacks = productoForm.querySelectorAll('.invalid-feedback');
  feedbacks.forEach(feedback => {
    feedback.textContent = '';
  });
}

function mostrarMensajeValidacionFormulario(mensaje, tipo = 'error') {
  formValidationMessage.textContent = mensaje;
  formValidationMessage.className = `mt-4 text-center ${tipo === 'success' ? 'text-success' : 'text-error'}`;
  formValidationMessage.classList.remove('hidden');
}

function ocultarMensajeValidacionFormulario() {
  formValidationMessage.classList.add('hidden');
}

// Mostrar notificación temporal
function mostrarNotificacion(mensaje, tipo = 'info') {
  // Remover notificaciones existentes
  const notificacionesExistentes = document.querySelectorAll('.notificacion');
  notificacionesExistentes.forEach(notif => notif.remove());

  // Crear nueva notificación
  const notificacion = document.createElement('div');
  notificacion.className = `notificacion fixed bottom-4 right-4 px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in`;

  if (tipo === 'success') {
    notificacion.style.backgroundColor = '#d1fae5';
    notificacion.style.color = '#059669';
    notificacion.style.borderLeft = '4px solid #10b981';
  } else if (tipo === 'error') {
    notificacion.style.backgroundColor = '#fee2e2';
    notificacion.style.color = '#991b1b';
    notificacion.style.borderLeft = '4px solid #ef4444';
  } else {
    notificacion.style.backgroundColor = '#dbeafe';
    notificacion.style.color = '#1e40af';
    notificacion.style.borderLeft = '4px solid #3b82f6';
  }

  notificacion.innerHTML = `
    <div class="flex items-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        ${tipo === 'success' ? '<path d="M9 12l2 2 4-4"/>' : tipo === 'error' ? '<path d="M18 8L6 6m0 0l6 6m6-6l-6 6"/>' : '<path d="M12 8v4l3 3"/>'}
      </svg>
      <span>${mensaje}</span>
    </div>
  `;

  document.body.appendChild(notificacion);

  // Remover después de 3 segundos
  setTimeout(() => {
    notificacion.classList.add('opacity-0');
    setTimeout(() => {
      notificacion.remove();
    }, 300);
  }, 3000);
}

// Añadir estilos dinámicos para clases utility utilizadas
function agregarEstilosUtility() {
  const style = document.createElement('style');
  style.textContent = `
    .opacity-50 { opacity: 0.5; }
    .hidden { display: none !important; }
    .flex-1 { flex: 1 1 0%; }
    .me-2 { margin-end: 0.5rem; }
    .ms-2 { margin-start: 0.5rem; }
    .mec-2 { margin-end: 0.5rem; margin-start: 0.5rem; }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.65rem;
      font-weight: 600;
      padding: 0.25rem 0.5rem;
      border-radius: 0.25rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .bg-error {
      background-color: #fee2e2;
      color: #991b1b;
    }
    .text-xs { font-size: 0.75rem; }
    .notificacion {
      transition: opacity 0.3s ease;
    }
    .notificacion.opacity-0 {
      opacity: 0;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);
}

// Ejecutar al cargar
agregarEstilosUtility();