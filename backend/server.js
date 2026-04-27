// backend/server.js
// Main entry point — sets up Express with security middleware and routes

require('dotenv').config() // Load .env file first!

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { apiLimiter, contactLimiter } = require('./middleware/rateLimiter')
const contactRoutes = require('./routes/contact')

const app = express()
const PORT = process.env.PORT || 5000

// ── Security Middleware ──

// Helmet: sets secure HTTP headers
app.use(helmet())

// CORS: only allow requests from your frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
  credentials: true,
}))

// Parse JSON bodies (max 10kb to prevent large payload attacks)
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true, limit: '10kb' }))

// Apply general rate limiting to all API routes
app.use('/api', apiLimiter)

// ── Routes ──

// Health check (useful for deployment monitoring)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Honorine Portfolio API is running',
    timestamp: new Date().toISOString(),
  })
})

// Contact form routes — extra strict rate limiting applied here
app.use('/api/contact', contactLimiter, contactRoutes)

// ── 404 Handler ──
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  })
})

// ── Global Error Handler ──
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err)
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production'
      ? 'An internal server error occurred'
      : err.message,
  })
})

// ── Start Server ──
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║  🚀 Portfolio Backend Server Running   ║
  ║  Port:     ${PORT}                       ║
  ║  Mode:     ${process.env.NODE_ENV || 'development'}              ║
  ║  Health:   http://localhost:${PORT}/api/health ║
  ╚════════════════════════════════════════╝
  `)
})

module.exports = app
