<?php
$conn = new mysqli("db", "root", "12345", "demo_db");

$result = $conn->query("SELECT * FROM usuarios");

echo "<h1>Usuarios desde PHP</h1>";
while ($row = $result->fetch_assoc()) {
  echo $row['nombre'] . " - " . $row['correo'] . "<br>";
}
?>
