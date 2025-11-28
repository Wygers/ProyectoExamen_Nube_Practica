from flask import Flask
import mysql.connector

app = Flask(__name__)

@app.route("/")
def index():
    conn = mysql.connector.connect(
        host="db",
        user="root",
        password="12345",
        database="demo_db"
    )
    cursor = conn.cursor()
    cursor.execute("SELECT nombre, correo FROM usuarios")
    rows = cursor.fetchall()

    html = "<h1>Usuarios desde Python</h1>"
    for nombre, correo in rows:
        html += f"{nombre} - {correo}<br>"
    return html

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
