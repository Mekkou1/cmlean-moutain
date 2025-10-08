const db = require('./db')

module.exports = {
  async getAll(where = {}) {
    let query = `
      SELECT p.*, c.name as category
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `
    const params = []
    if (where.category) {
      query += ' WHERE LOWER(c.name) = LOWER(?)'
      params.push(where.category)
    }
    const [rows] = await db.execute(query, params)
    return rows
  },

  async getById(id) {
    const [rows] = await db.execute(`
      SELECT p.*, c.name as category
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `, [id])
    return rows[0]
  },

  async create(product) {
    const [res] = await db.execute(
      'INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES (?, ?, ?, ?, ?, ?)',
      [product.name, product.description, product.price, product.stock, product.image_url, product.category_id]
    )
    return res.insertId
  },

  async update(id, product) {
    await db.execute(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, image_url = ?, category_id = ? WHERE id = ?',
      [product.name, product.description, product.price, product.stock, product.image_url, product.category_id, id]
    )
  },

  async delete(id) {
    const [res] = await db.execute('DELETE FROM products WHERE id = ?', [id])
    return res.affectedRows > 0
  }
}
