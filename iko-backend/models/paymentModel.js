const db = require('./db')

module.exports = {
  async create(payment) {
    const result = await db.query(
      `INSERT INTO payments (order_id, payment_method, payment_id, amount, status, gateway, transaction_id, reference, transaction_details)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
      [payment.order_id, payment.payment_method, payment.payment_id, payment.amount, payment.status, payment.gateway || 'flutterwave', payment.transaction_id, payment.reference, payment.transaction_details]
    )
    return result.rows[0].id
  },

  async updateStatus(paymentId, status) {
    await db.query(
      `UPDATE payments SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE payment_id = $2`,
      [status, paymentId]
    )
  },

  async getByPaymentId(paymentId) {
    const result = await db.query(
      `SELECT * FROM payments WHERE payment_id = $1`,
      [paymentId]
    )
    return result.rows[0]
  },

  async getByOrderId(orderId) {
    const result = await db.query(
      `SELECT * FROM payments WHERE order_id = $1`,
      [orderId]
    )
    return result.rows
  }
}
