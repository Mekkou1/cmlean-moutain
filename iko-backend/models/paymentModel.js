const db = require('./db')

module.exports = {
  async create(payment) {
    const [res] = await db.execute(
      `INSERT INTO payments (order_id, payment_method, payment_id, amount, status, gateway, transaction_id, reference, transaction_details)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [payment.order_id, payment.payment_method, payment.payment_id, payment.amount, payment.status, payment.gateway || 'flutterwave', payment.transaction_id, payment.reference, payment.transaction_details]
    )
    return res.insertId
  },

  async updateStatus(paymentId, status) {
    await db.execute(
      `UPDATE payments SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE payment_id = ?`,
      [status, paymentId]
    )
  },

  async getByPaymentId(paymentId) {
    const [rows] = await db.execute(
      `SELECT * FROM payments WHERE payment_id = ?`,
      [paymentId]
    )
    return rows[0]
  },

  async getByOrderId(orderId) {
    const [rows] = await db.execute(
      `SELECT * FROM payments WHERE order_id = ?`,
      [orderId]
    )
    return rows
  }
}
