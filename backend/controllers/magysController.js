// backend/controllers/magysController.js
// Controlador para gestión de puntos Magys

const { query } = require('../db');

const magysController = {
  /**
   * GET /api/magys
   * Devuelve datos del usuario autenticado y su saldo de Magys.
   */
  async getMagys(req, res) {
    try {
      const userId = req.user.id;

      const users = await query('SELECT id, name, email, created_at FROM users WHERE id = ?', [userId]);
      if (users.length === 0) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }

      const magysRows = await query('SELECT balance FROM magys WHERE user_id = ?', [userId]);
      const balance = magysRows.length > 0 ? magysRows[0].balance : 0;

      return res.json({
        user: users[0],
        magys: {
          balance
        }
      });
    } catch (err) {
      console.error('Error en getMagys:', err);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  },

  /**
   * POST /api/magys
   * Body: { action: 'earn'|'redeem', amount: number }
   * Permite sumar o canjear Magys del usuario autenticado.
   */
  async updateMagys(req, res) {
    try {
      const userId = req.user.id;
      const { action, amount } = req.body;

      if (!action || !['earn', 'redeem'].includes(action)) {
        return res.status(400).json({ error: 'Acción inválida. Use "earn" o "redeem"' });
      }

      const parsedAmount = parseInt(amount, 10);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        return res.status(400).json({ error: 'El monto debe ser un número entero positivo' });
      }

      // Obtener saldo actual
      const magysRows = await query('SELECT id, balance FROM magys WHERE user_id = ?', [userId]);
      if (magysRows.length === 0) {
        return res.status(404).json({ error: 'Registro de Magys no encontrado' });
      }

      const magysRow = magysRows[0];
      let newBalance = magysRow.balance;

      if (action === 'earn') {
        newBalance += parsedAmount;
      } else if (action === 'redeem') {
        if (parsedAmount > magysRow.balance) {
          return res.status(400).json({ error: 'Saldo de Magys insuficiente para el canje' });
        }
        newBalance -= parsedAmount;
      }

      await query('UPDATE magys SET balance = ? WHERE id = ?', [newBalance, magysRow.id]);

      return res.json({
        message: action === 'earn' ? 'Magys sumados correctamente' : 'Magys canjeados correctamente',
        balance: newBalance
      });
    } catch (err) {
      console.error('Error en updateMagys:', err);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
};

module.exports = magysController;
