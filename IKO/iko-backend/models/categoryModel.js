const db = require('./db')

module.exports = {
  async getAll() {
    const [rows] = await db.execute('SELECT * FROM categories')
    return rows
  },

  async create(name) {
    const [res] = await db.execute('INSERT INTO categories (name) VALUES (?)', [name])
    return res.insertId
  },

  async update(id, name) {
    const [res] = await db.execute('UPDATE categories SET name = ? WHERE id = ?', [name, id])
    return res.affectedRows > 0
  },

  async delete(id) {
    const [res] = await db.execute('DELETE FROM categories WHERE id = ?', [id])
    return res.affectedRows > 0
  }
}
