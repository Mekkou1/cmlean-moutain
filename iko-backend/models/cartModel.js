const db = require('./db')

module.exports = {
  async getByUser(userId) {
    const result = await db.query(
      'SELECT c.*, p.name, p.price FROM cart_items c JOIN products p ON c.product_id = p.id WHERE c.user_id = $1',
      [userId]
    )
    return result.rows
  },

  async add(userId, productId, quantity = 1) {
    const result = await db.query(
      'INSERT INTO cart_items (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING id',
      [userId, productId, quantity]
    )
    return result.rows[0].id
  },

  async updateQuantity(id, quantity, userId) {
    const result = await db.query('UPDATE cart_items SET quantity = $1 WHERE id = $2 AND user_id = $3', [quantity, id, userId])
    return result.rowCount > 0
  },

  async remove(id, userId) {
    const result = await db.query('DELETE FROM cart_items WHERE id = $1 AND user_id = $2', [id, userId])
    return result.rowCount > 0
  }
}
