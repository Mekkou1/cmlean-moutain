const categoryModel = require('../models/categoryModel')

exports.getAll = async (req, res) => {
  const categories = await categoryModel.getAll()
  res.json(categories)
}

exports.create = async (req, res) => {
  const id = await categoryModel.create(req.body.name)
  res.json({ categoryId: id })
}

exports.update = async (req, res) => {
  const id = req.params.id
  const { name } = req.body
  const success = await categoryModel.update(id, name)
  if (success) {
    res.json({ message: 'Category updated successfully' })
  } else {
    res.status(404).json({ message: 'Category not found' })
  }
}

exports.delete = async (req, res) => {
  const id = req.params.id
  const success = await categoryModel.delete(id)
  if (success) {
    res.json({ message: 'Category deleted successfully' })
  } else {
    res.status(404).json({ message: 'Category not found' })
  }
}
