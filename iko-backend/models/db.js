const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
  family: 4, // Force IPv4
})

// Log successful connections
pool.on('connect', client => {
  console.log('Connected to Supabase PostgreSQL');
})

// Log connection errors
pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
})

module.exports = pool
