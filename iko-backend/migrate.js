const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

async function migrate() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    multipleStatements: true
  });

  try {
    console.log('Connected to Railway database');

    // List of SQL files to execute in order
    const sqlFiles = [
      path.join(__dirname, 'db', 'iko_bd .sql'),
      path.join(__dirname, '..', 'sql', 'update_orders_status_enum.sql'),
      path.join(__dirname, '..', 'sql', 'update_payment_tables.sql')
    ];

    for (const file of sqlFiles) {
      console.log(`Executing ${file}`);
      const sql = await fs.readFile(file, 'utf8');
      await connection.query(sql);
      console.log(`Executed ${file} successfully`);
    }

    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await connection.end();
  }
}

migrate();
