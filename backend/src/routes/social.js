// social.js
const router  = require('express').Router();
const protect = require('../middleware/auth');
const db      = require('../models/db');

router.get('/nearby', protect, (req, res) => {
  const users = db.users
    .filter(u => u.id !== req.user.id)
    .map(({ password: _, ...u }) => ({ ...u, distance: (Math.random()*4.5+0.2).toFixed(1) }));
  res.json({ users });
});

router.get('/guides', protect, (req, res) => {
  const guides = db.users
    .filter(u => u.isGuide)
    .map(({ password: _, ...u }) => ({ ...u, distance: (Math.random()*8+0.5).toFixed(1) }));
  res.json({ guides });
});

module.exports = router;