import sqlite3
from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

def get_db():
    conn = sqlite3.connect('tienda.db')
    conn.row_factory = sqlite3.Row
    return conn

# Función para inicializar la base de datos de forma moderna
def init_db():
    conn = get_db()
    conn.execute('''CREATE TABLE IF NOT EXISTS postres 
                    (id TEXT PRIMARY KEY, nombre TEXT, precio INTEGER, descripcion TEXT)''')
    
    # Insertar datos iniciales solo si la tabla está vacía
    cursor = conn.execute('SELECT count(*) FROM postres')
    if cursor.fetchone()[0] == 0:
        conn.execute("INSERT INTO postres VALUES ('maracuya', 'Mousse de Maracuyá', 8000, 'Fresco y tropical.')")
        conn.execute("INSERT INTO postres VALUES ('milo', 'Volcán de Milo', 9500, 'Intenso chocolate.')")
        conn.execute("INSERT INTO postres VALUES ('oreo', 'Cheesecake de Oreo', 10000, 'Clásico con Oreo.')")
        conn.commit()
    conn.close()

# Inicializamos la base de datos dentro del contexto de la aplicación
with app.app_context():
    init_db()

@app.route('/')
def index():
    conn = get_db()
    postres = conn.execute('SELECT * FROM postres').fetchall()
    conn.close()
    return render_template('index.html', postres=postres)

@app.route('/admin', methods=['GET', 'POST'])
def admin():
    if request.method == 'POST':
        conn = get_db()
        conn.execute('INSERT INTO postres (id, nombre, precio, descripcion) VALUES (?, ?, ?, ?)', 
                     (request.form['id'], request.form['nombre'], request.form['precio'], request.form['descripcion']))
        conn.commit()
        conn.close()
        return redirect(url_for('index'))
    return render_template('admin.html')

if __name__ == '__main__':
    app.run(debug=True)