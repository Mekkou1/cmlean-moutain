const db = require('./db')

module.exports = {
  async create(order) {
    const [res] = await db.execute(
      'INSERT INTO orders (user_id, total_price, status, name, phone, address) VALUES (?, ?, ?, ?, ?, ?)',
      [order.user_id, order.total_price, order.status || 'en attente', order.name, order.phone, order.address]
    )
    return res.insertId
  },

  async getByUser(userId) {
    const [rows] = await db.execute('SELECT * FROM orders WHERE user_id = ?', [userId])
    return rows
  },

  async getAll(options = {}) {
    const { page = 1, limit = 10, status, startDate, endDate, name } = options
    let whereClause = ''
    const params = []
    const countParams = []

    if (status) {
      whereClause += ' AND status = ?'
      params.push(status)
      countParams.push(status)
    }

    if (startDate) {
      whereClause += ' AND created_at >= ?'
      const startDateTime = startDate + ' 00:00:00'
      params.push(startDateTime)
      countParams.push(startDateTime)
    }

    if (endDate) {
      whereClause += ' AND created_at <= ?'
      const endDateTime = endDate + ' 23:59:59'
      params.push(endDateTime)
      countParams.push(endDateTime)
    }

    if (name) {
      whereClause += ' AND name LIKE ?'
      const likeValue = `%${name}%`
      params.push(likeValue)
      countParams.push(likeValue)
    }

    const countQuery = `SELECT COUNT(*) as total FROM orders WHERE 1=1 ${whereClause}`
    const [countRows] = await db.execute(countQuery, countParams)
    const total = countRows[0].total

    // Build query for orders
    let query = `SELECT * FROM orders WHERE 1=1 ${whereClause} ORDER BY created_at DESC`

    // Add pagination
    const offset = (page - 1) * limit
    query += ' LIMIT ? OFFSET ?'
    params.push(limit, offset)

    const [rows] = await db.execute(query, params)

    return { orders: rows, total, page, limit }
  },

  async updateStatus(orderId, status) {
    // Validate status against allowed ENUM values
    const allowedStatuses = ['en attente', 'confirmée', 'expédiée', 'livrée', 'annulée']
    if (!allowedStatuses.includes(status)) {
      throw new Error(`Invalid order status: ${status}`)
    }
    const [result] = await db.execute(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    )
    return result.affectedRows > 0
  },

  async update(orderId, order) {
    const [result] = await db.execute(
      'UPDATE orders SET name = ?, phone = ?, address = ? WHERE id = ?',
      [order.name, order.phone, order.address, orderId]
    )
    return result.affectedRows > 0
  },

  async getOrderWithItems(orderId) {
    console.log('Fetching order with items for orderId:', orderId)
    const [orderRows] = await db.execute('SELECT * FROM orders WHERE id = ?', [orderId])
    if (orderRows.length === 0) {
      console.log('No order found for orderId:', orderId)
      return null
    }

    const [itemRows] = await db.execute(
      'SELECT oi.*, p.name, p.price as unit_price FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?',
      [orderId]
    )
    console.log(`Fetched ${itemRows.length} items for orderId:`, orderId)

    return {
      ...orderRows[0],
      items: itemRows
    }
  },

  async delete(orderId) {
    // First delete order items
    await db.execute('DELETE FROM order_items WHERE order_id = ?', [orderId])
    // Then delete the order
    const [result] = await db.execute('DELETE FROM orders WHERE id = ?', [orderId])
    return result.affectedRows > 0
  }
}
