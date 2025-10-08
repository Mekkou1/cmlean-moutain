const express = require('express')
const router = express.Router()
const cartController = require('../controllers/cartController')
const { authenticateToken } = require('../middleware/auth')

// Voir le panier
router.get('/:userId', authenticateToken, async (req, res) => {
  if (req.user.id != req.params.userId && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' })
  }
  await cartController.getByUser(req, res)
})

// Ajouter au panier
router.post('/add', authenticateToken, cartController.add)

// Modifier la quantité
router.put('/:id', authenticateToken, cartController.updateQuantity)

// Supprimer du panier
router.delete('/:id', authenticateToken, cartController.remove)

module.exports = router
