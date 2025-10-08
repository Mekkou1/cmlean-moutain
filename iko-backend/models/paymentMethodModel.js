const db = require('./db')

exports.getAll = async () => {
  const [rows] = await db.execute('SELECT * FROM payment_methods WHERE active = 1 ORDER BY name')
  return rows
}

exports.create = async (data) => {
  const { name, code, active } = data
  const [result] = await db.execute(
    'INSERT INTO payment_methods (name, code, active) VALUES (?, ?, ?)',
    [name, code, active || 1]
  )
  return result.insertId
}
