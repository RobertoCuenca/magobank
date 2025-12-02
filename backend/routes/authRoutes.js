// backend/routes/authRoutes.js

const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

// Registro de usuarios
router.post('/register', authController.register);

// Login de usuarios
router.post('/login', authController.login);

module.exports = router;
