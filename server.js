const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// الأسعار من السيرفر حتى ما حدا يتلاعب فيها من المتصفح (عدّلها مع js/app.js)
const PRICES = { 1: 240, 2: 185, 3: 195, 4: 135, 5: 42, 6: 38, 7: 45, 8: 40, 9: 44, 10: 52, 11: 150, 12: 175 };
const CODES = { ELEGANCE20: 0.2, ELEGANCE10: 0.1, WELCOME15: 0.15 };

app.use(express.json());
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.post('/api/orders', async (req, res) => {
  try {
    const { name, phone, address, method, code, items } = req.body || {};
    const valid = name && phone && address && Array.isArray(items) && items.length &&
      items.every(i => PRICES[i.id] && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 100);
    if (!valid) return res.status(400).json({ success: false });

    const sub = items.reduce((s, i) => s + PRICES[i.id] * i.qty, 0);
    const after = sub * (1 - (CODES[code] || 0));
    const total = after + (after >= 50 ? 0 : 5);

    const result = await pool.query(
      'INSERT INTO orders (name, phone, address, method, items, total) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id',
      [name, phone, address, method, JSON.stringify(items), total.toFixed(2)]
    );
    res.json({ success: true, id: result.rows[0].id, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// صفحة عرض الطلبات، محمية بكلمة سر ADMIN_PASSWORD
app.get('/orders', async (req, res) => {
  const [, encoded = ''] = (req.headers.authorization || '').split(' ');
  const password = Buffer.from(encoded, 'base64').toString().split(':').slice(1).join(':');
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return res.set('WWW-Authenticate', 'Basic realm="orders"').sendStatus(401);
  }
  try {
    const { rows } = await pool.query('SELECT * FROM orders ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

async function start() {
  await pool.query(`CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    method TEXT,
    items JSONB NOT NULL,
    total NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
  )`);
  app.listen(process.env.PORT || 3000, () => console.log('Server running'));
}

start().catch(err => { console.error(err); process.exit(1); });
