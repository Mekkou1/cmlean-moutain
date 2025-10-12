const orderModel = require('../models/orderModel')
const orderItemModel = require('../models/orderItemModel')

const { getIO } = require('../io') // Import io instance
const io = getIO()

exports.create = async (req, res) => {
  try {
    const { userId, items, name, phone, address } = req.body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order items are required' })
    }

    // Calculate total price
    const total_price = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    // Create order with mapped fields
    const orderData = {
      user_id: userId,
      total_price,
      status: 'en attente',
      name,
      phone,
      address
    }

    const orderId = await orderModel.create(orderData)

    for (const item of items) {
      await orderItemModel.add(orderId, item.product_id, item.quantity, item.price)
    }

    // Emit notification events
    io.to(`user_${userId}`).emit('orderCreated', { orderId, message: 'Votre commande a été créée.' })
    io.to('admins').emit('newOrder', { orderId, message: 'Une nouvelle commande a été passée.' })

    res.json({ orderId })
  } catch (error) {
    console.error('Error creating order:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

exports.updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body
    if (!orderId || !status) {
      return res.status(400).json({ error: 'Missing orderId or status' })
    }
    await orderModel.updateStatus(orderId, status)

    // Emit notification events
    const order = await orderModel.getById(orderId)
    if (order) {
      io.to(`user_${order.user_id}`).emit('orderStatusUpdated', { orderId, status, message: 'Le statut de votre commande a été mis à jour.' })
      io.to('admins').emit('orderUpdated', { orderId, status, message: 'Le statut d\'une commande a été mis à jour.' })
    }

    res.json({ message: 'Order status updated' })
  } catch (error) {
    console.error('Error updating order status:', error)
    res.status(500).json({ error: 'Failed to update order status' })
  }
}

exports.getAll = async (req, res) => {
  try {
    console.log('Fetching orders for admin')
    const { page = 1, limit = 10, status, startDate, endDate, name } = req.query
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      status,
      startDate,
      endDate,
      name
    }
    console.log('Options:', options)
    const result = await orderModel.getAll(options)
    console.log('Orders fetched from DB:', result.orders.length)
    // Fetch items for each order with error handling
    const ordersWithItems = await Promise.all(
      result.orders.map(async (order) => {
        try {
          const orderWithItems = await orderModel.getOrderWithItems(order.id)
          console.log(`Order ID ${order.id} items fetched:`, orderWithItems ? orderWithItems.items.length : 0)
          return { ...order, items: orderWithItems ? orderWithItems.items : [] }
        } catch (itemError) {
          console.error(`Error fetching items for order ${order.id}:`, itemError.message)
          return { ...order, items: [] } // Return order without items if fetching fails
        }
      })
    )
    result.orders = ordersWithItems
    console.log('Orders with items:', result.orders.length)
    res.json(result)
  } catch (error) {
    console.error('Error fetching orders:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

exports.getByUser = async (req, res) => {
  const orders = await orderModel.getByUser(req.params.userId)
  res.json(orders)
}

exports.getUserOrders = async (req, res) => {
  try {
    console.log('Fetching user orders for user ID:', req.user.id)
    const orders = await orderModel.getByUser(req.user.id)
    console.log('Raw orders from DB:', orders)
    // Fetch items for each order
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        console.log('Fetching items for order ID:', order.id)
        const orderWithItems = await orderModel.getOrderWithItems(order.id)
        console.log('Order with items:', orderWithItems)
        return { ...order, items: orderWithItems ? orderWithItems.items : [] }
      })
    )
    console.log('Final orders with items:', ordersWithItems)
    res.json(ordersWithItems)
  } catch (error) {
    console.error('Error fetching user orders:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

exports.deleteOrder = async (req, res) => {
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
}
