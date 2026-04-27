// backend/middleware/rateLimiter.js
// Prevents too many requests (brute force, spam)

const rateLimit = require('express-rate-limit')

// General API limiter: 100 requests per 15 minutes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again after 15 minutes.',
  },
})

// Strict limiter for contact form: 5 submissions per hour
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages sent. Please try again after 1 hour.',
  },
  // Optional: skip in development
  skip: () => process.env.NODE_ENV === 'development',
})

module.exports = { apiLimiter, contactLimiter }
