// backend/controllers/authController.js
// Controlador para registro e inicio de sesión

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { query } = require('../db');
require('dotenv').config();

/**
 * Valida formato básico de email.
 */
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Valida que la contraseña sea "segura" (mínimo 8 caracteres).
 */
function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 8;
}

const authController = {
  /**
   * POST /api/register
   * Registra un nuevo usuario con name, email, password.
   */
  async register(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Nombre, correo y contraseña son obligatorios' });
      }

      if (!isValidEmail(email)) {
        return res.status(400).json({ error: 'Formato de correo inválido' });
      }

      if (!isValidPassword(password)) {
        return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres' });
      }

      // Verificar email duplicado
      const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
      if (existing.length > 0) {
        return res.status(409).json({ error: 'El correo ya está registrado' });
      }

      // Hashear contraseña
      const saltRounds = 10;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Insertar usuario
      const result = await query(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
        [name, email, passwordHash]
      );

      const userId = result.insertId;

      // Crear registro de magys con saldo 0
      await query('INSERT INTO magys (user_id, balance) VALUES (?, 0)', [userId]);

      return res.status(201).json({ message: 'Usuario registrado con éxito' });
    } catch (err) {
      console.error('Error en register:', err);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  },

  /**
   * POST /api/login
   * Autentica al usuario y devuelve un token JWT.
   */
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
      }

      const users = await query('SELECT * FROM users WHERE email = ?', [email]);
      if (users.length === 0) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      const user = users[0];
      const match = await bcrypt.compare(password, user.password_hash);
      if (!match) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      // Crear token JWT
      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name },
        process.env.JWT_SECRET || 'default_secret',
        { expiresIn: '1h' }
      );

      return res.json({
        message: 'Login exitoso',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    } catch (err) {
      console.error('Error en login:', err);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
};

module.exports = authController;
