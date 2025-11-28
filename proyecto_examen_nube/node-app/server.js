const express = require("express");
const mysql = require("mysql2");
const app = express();
const PORT = 3000;

const db = mysql.createConnection({
  host: "db",
  user: "root",
  password: "12345",
  database: "demo_db"
});

app.get("/", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, results) => {
    if (err) return res.send(err);
    let html = "<h5>Usuarios desde Node.js</h5>";
    results.forEach(u => html += `${u.nombre} - ${u.correo}<br>`);
    res.send(html);
  });
});

app.listen(PORT, () => console.log("Node corriendo en puerto", PORT));
