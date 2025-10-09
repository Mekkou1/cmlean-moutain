const db = require('./db')

module.exports = {
  async getAll() {
    const result = await db.query('SELECT * FROM categories')
    return result.rows
  },

  async create(name) {
    const result = await db.query('INSERT INTO categories (name) VALUES ($1) RETURNING id', [name])
    return result.rows[0].id
  },

  async update(id, name) {
    const result = await db.query('UPDATE categories SET name = $1 WHERE id = $2', [name, id])
    return result.rowCount > 0
  },

  async delete(id) {
    const result = await db.query('DELETE FROM categories WHERE id = $1', [id])
    return result.rowCount > 0
  }
}
