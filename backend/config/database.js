// backend/config/database.js
// Handles MySQL database connection using mysql2 + .env variables

const mysql = require('mysql2/promise')

// Create a connection pool (more efficient than single connection)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'portfolio_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,    // max 10 simultaneous connections
  queueLimit: 0,
})

// Test connection on startup
async function testConnection() {
  try {
    const conn = await pool.getConnection()
    console.log('✅ MySQL database connected successfully')
    conn.release()
  } catch (error) {
    console.error('❌ MySQL connection failed:', error.message)
    console.log('💡 Make sure MySQL is running and your .env is correct')
  }
}

testConnection()

module.exports = pool
