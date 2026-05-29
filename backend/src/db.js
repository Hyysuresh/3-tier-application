import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'gadget_store',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Self-test database connection on startup
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Database Connection Success: Connected to MySQL database.');
    connection.release();
  } catch (err) {
    console.warn('Database Connection Warning: Could not connect to MySQL. Ensure MySQL is running and your .env credentials are correct.', err.message);
  }
})();

export default pool;
