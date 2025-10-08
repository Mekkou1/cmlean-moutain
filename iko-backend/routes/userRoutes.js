const express = require('express')
const router = express.Router()
const userController = require('../controllers/userController')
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

// Rate limiter for login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 login attempts per windowMs
  message: 'Too many login attempts from this IP, please try again later.'
})

// Inscription
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
], handleValidationErrors, userController.register)

// Connexion
router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], handleValidationErrors, loginLimiter, userController.login)

// Profil
router.get('/profile', require('../middleware/auth').authenticateToken, userController.getProfile)
router.put('/profile', require('../middleware/auth').authenticateToken, userController.updateProfile)

module.exports = router
