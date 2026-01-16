const db = require('./db')

module.exports = {
  async create(order) {
    const result = await db.query(
      'INSERT INTO orders (user_id, total_price, status, name, phone, address) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [order.user_id, order.total_price, order.status || 'en attente', order.name, order.phone, order.address]
    )
    return result.rows[0].id
  },

  async getByUser(userId) {
    const result = await db.query('SELECT * FROM orders WHERE user_id = $1', [userId])
    return result.rows
  },

  async getAll(options = {}) {
    const { page = 1, limit = 10, status, startDate, endDate, name } = options
    let whereClause = ''
    const params = []
    const countParams = []

    if (status) {
      whereClause += ' AND status = $' + (params.length + 1)
      params.push(status)
      countParams.push(status)
    }

    if (startDate) {
      whereClause += ' AND created_at >= $' + (params.length + 1)
      const startDateTime = startDate + ' 00:00:00'
      params.push(startDateTime)
      countParams.push(startDateTime)
    }

    if (endDate) {
      whereClause += ' AND created_at <= $' + (params.length + 1)
      const endDateTime = endDate + ' 23:59:59'
      params.push(endDateTime)
      countParams.push(endDateTime)
    }

    if (name) {
      whereClause += ' AND name LIKE $' + (params.length + 1)
      const likeValue = `%${name}%`
      params.push(likeValue)
      countParams.push(likeValue)
    }

    const countQuery = `SELECT COUNT(*) as total FROM orders WHERE 1=1 ${whereClause}`
    const countResult = await db.query(countQuery, countParams)
    const total = parseInt(countResult.rows[0].total)

    // Build query for orders
    let query = `SELECT * FROM orders WHERE 1=1 ${whereClause} ORDER BY created_at DESC`

    // Add pagination
    const offset = (page - 1) * limit
    query += ' LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2)
    params.push(limit, offset)

    const result = await db.query(query, params)

    return { orders: result.rows, total, page, limit }
  },

  async updateStatus(orderId, status) {
    // Validate status against allowed ENUM values
    const allowedStatuses = ['en attente', 'confirmée', 'expédiée', 'livrée', 'annulée']
    if (!allowedStatuses.includes(status)) {
      throw new Error(`Invalid order status: ${status}`)
    }
    const result = await db.query(
      'UPDATE orders SET status = $1 WHERE id = $2',
      [status, orderId]
    )
    return result.rowCount > 0
  },

  async update(orderId, order) {
    const result = await db.query(
      'UPDATE orders SET name = $1, phone = $2, address = $3 WHERE id = $4',
      [order.name, order.phone, order.address, orderId]
    )
    return result.rowCount > 0
  },

  async getOrderWithItems(orderId) {
    console.log('Fetching order with items for orderId:', orderId)
    try {
      const orderResult = await db.query('SELECT * FROM orders WHERE id = $1', [orderId])
      if (orderResult.rows.length === 0) {
        console.log('No order found for orderId:', orderId)
        return null
      }

      const itemResult = await db.query(
        'SELECT oi.*, p.name, p.price as unit_price FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = $1',
        [orderId]
      )
      console.log(`Fetched ${itemResult.rows.length} items for orderId:`, orderId)

      return {
        ...orderResult.rows[0],
        items: itemResult.rows
      }
    } catch (error) {
      console.error('Error in getOrderWithItems:', error)
      throw error
    }
  },

  async delete(orderId) {
    // First delete order items
    await db.query('DELETE FROM order_items WHERE order_id = $1', [orderId])
    // Then delete the order
    const result = await db.query('DELETE FROM orders WHERE id = $1', [orderId])
    return result.rowCount > 0
  }
}
