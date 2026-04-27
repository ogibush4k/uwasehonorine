// backend/routes/contact.js
// Handles: validation and saving contact messages to DB

const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator')
const xss = require('xss')
const db = require('../config/database')

// ── Validation Rules ──
const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be 2–100 characters')
    .matches(/^[a-zA-ZÀ-ÿ\s'-]+$/).withMessage('Name contains invalid characters'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),

  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
    .isLength({ min: 3, max: 200 }).withMessage('Subject must be 3–200 characters'),

  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 5000 }).withMessage('Message must be 10–5000 characters'),
]

// ── POST /api/contact ──
// Receives contact form, validates, saves to DB
router.post('/', contactValidation, async (req, res) => {
  // Check validation errors
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    })
  }

  // Sanitize inputs to prevent XSS
  const name = xss(req.body.name.trim())
  const email = xss(req.body.email.trim().toLowerCase())
  const subject = xss(req.body.subject.trim())
  const message = xss(req.body.message.trim())

  try {
    // ── Save to MySQL database ──
    const [result] = await db.execute(
      `INSERT INTO contact_messages (name, email, subject, message, created_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [name, email, subject, message]
    )

    console.log(`✅ Contact message saved to DB (id: ${result.insertId}) from ${email}`)

    // ── Return success ──
    return res.status(201).json({
      success: true,
      message: 'Your message has been received! I will reply within 24 hours.',
      id: result.insertId,
    })
  } catch (error) {
    console.error('❌ Contact route error:', error)
    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
})

// ── GET /api/contact/messages ──
// Admin-only endpoint to view messages (add auth middleware in production)
router.get('/messages', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, name, email, subject, LEFT(message, 100) as preview, created_at FROM contact_messages ORDER BY created_at DESC LIMIT 50'
    )
    res.json({ success: true, count: rows.length, messages: rows })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not fetch messages' })
  }
})

module.exports = router
