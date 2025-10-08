const Flutterwave = require('flutterwave-node-v3')
const paymentModel = require('../models/paymentModel')
const orderModel = require('../models/orderModel')

// Initialize Flutterwave with test keys (replace with your keys)
const flw = new Flutterwave(process.env.FLW_PUBLIC_KEY || 'FLWPUBK_TEST-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX-X', process.env.FLW_SECRET_KEY || 'FLWSECK_TEST-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX-X')

async function initiatePayment(orderId, paymentMethod, amount, customerInfo) {
  try {
    // Generate unique reference
    const reference = `iko-${orderId}-${Date.now()}`

    // Map payment methods to Flutterwave types
    const paymentTypeMap = {
      'orange': 'mobilemoneyci', // Adjusted for Côte d'Ivoire
      'mtn': 'mobilemoneyci',
      'wave': 'mobilemoneyci',
      'visa': 'card'
    }

    const payload = {
      tx_ref: reference,
      amount: amount,
      currency: 'XAF', // Adjust currency as needed
      payment_type: paymentTypeMap[paymentMethod] || 'card',
      redirect_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/checkout/success`,
      customer: {
        email: customerInfo.email || 'customer@example.com',
        phonenumber: customerInfo.phone,
        name: customerInfo.name
      },
      customizations: {
        title: 'IKO Payment',
        description: `Payment for order ${orderId}`
      }
    }

    // For mobile money, add network
    if (['orange', 'mtn', 'wave'].includes(paymentMethod)) {
      payload.payment_options = paymentMethod.toUpperCase()
    }

    const response = await flw.Charge.initiate(payload)

    if (response.status === 'success') {
      // Save payment record
      await paymentModel.create({
        order_id: orderId,
        payment_method: paymentMethod,
        payment_id: reference,
        amount: amount,
        status: 'pending',
        gateway: 'flutterwave',
        transaction_id: response.data.id,
        reference: reference,
        transaction_details: JSON.stringify(response.data)
      })

      return {
        status: 'success',
        paymentId: reference,
        link: response.data.link || response.data.payment_link,
        transactionId: response.data.id
      }
    } else {
      throw new Error(response.message || 'Payment initiation failed')
    }
  } catch (error) {
    console.error('Payment initiation error:', error)
    throw error
  }
}

async function verifyPayment(paymentId) {
  try {
    const payment = await paymentModel.getByPaymentId(paymentId)
    if (!payment) {
      throw new Error('Payment not found')
    }

    // Verify with Flutterwave
    const response = await flw.Transaction.verify({ id: payment.transaction_id })

    if (response.status === 'success') {
      const status = response.data.status === 'successful' ? 'completed' : 'failed'

      // Update payment status
      await paymentModel.updateStatus(paymentId, status)

      // Update order status if payment completed
      if (status === 'completed') {
        await orderModel.updateStatus(payment.order_id, 'paid')
      }

      return {
        status: status,
        transactionId: response.data.id,
        amount: response.data.amount,
        currency: response.data.currency
      }
    } else {
      throw new Error('Verification failed')
    }
  } catch (error) {
    console.error('Payment verification error:', error)
    throw error
  }
}

async function handleWebhook(data) {
  try {
    const { event, data: eventData } = data

    if (event === 'charge.completed') {
      const reference = eventData.tx_ref
      const status = eventData.status === 'successful' ? 'completed' : 'failed'

      // Update payment status
      await paymentModel.updateStatus(reference, status)

      // Get payment to update order
      const payment = await paymentModel.getByPaymentId(reference)
      if (payment && status === 'completed') {
        await orderModel.updateStatus(payment.order_id, 'paid')
      }

      return { success: true }
    }

    return { success: false, message: 'Unhandled event' }
  } catch (error) {
    console.error('Webhook handling error:', error)
    throw error
  }
}

module.exports = {
  initiatePayment,
  verifyPayment,
  handleWebhook
}
