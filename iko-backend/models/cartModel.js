const db = require('./db')

module.exports = {
  async getByUser(userId) {
    const [rows] = await db.execute(
      'SELECT c.*, p.name, p.price FROM cart_items c JOIN products p ON c.product_id = p.id WHERE c.user_id = ?',
      [userId]
    )
    return rows
  },

  async add(userId, productId, quantity = 1) {
    const [res] = await db.execute(
      'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
      [userId, productId, quantity]
    )
    return res.insertId
  },

  async updateQuantity(id, quantity, userId) {
    const [result] = await db.execute('UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?', [quantity, id, userId])
    return result.affectedRows > 0
  },

  async remove(id, userId) {
    const [result] = await db.execute('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [id, userId])
    return result.affectedRows > 0
  }
}
