// backend/routes/magysRoutes.js

const express = require('express');
const magysController = require('../controllers/magysController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Todas las rutas de Magys requieren autenticación
router.get('/magys', authMiddleware, magysController.getMagys);
router.post('/magys', authMiddleware, magysController.updateMagys);

module.exports = router;
