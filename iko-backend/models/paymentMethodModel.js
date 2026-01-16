const db = require('./db')

exports.getAll = async () => {
  const result = await db.query('SELECT * FROM payment_methods ORDER BY name')
  return result.rows
}

exports.create = async (data) => {
  const { name, description } = data
  const result = await db.query(
    'INSERT INTO payment_methods (name, description) VALUES ($1, $2) RETURNING id',
    [name, description]
  )
  return result.rows[0].id
}
