const express = require('express')
const router = express.Router()
const orderModel = require('../models/orderModel')
const orderItemModel = require('../models/orderItemModel')
const orderController = require('../controllers/orderController')
const { authenticateToken } = require('../middleware/auth')

// Créer une commande
router.post('/', authenticateToken, async (req, res) => {
  try {
    console.log('Order creation request body:', req.body)
    const { items, name, phone, address } = req.body

    if (!items || !Array.isArray(items) || items.length === 0) {
      console.log('Validation failed: No items')
      return res.status(400).json({ error: 'Order items are required' })
    }

    if (!name || !phone || !address) {
      console.log('Validation failed: Missing delivery info - name:', name, 'phone:', phone, 'address:', address)
      return res.status(400).json({ error: 'Name, phone, and address are required' })
    }

    // Calculate total price
    const total_price = items.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0)
    console.log('Calculated total_price:', total_price)

    // Create order with mapped fields
    const orderData = {
      user_id: req.user.id,
      total_price,
      status: 'en attente',
      name,
      phone,
      address
    }
    console.log('Order data to insert:', orderData)

    const orderId = await orderModel.create(orderData)
    console.log('Order created with ID:', orderId)

    for (const item of items) {
      console.log('Adding order item:', item)
      await orderItemModel.add(orderId, item.product_id, item.quantity, item.price)
    }

    console.log('Order creation successful')
    res.json({ orderId })
  } catch (error) {
    console.error('Error creating order:', error.message)
    console.error('Error stack:', error.stack)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Voir les commandes d’un utilisateur
router.get('/:userId', authenticateToken, async (req, res) => {
  if (req.user.id != req.params.userId && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' })
  }
  const orders = await orderModel.getByUser(req.params.userId)
  res.json(orders)
})

// Voir les commandes de l'utilisateur connecté
router.get('/user/orders', authenticateToken, require('../controllers/orderController').getUserOrders)

// Voir toutes les commandes (admin)
router.get('/', authenticateToken, require('../middleware/auth').requireAdmin, orderController.getAll)

// Voir le détail d'une commande (admin)
router.get('/:orderId', authenticateToken, async (req, res) => {
  try {
    const user = req.user
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }
    const order = await orderModel.getOrderWithItems(req.params.orderId)
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    console.error('Error fetching order details:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Modifier le statut d'une commande (admin)
router.put('/:orderId/status', authenticateToken, async (req, res) => {
  try {
    const user = req.user
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }
    const { orderId } = req.params
    const { status } = req.body
    if (!status) {
      return res.status(400).json({ error: 'Status is required' })
    }
    const updated = await orderModel.updateStatus(orderId, status)
    if (updated) {
      res.json({ message: 'Order status updated successfully' })
    } else {
      res.status(404).json({ error: 'Order not found' })
    }
  } catch (error) {
    console.error('Error updating order status:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Modifier une commande (admin)
router.put('/:orderId', authenticateToken, async (req, res) => {
  try {
    const user = req.user
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }
    const { orderId } = req.params
    const { name, phone, address } = req.body
    if (!name || !phone || !address) {
      return res.status(400).json({ error: 'Name, phone, and address are required' })
    }
    const updated = await orderModel.update(orderId, { name, phone, address })
    if (updated) {
      res.json({ message: 'Order updated successfully' })
    } else {
      res.status(404).json({ error: 'Order not found' })
    }
  } catch (error) {
    console.error('Error updating order:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Supprimer une commande (admin)
router.delete('/:orderId', authenticateToken, async (req, res) => {
  try {
    const user = req.user
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }
    const { orderId } = req.params
    const deleted = await orderModel.delete(orderId)
    if (deleted) {
      res.json({ message: 'Order deleted successfully' })
    } else {
      res.status(404).json({ error: 'Order not found' })
    }
  } catch (error) {
    console.error('Error deleting order:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

module.exports = router
