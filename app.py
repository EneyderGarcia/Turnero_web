from flask import Flask, render_template, request, jsonify, redirect, url_for
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Habilita CORS para todas las rutas

# === Estado del sistema ===
turno_actual = 0
operadores = [
    {"id": 1, "nombre": "Operador 1", "color": "#3498db"},
    {"id": 2, "nombre": "Operador 2", "color": "#e74c3c"}
]

# === Rutas principales ===
@app.route('/')
def index():
    """Página de inicio para ingresar como operador"""
    return render_template('ingresar_operadores.html')

@app.route('/ingresar', methods=['POST'])
def ingresar_operador():
    """Maneja el formulario de ingreso"""
    nombre = request.form.get('nombre', '').strip()
    operador = next((op for op in operadores if op['nombre'].lower() == nombre.lower()), None)
    
    if operador:
        return redirect(url_for('vista_operador', nombre=nombre))
    return render_template('ingresar_operadores.html', 
                         error="Operador no registrado",
                         nombre_intentado=nombre)

@app.route('/operador/<nombre>')
def vista_operador(nombre):
    """Vista individual del operador"""
    operador = next((op for op in operadores if op['nombre'].lower() == nombre.lower()), None)
    if not operador:
        return redirect(url_for('index'))
    return render_template('operador.html', 
                         nombre=nombre,
                         color=operador['color'])

# ... (mantén las otras rutas API como estaban)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)