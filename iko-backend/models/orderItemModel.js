const db = require('./db')

module.exports = {
  async add(orderId, productId, quantity, price) {
    await db.query(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
      [orderId, productId, quantity, price]
    )
  },

  async getByOrder(orderId) {
    const result = await db.query(
      'SELECT oi.*, p.name FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = $1',
      [orderId]
    )
    return result.rows
  }
}
