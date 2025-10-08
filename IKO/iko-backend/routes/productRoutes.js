const express = require('express')
const router = express.Router()
const productController = require('../controllers/productController')
const { authenticateToken } = require('../middleware/auth')
const multer = require('multer')

// Configuration multer pour l'upload d'images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname)
  }
})
const upload = multer({
  storage: storage,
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
