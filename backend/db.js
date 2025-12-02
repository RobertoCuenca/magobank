// backend/db.js
// Configuración de conexión a MySQL usando mysql2/promise

const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'magobank',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

/**
 * Ejecuta una consulta SQL usando el pool.
 * @param {string} sql - Consulta SQL.
 * @param {Array} params - Parámetros de la consulta.
 * @returns {Promise<any>} Resultado de la consulta.
 */
async function query(sql, params) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

module.exports = {
  pool,
  query
};
