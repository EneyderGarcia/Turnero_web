// operador.js - Versión mejorada
function obtenerTurno() {
  fetch('/api/turno')
    .then(res => {
      if (!res.ok) throw new Error('Error al obtener turno');
      return res.json();
    })
    .then(data => {
      document.getElementById('turno').textContent = data.turno;
      document.title = `Turno: ${data.turno} - ${document.title.split(' - ')[0]}`;
    })
    .catch(err => {
      console.error('Error:', err);
      // Intenta reconectar después de 5 segundos
      setTimeout(obtenerTurno, 5000);
    });
}

function avanzarTurno() {
  const btn = document.querySelector('.btn-avanzar');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status"></span> Procesando...';
  
  fetch('/api/avanzar', { method: 'POST' })
    .then(res => {
      if (!res.ok) throw new Error('Error al avanzar turno');
      return res.json();
    })
    .then(data => {
      document.getElementById('turno').textContent = data.turno;
      // Efecto visual
      document.getElementById('turno').classList.add('animate__animated', 'animate__pulse');
      setTimeout(() => {
        document.getElementById('turno').classList.remove('animate__animated', 'animate__pulse');
      }, 1000);
    })
    .catch(err => {
      console.error('Error:', err);
      alert('No se pudo avanzar el turno. Intente nuevamente.');
    })
    .finally(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-arrow-right-circle"></i> Avanzar Turno';
    });
}

// Configuración inicial
document.addEventListener('DOMContentLoaded', () => {
  // Verificar que el operador está autenticado
  if (!"{{ nombre }}".trim()) {
    window.location.href = "/";
    return;
  }

  // Cargar turno inicial y actualizar cada 2 segundos
  obtenerTurno();
  setInterval(obtenerTurno, 2000);
  
  // Añadir animaciones
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';
  document.head.appendChild(style);
});