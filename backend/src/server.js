// ============================================================
//  ROADSENTINEL X — BACKEND SERVER  (port 4000)
// ============================================================
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const rateLimit = require('express-rate-limit');

const authRoutes   = require('./routes/auth');
const userRoutes   = require('./routes/users');
const safetyRoutes = require('./routes/safety');
const socialRoutes = require('./routes/social');
const mapRoutes    = require('./routes/map');

const app  = express();
const PORT = process.env.PORT || 4000;

// ── Security ──
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization']
}));

// ── Rate limit ──
app.use('/api/', rateLimit({ windowMs: 15*60*1000, max: 300 }));
app.use('/api/auth/', rateLimit({ windowMs: 15*60*1000, max: 30 }));

// ── Parsers ──
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Routes ──
app.use('/api/auth',   authRoutes);
app.use('/api/users',  userRoutes);
app.use('/api/safety', safetyRoutes);
app.use('/api/social', socialRoutes);
app.use('/api/map',    mapRoutes);

// ── Health ──
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'RoadSentinel X', port: PORT, time: new Date().toISOString() });
});

// ── 404 ──
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// ── Error ──
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server error' });
});

app.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════╗');
  console.log(`║  🚀  RoadSentinel X Backend ONLINE   ║`);
  console.log(`║  📡  http://localhost:${PORT}           ║`);
  console.log(`║  ✅  Health: /api/health              ║`);
  console.log('╚══════════════════════════════════════╝\n');
});

module.exports = app;