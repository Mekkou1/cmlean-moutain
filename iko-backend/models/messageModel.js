const db = require('./db')

module.exports = {
  async create(message) {
    const result = await db.query(
      'INSERT INTO messages (name, email, message, status) VALUES ($1, $2, $3, $4) RETURNING id',
      [message.name, message.email, message.message, message.status || 'unread']
    )
    return result.rows[0].id
  },

  async findAll() {
    const result = await db.query('SELECT * FROM messages ORDER BY created_at DESC')
    return result.rows
  },

  async findById(id) {
    const result = await db.query('SELECT * FROM messages WHERE id = $1', [id])
    return result.rows[0]
  },

  async updateStatus(id, status) {
    await db.query('UPDATE messages SET status = $1 WHERE id = $2', [status, id])
  },

  async delete(id) {
    await db.query('DELETE FROM messages WHERE id = $1', [id])
  }
}
