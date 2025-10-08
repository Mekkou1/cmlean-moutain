const db = require('./db')
const bcrypt = require('bcrypt')

module.exports = {
  async create(user) {
    const hashedPassword = await bcrypt.hash(user.password, 12)
    const [res] = await db.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [user.name, user.email, hashedPassword, user.role || 'user']
    )
    return res.insertId
  },

  async findByEmail(email) {
    const [rows] = await db.execute('SELECT id, name, email, password, role FROM users WHERE email = ?', [email])
    return rows[0]
  },

  async findById(id) {
    const [rows] = await db.execute('SELECT id, name, email, role FROM users WHERE id = ?', [id])
    return rows[0]
  },

  async update(id, user) {
    // Check if email is taken by another user
    const [existing] = await db.execute('SELECT id FROM users WHERE email = ? AND id != ?', [user.email, id])
    if (existing.length > 0) {
      throw new Error('Email already in use')
    }

    let query = 'UPDATE users SET name = ?, email = ? WHERE id = ?'
    let params = [user.name, user.email, id]

    if (user.password) {
      const hashedPassword = await bcrypt.hash(user.password, 12)
      query = 'UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?'
      params = [user.name, user.email, hashedPassword, id]
    }

    await db.execute(query, params)
  }
}
