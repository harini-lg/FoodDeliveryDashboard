
const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { name, password } = req.body
    const email = req.body.email?.trim().toLowerCase()

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: 'Please enter a valid email address'
      })
    }

    // Validate password
    if (
      password.length < 8 ||
      !/[A-Za-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters and contain a letter and a number'
      })
    }

    // Check existing user
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered'
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    })

    res.status(201).json({
      message: 'Signup successful',
      userId: user._id
    })

  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({
      message: 'Signup failed'
    })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { password } = req.body
    const email = req.body.email?.trim().toLowerCase()

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      })
    }

    // Find user
    const user = await User.findOne({ email })

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.json({
      message: 'Login successful',
      token
    })

  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      message: 'Login failed'
    })
  }
})

module.exports = router
