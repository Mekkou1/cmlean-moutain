const db = require('./db')

module.exports = {
  async add(orderId, productId, quantity, price) {
    await db.execute(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
      [orderId, productId, quantity, price]
    )
  },

  async getByOrder(orderId) {
    const [rows] = await db.execute(
      'SELECT oi.*, p.name FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?',
      [orderId]
    )
    return rows
  }
}
