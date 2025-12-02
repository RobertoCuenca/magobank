// backend/app.js
// Punto de entrada del backend de Mago Bank

const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Rutas
const authRoutes = require('./routes/authRoutes');
const magysRoutes = require('./routes/magysRoutes');
const chatRoutes = require('./routes/chatRoutes');

const app = express();

// Middlewares globales
app.use(cors());             // Permite peticiones desde el frontend
app.use(express.json());     // Parseo de JSON en body

// Prefijo /api
app.use('/api', authRoutes);
app.use('/api', magysRoutes);
app.use('/api', chatRoutes);

// Manejo básico de ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo básico de errores genéricos (middleware final)
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Levantar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mago Bank API corriendo en http://localhost:${PORT}`);
});
