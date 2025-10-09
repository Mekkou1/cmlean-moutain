const db = require('./db')
const bcrypt = require('bcrypt')

module.exports = {
  async create(user) {
    const hashedPassword = await bcrypt.hash(user.password, 12)
    const result = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id',
      [user.name, user.email, hashedPassword, user.role || 'user']
    )
    return result.rows[0].id
  },

  async findByEmail(email) {
    const result = await db.query('SELECT id, name, email, password, role FROM users WHERE email = $1', [email])
    return result.rows[0]
  },

  async findById(id) {
    const result = await db.query('SELECT id, name, email, role FROM users WHERE id = $1', [id])
    return result.rows[0]
  },

  async update(id, user) {
    // Check if email is taken by another user
    const existing = await db.query('SELECT id FROM users WHERE email = $1 AND id != $2', [user.email, id])
    if (existing.rows.length > 0) {
      throw new Error('Email already in use')
    }

    let query = 'UPDATE users SET name = $1, email = $2 WHERE id = $3'
    let params = [user.name, user.email, id]

    if (user.password) {
      const hashedPassword = await bcrypt.hash(user.password, 12)
      query = 'UPDATE users SET name = $1, email = $2, password = $3 WHERE id = $4'
      params = [user.name, user.email, hashedPassword, id]
    }

    await db.query(query, params)
  }
}
