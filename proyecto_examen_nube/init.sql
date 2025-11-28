CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50),
    correo VARCHAR(50)
);

INSERT INTO usuarios (nombre, correo) VALUES
('Juan Pérez', 'juan@mail.com'),
('Ana Torres', 'ana@mail.com');
