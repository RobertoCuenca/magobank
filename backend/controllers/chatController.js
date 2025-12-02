// backend/controllers/chatController.js
// Controlador del asistente virtual Magdy (IA básica por palabras clave)

const { query } = require('../db');

const chatController = {
  /**
   * POST /api/chat
   * Body: { message: string }
   * Devuelve una respuesta basada en coincidencias de palabras clave en la tabla faq.
   */
  async chat(req, res) {
    try {
      const { message } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'El mensaje es obligatorio' });
      }

      const lowerMsg = message.toLowerCase();

      // Traemos todas las FAQs (para algo pequeño está bien)
      const faqs = await query('SELECT keyword, response FROM faq', []);
      let matchedResponse = null;

      for (const faq of faqs) {
        const keyword = faq.keyword.toLowerCase();
        if (lowerMsg.includes(keyword)) {
          matchedResponse = faq.response;
          break;
        }
      }

      // Respuesta por defecto si no se encontró ninguna palabra clave
      if (!matchedResponse) {
        matchedResponse =
          'Hola, soy Magdy 🤖. No entendí muy bien tu pregunta, pero puedo ayudarte con temas como "magys", "saldo", "registro", "seguridad" o "canje".';
      }

      return res.json({
        from: 'Magdy',
        message: matchedResponse
      });
    } catch (err) {
      console.error('Error en chat:', err);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
};

module.exports = chatController;
