-- ══════════════════════════════════════════════════════
--  Uwase Honorine Portfolio — MySQL Database Schema
--  Run this file to set up your database:
--    mysql -u root -p < schema.sql
-- ══════════════════════════════════════════════════════

-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS portfolio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Use the database
USE portfolio_db;

-- ── Contact Messages Table ──
-- Stores all messages submitted through the contact form
CREATE TABLE IF NOT EXISTS contact_messages (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)    NOT NULL,
  email       VARCHAR(255)    NOT NULL,
  subject     VARCHAR(200)    NOT NULL,
  message     TEXT            NOT NULL,
  created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  
  -- Index on email for quick lookups
  INDEX idx_email (email),
  -- Index on date for sorting
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Sample Data (optional) ──
-- Uncomment to insert a test message
-- INSERT INTO contact_messages (name, email, subject, message)
-- VALUES ('Test User', 'test@example.com', 'Hello!', 'This is a test message.');

-- ── Verify ──
SELECT 'Database setup complete!' AS status;
DESCRIBE contact_messages;
