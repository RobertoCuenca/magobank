-- database/schema.sql

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS magobank CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE magobank;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabla magys: saldo de puntos por usuario
CREATE TABLE IF NOT EXISTS magys (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    balance INT NOT NULL DEFAULT 0,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_magys_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabla faq: palabras clave y respuestas de Magdy
CREATE TABLE IF NOT EXISTS faq (
    id INT AUTO_INCREMENT PRIMARY KEY,
    keyword VARCHAR(100) NOT NULL,
    response TEXT NOT NULL
);

-- Datos de ejemplo para Magdy
INSERT INTO faq (keyword, response) VALUES
('magys', 'Los Magys son puntos de fidelidad que ganas usando Mago Bank. Puedes canjearlos por beneficios en tu panel.'),
('saldo', 'Puedes ver tu saldo de Magys en el panel de usuario, luego de iniciar sesión.'),
('registro', 'Para registrarte en Mago Bank necesitas tu nombre, correo y una contraseña segura.'),
('seguridad', 'Mago Bank almacena tus contraseñas de forma segura usando hash. Nunca guardamos contraseñas en texto plano.'),
('canje', 'Para canjear Magys, ve a tu panel y utiliza la opción de canje asegurándote de tener saldo suficiente.');
