const express = require('express')
const router = express.Router()
const paymentController = require('../controllers/paymentController')
const { authenticateToken } = require('../middleware/auth')

router.post('/initiate', authenticateToken, paymentController.initiatePayment)
router.get('/status/:paymentId', authenticateToken, paymentController.paymentStatus)
router.post('/webhook', paymentController.paymentWebhook)

module.exports = router
