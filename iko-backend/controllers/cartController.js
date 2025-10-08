const cartModel = require('../models/cartModel')

exports.getByUser = async (req, res) => {
  const items = await cartModel.getByUser(req.params.userId)
  res.json(items)
}

exports.add = async (req, res) => {
  const { product_id, quantity } = req.body
  console.log('req.user:', req.user)
  console.log('product_id:', product_id, 'quantity:', quantity)
  const id = await cartModel.add(req.user.id, product_id, quantity)
  res.json({ cartItemId: id })
}

exports.updateQuantity = async (req, res) => {
  const { quantity } = req.body
  const success = await cartModel.updateQuantity(req.params.id, quantity, req.user.id)
  if (!success) {
    return res.status(404).json({ error: 'Cart item not found or access denied' })
  }
  res.json({ success: true })
}

exports.remove = async (req, res) => {
  const success = await cartModel.remove(req.params.id, req.user.id)
  if (!success) {
    return res.status(404).json({ error: 'Cart item not found or access denied' })
  }
  res.json({ success: true })
}
