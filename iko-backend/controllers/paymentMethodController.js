const paymentMethodModel = require('../models/paymentMethodModel')

exports.getAll = async (req, res) => {
  try {
    const methods = await paymentMethodModel.getAll()
    res.json(methods)
  } catch (error) {
    console.error('Error fetching payment methods:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
