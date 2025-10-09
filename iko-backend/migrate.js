const { Pool } = require('pg');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

async function migrate() {
  const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 5432,
  });

  const client = await pool.connect();

  try {
    console.log('Connected to Supabase PostgreSQL database');

    // List of PostgreSQL-compatible SQL files to execute in order
    const sqlFiles = [
      path.join(__dirname, 'db', 'iko_bd_postgres.sql'),
      path.join(__dirname, '..', 'sql', 'update_orders_status_enum_postgres.sql'),
      path.join(__dirname, '..', 'sql', 'update_payment_tables.sql')
    ];

    for (const file of sqlFiles) {
      console.log(`Executing ${file}`);
      const sql = await fs.readFile(file, 'utf8');
      await client.query(sql);
      console.log(`Executed ${file} successfully`);
    }

    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
