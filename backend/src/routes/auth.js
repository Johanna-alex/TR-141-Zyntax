const router  = require('express').Router();
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const { v4: uuid } = require('uuid');
const db      = require('../models/db');
const protect = require('../middleware/auth');

const sign = (id, username) =>
  jwt.sign({ userId: id, username }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

const safe = (u) => { const { password: _, ...rest } = u; return rest; };

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, password, displayName, email, city, state, interests } = req.body;
    if (!username || !password || !displayName)
      return res.status(400).json({ error: 'username, password, displayName required' });
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username))
      return res.status(400).json({ error: 'Username: 3-20 chars, letters/numbers/underscore only' });
    if (password.length < 6)
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    if (db.users.find(u => u.username.toLowerCase() === username.toLowerCase()))
      return res.status(409).json({ error: 'Username already taken!' });

    const avatars = ['🧑‍💻','👩‍🦱','🧑‍🎤','👨‍🚀','👩‍🔬','🧑‍🎨','👨‍✈️','👩‍🏫','🧑‍🔧','👨‍🍳'];
    const user = {
      id: `u_${uuid().slice(0,8)}`,
      username: username.toLowerCase(),
      email: email || '',
      password: await bcrypt.hash(password, 10),
      displayName,
      avatar: avatars[db.users.length % avatars.length],
      city: city || '',
      state: state || '',
      interests: interests || [],
      isGuide: false,
      rating: 0,
      points: 100,
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    res.status(201).json({ message: `Welcome to RoadSentinel X! 🚀`, token: sign(user.id, user.username), user: safe(user) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
    const user = db.users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user) return res.status(401).json({ error: 'No account found. Create one first!' });
    if (!await bcrypt.compare(password, user.password))
      return res.status(401).json({ error: 'Wrong password. Try again!' });
    res.json({ message: `Welcome back, ${user.displayName}! 👋`, token: sign(user.id, user.username), user: safe(user) });
  } catch (e) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Verify
router.get('/verify', protect, (req, res) => res.json({ valid: true, user: safe(req.user) }));

// Username check
router.get('/check/:username', (req, res) => {
  const taken = !!db.users.find(u => u.username.toLowerCase() === req.params.username.toLowerCase());
  res.json({ available: !taken });
});

module.exports = router;