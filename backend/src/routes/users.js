const router  = require('express').Router();
const protect = require('../middleware/auth');
const db      = require('../models/db');

router.get('/profile', protect, (req, res) => {
  const { password: _, ...u } = req.user;
  res.json({ user: u });
});

router.put('/profile', protect, (req, res) => {
  const idx = db.users.findIndex(u => u.id === req.user.id);
  ['displayName','city','state','interests','avatar'].forEach(f => {
    if (req.body[f] !== undefined) db.users[idx][f] = req.body[f];
  });
  const { password: _, ...u } = db.users[idx];
  res.json({ user: u });
});

module.exports = router;