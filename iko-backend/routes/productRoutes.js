const express = require('express')
const router = express.Router()
const productController = require('../controllers/productController')
const { authenticateToken } = require('../middleware/auth')
const multer = require('multer')

// Use memory storage from server.js
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'), false)
    }
  }
})

router.get('/', productController.getAll)
router.get('/:id', productController.getById)
router.post('/', authenticateToken, upload.single('image'), productController.create)
router.put('/:id', authenticateToken, upload.single('image'), productController.update)
router.delete('/:id', authenticateToken, productController.delete)

module.exports = router
