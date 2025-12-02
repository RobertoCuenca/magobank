// backend/middleware/authMiddleware.js
// Middleware para validar el JWT en las rutas protegidas

const jwt = require('jsonwebtoken');
require('dotenv').config();

/**
 * Middleware de autenticación.
 * Espera un header Authorization: Bearer <token>
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2) {
    return res.status(401).json({ error: 'Formato de token inválido' });
  }

  const [scheme, token] = parts;
  if (scheme !== 'Bearer') {
    return res.status(401).json({ error: 'Formato de token inválido' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
    // Guardamos la info del usuario en req.user para usar en los controladores
    req.user = { id: decoded.id, email: decoded.email, name: decoded.name };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

module.exports = authMiddleware;
