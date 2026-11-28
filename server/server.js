
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Import routes
const authRoutes = require('./routes/auth')
const customerRoutes = require('./routes/customer')
const orderRoutes = require('./routes/order')

// Register routes
app.use('/api/auth', authRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/orders', orderRoutes)

// Test routes
app.get('/', (req, res) => {
  res.send('FoodDash Backend is running!')
})

app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!' })
})

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch((error) => console.log('MongoDB Error:', error.message))

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log('Auth routes registered')
  console.log('Customer routes registered')
  console.log('Order routes registered')
})
