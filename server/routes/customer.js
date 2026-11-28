
const express = require('express')
const router = express.Router()
const Customer = require('../models/Customer')
const jwt = require('jsonwebtoken')

// Verify login token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'Access denied. Please login.' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

// Get all customers
router.get('/', verifyToken, async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 })
    res.json(customers)
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch customers' })
  }
})

// Add a new customer
router.post('/', verifyToken, async (req, res) => {
  try {
    const { name, email, phone, address } = req.body

    if (!name || !email) {
      return res.status(400).json({
        message: 'Name and email are required'
      })
    }

    const existingCustomer = await Customer.findOne({ email })

    if (existingCustomer) {
      return res.status(400).json({
        message: 'Customer already exists'
      })
    }

    const customer = await Customer.create({
      name,
      email,
      phone,
      address
    })

    res.status(201).json({
      message: 'Customer added successfully',
      customer
    })
  } catch (error) {
    res.status(500).json({ message: 'Unable to add customer' })
  }
})
// Delete a customer
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id)

    if (!customer) {
      return res.status(404).json({
        message: 'Customer not found'
      })
    }

    res.json({
      message: 'Customer deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete customer'
    })
  }
})
// Update customer details
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { name, email, phone, address } = req.body

    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, address },
      { new: true, runValidators: true }
    )

    if (!customer) {
      return res.status(404).json({
        message: 'Customer not found'
      })
    }

    res.json({
      message: 'Customer updated successfully',
      customer
    })

  } catch (error) {
    res.status(500).json({
      message: 'Unable to update customer'
    })
  }
})
module.exports = router
