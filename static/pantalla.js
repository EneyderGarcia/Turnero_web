// pantalla.js generado automáticamente
function actualizarPantalla() {
  fetch('/api/turno')
    .then(res => res.json())
    .then(data => {
      document.getElementById('turno').textContent = `TURNO: ${data.turno}`;
    });
}

// Actualiza cada segundo
setInterval(actualizarPantalla, 1000);
actualizarPantalla();
