const paymentService = require('../services/paymentService')

exports.initiatePayment = async (req, res) => {
  const { orderId, paymentMethod, amount } = req.body
  const customerInfo = req.user || {} // Assuming user info is in req.user after auth middleware

  try {
    const payment = await paymentService.initiatePayment(orderId, paymentMethod, amount, customerInfo)
    res.json(payment)
  } catch (error) {
    res.status(500).json({ error: error.message || 'Payment initiation failed' })
  }
}

exports.paymentStatus = async (req, res) => {
  const paymentId = req.params.paymentId
  try {
    const status = await paymentService.verifyPayment(paymentId)
    res.json(status)
  } catch (error) {
    res.status(500).json({ error: error.message || 'Payment verification failed' })
  }
}

const crypto = require('crypto')

exports.paymentWebhook = async (req, res) => {
  try {
    // Verify webhook signature for Flutterwave
    const signature = req.headers['verif-hash'] || req.headers['x-flw-signature']
    const secret = process.env.FLW_SECRET_KEY || 'FLWSECK_TEST-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX-X'
    const expectedSignature = crypto.createHmac('sha256', secret).update(JSON.stringify(req.body)).digest('hex')

    if (!signature || signature !== expectedSignature) {
      return res.status(401).send('Invalid signature')
    }

    const result = await paymentService.handleWebhook(req.body)
    if (result.success) {
      res.status(200).send('Webhook processed')
    } else {
      res.status(400).send(result.message || 'Unhandled webhook event')
    }
  } catch (error) {
    res.status(500).send('Webhook processing error')
  }
}
