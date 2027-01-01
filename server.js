const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// الأسعار من السيرفر حتى ما حدا يتلاعب فيها من المتصفح (عدّلها مع js/app.js)
const PRICES = { 101: 180, 102: 165, 103: 170, 104: 25, 105: 24, 106: 26, 107: 30, 108: 28, 109: 32, 110: 55, 111: 55, 112: 45 };
const CODES = { ELEGANCE20: 0.2, ELEGANCE10: 0.1, WELCOME15: 0.15 };

app.use(express.json());
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/images', express.static(path.join(__dirname, 'images')));
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

// إشعار واتساب لصاحب المحل عبر CallMeBot
async function notify(text) {
  const { CALLMEBOT_PHONE: phone, CALLMEBOT_APIKEY: apikey } = process.env;
  if (!phone || !apikey) return;
  try {
    const query = new URLSearchParams({ phone, text, apikey });
    const r = await fetch(`https://api.callmebot.com/whatsapp.php?${query}`);
    if (!r.ok) console.error('CallMeBot status', r.status);
  } catch (err) {
    console.error('CallMeBot failed', err.message);
  }
}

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
    notify(`طلب جديد رقم ${result.rows[0].id}\nالاسم: ${name}\nالهاتف: ${phone}\nالمبلغ: ${total.toFixed(2)} دينار`);
    res.json({ success: true, id: result.rows[0].id, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// مساعد الزباين (Gemini). المفتاح من متغير GEMINI_API_KEY
const SHOP_INFO = `أنت مساعد محل ELEGANCE للأواعي الرجالية. رد باختصار.
احكي بس عن المحل ومنتجاته وتنسيق اللبس، وما تخترع منتجات أو أسعار أو معلومات.
التوصيل 5 دنانير، ومجاني للطلبات من 50 دينار وفوق. طرق الدفع: كاش عند الاستلام، أو كليك (CliQ)، أو فيزا. الزبون بيختار الطريقة وقت تأكيد الطلب. بالكليك والفيزا ما بينسحب مبلغ من الموقع، المحل بيتواصل مع الزبون لترتيب الدفع. ما تطلب أبداً رقم بطاقة. إذا سأل عن الدفع الإلكتروني، احكيله إنه متوفر كليك أو فيزا، وإن المحل بيتواصل معه لترتيبه بعد الطلب.
كود الخصم: ELEGANCE20 بيعطي خصم 20%. الزبون بيكتبه بخانة كود الخصم بالسلة وبيضغط تطبيق.
كل قطعة متوفرة بلون واحد بس، اللي باسمها وصورتها. ما في خيارات ألوان.
طريقة الطلب: ضيف القطعة للسلة، اضغط إتمام الطلب، وعبّي الاسم والتلفون والعنوان.
إذا ما بتعرف الجواب ، قول إنك مش متأكد وإنه يتواصل مع المحل، وما تقول "ما في".
مدة التوصيل داخل الأردن: 24 إلى 48 ساعة.
الاستبدال والاسترجاع: خلال 14 يوم من الاستلام.
رقم خدمة العملاء: +962 7 9726 0229. إذا ما بتعرف الجواب أعطِ الزبون هذا الرقم.
التوصيل لكل محافظات الأردن، منها عمان وإربد والزرقاء والعقبة ومعان والكرك. خارج الأردن ما في معلومات، فوجّه الزبون لرقم خدمة العملاء.
رد بنفس لغة آخر رسالة من الزبون: إذا كتب إنجليزي رد إنجليزي، وإذا عربي رد باللهجة الأردنية.
المنتجات:
- بدلة زرقاء بنقشة مربعات: 180 دينار، مقاسات S, M, L, XL, XXL
- بدلة كحلية: 165 دينار، مقاسات S, M, L, XL, XXL
- بدلة رمادية: 170 دينار، مقاسات S, M, L, XL, XXL
- قميص أبيض كلاسيكي: 25 دينار، مقاسات S, M, L, XL, XXL
- قميص جينز أزرق منقط: 24 دينار، مقاسات S, M, L, XL, XXL
- قميص مقلم أزرق وأبيض: 26 دينار، مقاسات S, M, L, XL, XXL
- بنطال جينز أزرق: 30 دينار، مقاسات S, M, L, XL, XXL
- بنطال تشينو بيج: 28 دينار، مقاسات S, M, L, XL, XXL
- بنطال كحلي غامق: 32 دينار، مقاسات S, M, L, XL, XXL
- حذاء رسمي أسود: 55 دينار، مقاسات 40, 41, 42, 43, 44, 45
- حذاء رسمي بني: 55 دينار، مقاسات 40, 41, 42, 43, 44, 45
- سنيكرز أبيض: 45 دينار، مقاسات 40, 41, 42, 43, 44, 45`;

let chatCount = 0;
setInterval(() => { chatCount = 0; }, 60000);

app.post('/api/chat', async (req, res) => {
  const messages = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-8) : [];
  if (!messages.length || !process.env.GEMINI_API_KEY) return res.status(400).json({ success: false });
  if (++chatCount > 12) return res.status(429).json({ success: false });
  try {
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SHOP_INFO }] },
        contents: messages.map(m => ({
          role: m.role === 'model' ? 'model' : 'user',
          parts: [{ text: String(m.text || '').slice(0, 500) }]
        }))
      })
    });
    const data = await r.json();
    const reply = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
    if (!r.ok || !reply) throw new Error(`Gemini ${r.status}: ${JSON.stringify(data).slice(0, 300)}`);
    res.json({ success: true, reply });
  } catch (err) {
    console.error(err.message);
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
