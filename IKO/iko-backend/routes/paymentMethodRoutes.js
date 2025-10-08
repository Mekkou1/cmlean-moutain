const express = require('express')
const router = express.Router()
const paymentMethodController = require('../controllers/paymentMethodController')

router.get('/', paymentMethodController.getAll)

module.exports = router
