
const express = require('express')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const Order = require('../models/Order')
const Customer = require('../models/Customer')

const router = express.Router()
console.log('Order routes loaded successfully')

// Verify user authentication
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' })
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

// Get all orders
router.get('/', verifyToken, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email')
      .sort({ createdAt: -1 })

    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch orders' })
  }
})

// Get orders for a particular customer
router.get('/customer/:customerId', verifyToken, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.customerId)) {
      return res.status(400).json({ message: 'Invalid customer ID' })
    }

    const orders = await Order.find({
      customer: req.params.customerId
    }).populate('customer', 'name email')

    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch customer orders' })
  }
})

// Create a new order
router.post('/', verifyToken, async (req, res) => {
  try {
    const { customerId, items, status } = req.body

    if (!mongoose.isValidObjectId(customerId)) {
      return res.status(400).json({ message: 'Valid customer ID is required' })
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'At least one item is required' })
    }

    const customer = await Customer.findById(customerId)

    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' })
    }

    for (const item of items) {
      if (
        !item.name?.trim() ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1 ||
        !Number.isFinite(Number(item.price)) ||
        Number(item.price) < 0
      ) {
        return res.status(400).json({ message: 'Invalid order item details' })
      }
    }

    if (status && !['Pending', 'Delivered', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' })
    }

    const totalAmount = items.reduce(
      (total, item) => total + Number(item.quantity) * Number(item.price),
      0
    )

    const order = await Order.create({
      orderNumber: `FD-${Date.now()}`,
      customer: customerId,
      items,
      totalAmount,
      status: status || 'Pending'
    })

    const savedOrder = await order.populate('customer', 'name email')

    res.status(201).json({
      message: 'Order created successfully',
      order: savedOrder
    })
  } catch (error) {
    res.status(500).json({ message: 'Unable to create order' })
  }
})

// Update order status
router.patch('/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body

    if (!['Pending', 'Delivered', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' })
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: 'after', runValidators: true }
    ).populate('customer', 'name email')

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    res.json({
      message: 'Order status updated successfully',
      order
    })
  } catch (error) {
    res.status(500).json({ message: 'Unable to update order' })
  }
})

// Delete an order
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found' })
    }

    res.json({ message: 'Order deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Unable to delete order' })
  }
})

module.exports = router
