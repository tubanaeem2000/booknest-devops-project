const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();
app.use(express.json());

const BUILD_NUMBER = process.env.BUILD_NUMBER || 'local';
const APP_VERSION = process.env.APP_VERSION || '1.0.0';

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || 'booknest',
  password: process.env.DB_PASSWORD || 'booknest123',
  database: process.env.DB_NAME || 'booknest',
});

function formatPrice(amount) {
  return 'Rs. ' + Number(amount).toLocaleString('en-US');
}

// Health check used by the Jenkins "Health Check" stage
app.get('/api/health', (req, res) => {
  res.json({ status: 'UP', version: APP_VERSION, build: BUILD_NUMBER });
});

// Info shown on the home page
app.get('/api/info', (req, res) => {
  res.json({
    app: 'BookNest',
    version: APP_VERSION,
    build: BUILD_NUMBER,
    deployedAt: new Date().toISOString(),
  });
});

// Products come from the PostgreSQL container
app.get('/api/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, author, genre, price, color, accent, rating FROM products ORDER BY id');
    res.json(result.rows.map((p) => ({ ...p, priceLabel: formatPrice(p.price) })));
  } catch (err) {
    res.status(500).json({ error: 'Database not reachable', detail: err.message });
  }
});

app.use(express.static(path.join(__dirname, '..', 'public')));

module.exports = { app, formatPrice, pool };
