// In-memory store (no MongoDB needed — works out of box)
const bcrypt = require('bcryptjs');

const HASH = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LkdFkfzm3jK'; // "demo123"

const db = {
  users: [
    {
      id: 'u_demo1',
      username: 'karthik_rs',
      email: 'karthik@rsx.in',
      password: HASH,
      displayName: 'Karthik R',
      avatar: '🧑‍💻',
      city: 'Chennai',
      state: 'Tamil Nadu',
      interests: ['cycling','tech','travel'],
      isGuide: false,
      rating: 4.7,
      points: 1240,
      createdAt: new Date().toISOString()
    },
    {
      id: 'u_demo2',
      username: 'priya_traveler',
      email: 'priya@rsx.in',
      password: HASH,
      displayName: 'Priya M',
      avatar: '👩‍🦱',
      city: 'Mumbai',
      state: 'Maharashtra',
      interests: ['travel','reading','photography'],
      isGuide: true,
      rating: 4.9,
      points: 3820,
      createdAt: new Date().toISOString()
    }
  ],
  followGroups: []
};

module.exports = db;