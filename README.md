#integrantes:
Roberto Arce
Lucas Alfonzo
Cesar Irala

# Mago Bank – Sistema Web

Mago Bank es un banco digital ficticio desarrollado como trabajo práctico integrador.  
El proyecto implementa un sistema web **full-stack** con:

- Registro y autenticación de usuarios.
- Gestión de puntos de fidelidad **Magys** (ganar y canjear).
- Asistente virtual **Magdy**, basado en palabras clave, para responder preguntas frecuentes.
- Arquitectura separada en **frontend**, **backend** y **base de datos**.

---

## Stack tecnológico

- **Backend**
  - Node.js + Express
  - MySQL (`mysql2/promise`)
  - JWT (`jsonwebtoken`) para autenticación stateless
  - `bcrypt` para hash de contraseñas
  - `dotenv` para variables de entorno

- **Base de datos**
  - MySQL
  - Tablas: `users`, `magys`, `faq`

- **Frontend**
  - HTML5
  - CSS3
  - JavaScript vanilla (fetch API, localStorage)

---

## Estructura del proyecto

```text
magobank/
  backend/
    app.js
    db.js
    routes/
      authRoutes.js
      magysRoutes.js
      chatRoutes.js
    controllers/
      authController.js
      magysController.js
      chatController.js
    middleware/
      authMiddleware.js
    package.json
    .env (no se versiona)
  frontend/
    index.html      # Registro
    login.html      # Login
    panel.html      # Panel de usuario + Magys
    chat.html       # Chat con Magdy
  database/
    schema.sql      # Script de creación de BD y tablas
