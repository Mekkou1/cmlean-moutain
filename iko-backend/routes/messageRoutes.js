const express = require('express')
const router = express.Router()
const messageController = require('../controllers/messageController')
const { body, validationResult } = require('express-validator')
const rateLimit = require('express-rate-limit')

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }
  next()
}

// Rate limiter for message sending (5 messages per hour per IP)
const messageLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // limit each IP to 5 messages per windowMs
  message: 'Trop de messages envoyés depuis cette adresse IP. Veuillez réessayer plus tard.'
})

// Route publique pour envoyer un message (pas besoin d'authentification)
router.post('/messages', [
  body('name').notEmpty().withMessage('Le nom est requis').isLength({ min: 2, max: 100 }).withMessage('Le nom doit contenir entre 2 et 100 caractères'),
  body('email').isEmail().withMessage('Adresse email valide requise'),
  body('message').notEmpty().withMessage('Le message est requis').isLength({ min: 10, max: 1000 }).withMessage('Le message doit contenir entre 10 et 1000 caractères')
], handleValidationErrors, messageLimiter, messageController.sendMessage)

// Routes protégées pour l'administration (nécessitent authentification admin)
router.get('/messages', require('../middleware/auth').authenticateToken, require('../middleware/auth').requireAdmin, messageController.getMessages)
router.put('/messages/:id/status', require('../middleware/auth').authenticateToken, require('../middleware/auth').requireAdmin, messageController.updateMessageStatus)
router.delete('/messages/:id', require('../middleware/auth').authenticateToken, require('../middleware/auth').requireAdmin, messageController.deleteMessage)

module.exports = router
