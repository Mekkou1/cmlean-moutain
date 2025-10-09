const express = require('express')
const cors = require('cors')
const multer = require('multer')
const rateLimit = require('express-rate-limit')
const helmet = require('helmet')
const http = require('http')
const { Server } = require('socket.io')
require('dotenv').config()

const app = express()
const corsOptions = {
  origin: process.env.CORS_ORIGIN,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['Authorization'],
  preflightContinue: false,
  optionsSuccessStatus: 204
}

app.use(cors(corsOptions))
app.use(helmet())
app.use(express.json())

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})
app.use(limiter)

// Configuration multer pour l'upload d'images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname)
  }
})
const upload = multer({ storage: storage })

// Servir les fichiers statiques depuis le dossier uploads
const corsOptionsForUploads = {
  origin: process.env.CORS_ORIGIN,
  credentials: true,
  methods: ['GET', 'HEAD'],
  allowedHeaders: ['Content-Type']
}
app.use('/uploads', cors(corsOptionsForUploads), express.static('uploads'))

const server = http.createServer(app)
const { init } = require('./io')
const io = init(server)
module.exports.io = io

app.use('/api/users', require('./routes/userRoutes'))
app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/categories', require('./routes/categoryRoutes'))
app.use('/api/cart', require('./routes/cartRoutes'))
app.use('/api/orders', require('./routes/orderRoutes'))
app.use('/api/payments', require('./routes/paymentRoutes'))
app.use('/api/payment-methods', require('./routes/paymentMethodRoutes'))

const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

  