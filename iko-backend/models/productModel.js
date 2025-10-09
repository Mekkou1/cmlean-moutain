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
      query += ' WHERE LOWER(c.name) = LOWER($1)'
      params.push(where.category)
    }
    const result = await db.query(query, params)
    return result.rows
  },

  async getById(id) {
    const result = await db.query(`
      SELECT p.*, c.name as category
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = $1
    `, [id])
    return result.rows[0]
  },

  async create(product) {
    const result = await db.query(
      'INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [product.name, product.description, product.price, product.stock, product.image_url, product.category_id]
    )
    return result.rows[0].id
  },

  async update(id, product) {
    await db.query(
      'UPDATE products SET name = $1, description = $2, price = $3, stock = $4, image_url = $5, category_id = $6 WHERE id = $7',
      [product.name, product.description, product.price, product.stock, product.image_url, product.category_id, id]
    )
  },

  async delete(id) {
    const result = await db.query('DELETE FROM products WHERE id = $1', [id])
    return result.rowCount > 0
  }
}
