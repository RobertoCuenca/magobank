// backend/routes/chatRoutes.js

const express = require('express');
const chatController = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Chat con Magdy (restringido a usuarios logueados)
router.post('/chat', authMiddleware, chatController.chat);

module.exports = router;
