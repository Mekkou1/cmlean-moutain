 const userModel = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' })
    }
    const passwordRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}/
    if (!passwordRegex.test(password)) {
      return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 6 caractères, une majuscule, une minuscule et un chiffre.' })
    }
    const existingUser = await userModel.findByEmail(email)
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' })
    }
    const id = await userModel.create({ name, email, password, role: 'user' })
    res.status(201).json({ userId: id, message: 'User registered successfully' })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: 'Registration failed' })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }
    const user = await userModel.findByEmail(email)
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    )
    const { password: _, ...userWithoutPassword } = user
    res.json({ token, user: userWithoutPassword })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Login failed' })
  }
}

exports.getProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({ error: 'Failed to get profile' })
  }
}

exports.updateProfile = async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' })
    }
    await userModel.update(req.user.id, { name, email, password })
    res.json({ message: 'Profile updated successfully' })
  } catch (error) {
    if (error.message === 'Email already in use') {
      return res.status(409).json({ error: error.message })
    }
    console.error('Update profile error:', error)
    res.status(500).json({ error: 'Update failed' })
  }
}
