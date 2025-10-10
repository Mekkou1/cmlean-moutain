const productModel = require('../models/productModel')
const supabase = require('../config/supabase')

exports.getAll = async (req, res) => {
  const products = await productModel.getAll()
  const { category } = req.query
  if (category) {
    const filtered = products.filter(p => p.category === category)
    res.json(filtered)
  } else {
    res.json(products)
  }
}

exports.getById = async (req, res) => {
  const product = await productModel.getById(req.params.id)
  res.json(product)
}

exports.create = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }
  try {
    console.log('Received product data:', req.body)
    console.log('Received file:', req.file ? req.file.filename : 'No file')

    const { name, price, stock, category, description } = req.body

    // Validation
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ error: 'Name is required and must be at least 2 characters' })
    }
    if (!price || isNaN(price) || price <= 0) {
      return res.status(400).json({ error: 'Price must be a positive number' })
    }
    if (stock === undefined || isNaN(stock) || stock < 0) {
      return res.status(400).json({ error: 'Stock must be a non-negative number' })
    }
    if (!category) {
      return res.status(400).json({ error: 'Category is required' })
    }

    const productData = { name: name.trim(), price: parseFloat(price), stock: parseInt(stock), description: description ? description.trim() : '' }

    // Handle image upload to Supabase
    if (req.file) {
      const fileName = `${Date.now()}-${req.file.originalname}`
      const { data, error: uploadError } = await supabase.storage
        .from('images') // Bucket name - create this in Supabase dashboard
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false
        })

      if (uploadError) {
        console.error('Supabase upload error:', uploadError)
        return res.status(500).json({ error: 'Failed to upload image' })
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('images')
        .getPublicUrl(fileName)

      productData.image_url = urlData.publicUrl
    } else {
      productData.image_url = null
    }

    // Get category_id from category name
    const categoryModel = require('../models/categoryModel')
    const categories = await categoryModel.getAll()
    console.log('Available categories:', categories)

    const cat = categories.find(c => c.name === category)
    console.log('Selected category:', category, 'Found:', cat)

    if (!cat) {
      return res.status(400).json({ error: 'Category not found' })
    }

    productData.category_id = cat.id

    console.log('Final product data:', productData)

    const id = await productModel.create(productData)
    res.json({ productId: id })
  } catch (error) {
    console.error('Error creating product:', error)
    res.status(500).json({ error: 'Failed to create product' })
  }
}

exports.update = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }
  try {
    console.log('Received product update data:', req.body)
    console.log('Received file:', req.file ? req.file.filename : 'No file')

    const { name, price, stock, category, description } = req.body

    // Validation
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ error: 'Name is required and must be at least 2 characters' })
    }
    if (!price || isNaN(price) || price <= 0) {
      return res.status(400).json({ error: 'Price must be a positive number' })
    }
    if (stock === undefined || isNaN(stock) || stock < 0) {
      return res.status(400).json({ error: 'Stock must be a non-negative number' })
    }
    if (!category) {
      return res.status(400).json({ error: 'Category is required' })
    }

    const productData = { name: name.trim(), price: parseFloat(price), stock: parseInt(stock), description: description ? description.trim() : '' }

    // Handle image upload to Supabase
    if (req.file) {
      const fileName = `${Date.now()}-${req.file.originalname}`
      const { data, error: uploadError } = await supabase.storage
        .from('images') // Bucket name - create this in Supabase dashboard
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false
        })

      if (uploadError) {
        console.error('Supabase upload error:', uploadError)
        return res.status(500).json({ error: 'Failed to upload image' })
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('images')
        .getPublicUrl(fileName)

      productData.image_url = urlData.publicUrl
    } else {
      productData.image_url = null
    }

    // Get category_id from category name
    const categoryModel = require('../models/categoryModel')
    const categories = await categoryModel.getAll()
    console.log('Available categories:', categories)

    const cat = categories.find(c => c.name === category)
    console.log('Selected category:', category, 'Found:', cat)

    if (!cat) {
      return res.status(400).json({ error: 'Category not found' })
    }

    productData.category_id = cat.id

    console.log('Final product update data:', productData)

    await productModel.update(req.params.id, productData)
    res.json({ message: 'Produit mis à jour avec succès' })
  } catch (error) {
    console.error('Error updating product:', error)
    res.status(500).json({ error: 'Failed to update product' })
  }
}

exports.delete = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }
  try {
    const id = req.params.id
    const success = await productModel.delete(id)
    if (success) {
      res.json({ message: 'Produit supprimé avec succès' })
    } else {
      res.status(404).json({ error: 'Produit non trouvé' })
    }
  } catch (error) {
    console.error('Error deleting product:', error)
    res.status(500).json({ error: 'Failed to delete product' })
  }
}
