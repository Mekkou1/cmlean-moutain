const express = require('express')
const router = express.Router()
const pushController = require('../controllers/pushController')

// Endpoint to save subscription object
router.post('/subscribe', pushController.subscribe)

// Endpoint to send a push notification
router.post('/sendNotification', pushController.sendNotification)

module.exports = router
