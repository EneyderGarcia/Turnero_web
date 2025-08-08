function mostrarMensaje(texto, tipo = 'success') {
  const mensaje = document.getElementById('mensaje');
  const mensajeTexto = document.getElementById('mensaje-texto');
  
  mensajeTexto.textContent = texto;
  mensaje.className = `alert alert-${tipo} alert-dismissible fade show`;
  mensaje.style.display = 'block';
  
  // Ocultar después de 3 segundos
  setTimeout(() => {
    mensaje.style.display = 'none';
  }, 3000);
}

function cargarOperadores() {
  fetch('/api/operadores')
    .then(res => {
      if (!res.ok) throw new Error('Error al cargar operadores');
      return res.json();
    })
    .then(data => {
      const lista = document.getElementById('listaOperadores');
      lista.innerHTML = '';
      
      if (data.operadores.length === 0) {
        const li = document.createElement('li');
        li.className = 'list-group-item text-muted';
        li.textContent = 'No hay operadores registrados';
        lista.appendChild(li);
        return;
      }
      
      data.operadores.forEach(op => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        
        const div = document.createElement('div');
        div.className = 'operador-item';
        div.textContent = op.nombre;
        
        const btnEliminar = document.createElement('button');
        btnEliminar.className = 'btn btn-danger btn-sm';
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.onclick = () => eliminarOperador(op.nombre);
        
        div.appendChild(btnEliminar);
        li.appendChild(div);
        lista.appendChild(li);
      });
    })
    .catch(err => {
      console.error('Error al cargar operadores:', err);
      mostrarMensaje('Hubo un error al cargar la lista de operadores.', 'danger');
    });
}

function agregarOperador() {
  const nombreInput = document.getElementById('nombreOperador');
  const nombre = nombreInput.value.trim();

  if (!nombre) {
    mostrarMensaje('Ingrese un nombre válido', 'warning');
    nombreInput.focus();
    return;
  }

  fetch('/api/operadores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre })
  })
    .then(res => {
      if (!res.ok) throw new Error(res.statusText);
      return res.json();
    })
    .then(data => {
      mostrarMensaje(data.mensaje || 'Operador agregado correctamente');
      cargarOperadores();
      nombreInput.value = '';
      nombreInput.focus();
    })
    .catch(err => {
      console.error('Error al agregar operador:', err);
      mostrarMensaje('No se pudo agregar el operador.', 'danger');
    });
}

function eliminarOperador(nombre) {
  if (!confirm(`¿Está seguro que desea eliminar al operador "${nombre}"?`)) return;

  fetch(`/api/operadores/${nombre}`, {
    method: 'DELETE'
  })
    .then(res => {
      if (!res.ok) throw new Error(res.statusText);
      return res.json();
    })
    .then(data => {
      mostrarMensaje(data.mensaje || 'Operador eliminado correctamente');
      cargarOperadores();
    })
    .catch(err => {
      console.error('Error al eliminar operador:', err);
      mostrarMensaje('No se pudo eliminar el operador.', 'danger');
    });
}

document.addEventListener('DOMContentLoaded', () => {
  cargarOperadores();

  const form = document.getElementById('formAgregarOperador');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      agregarOperador();
    });
  }
});