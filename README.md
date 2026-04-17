<<<<<<< HEAD
# 🚀 RoadSentinel X
### *Smarter than maps. Safer than navigation.*

**ZYNTAX · PS56 · TENSOR '26**

---

## 🏗️ PROJECT STRUCTURE

```
roadsentinel-x/
├── backend/                  ← Node.js + Express API
│   ├── src/
│   │   ├── server.js         ← Main Express server
│   │   ├── models/db.js      ← In-memory user store
│   │   ├── middleware/auth.js ← JWT auth middleware
│   │   └── routes/
│   │       ├── auth.js       ← Register / Login
│   │       ├── users.js      ← User profile
│   │       ├── safety.js     ← AI risk engine
│   │       ├── social.js     ← Nearby users & guides
│   │       └── map.js        ← India geodata
│   ├── package.json
│   └── .env
│
├── frontend/                 ← React app
│   ├── public/index.html
│   └── src/
│       ├── App.js            ← Root + Auth context
│       ├── App.css           ← Global styles
│       ├── index.js          ← React entry
│       ├── data/india.js     ← All India blackspot data
│       ├── utils/api.js      ← Axios API calls
│       └── pages/
│           ├── AuthPage.js   ← Login + Register
│           ├── MainApp.js    ← App shell + bottom nav
│           ├── MapScreen.js  ← Interactive India map
│           ├── SocialScreen.js
│           ├── FollowUpScreen.js
│           ├── SafetyScreen.js
│           ├── ProfileScreen.js
│           └── FeatureScreens.js ← All feature screens
│
├── package.json              ← Root scripts
└── README.md
```

---

## ⚡ QUICK START (VS Code)

### Prerequisites
- **Node.js** v18+ → https://nodejs.org
- **npm** v9+
- **VS Code** → https://code.visualstudio.com

### Step 1 — Open project in VS Code
```bash
# Open the roadsentinel-x folder in VS Code
code roadsentinel-x
```

### Step 2 — Install all dependencies
Open VS Code Terminal (`Ctrl+`` ` ``):
```bash
# Install root tools
npm install

# Install backend
cd backend
npm install
cd ..

# Install frontend
cd frontend
npm install
cd ..
```

### Step 3 — Run the app
Open TWO terminals in VS Code:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```
→ Server starts at http://localhost:5000

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
```
→ App opens at http://localhost:3000

### OR use one command from root:
```bash
npm run dev
```

---

## 🔑 TEST CREDENTIALS

| Username | Password | Role |
|----------|----------|------|
| `karthik_rs` | `demo123` | Regular user |
| `priya_traveler` | `demo123` | Guide |

---

## 🌟 FEATURES

| Screen | Features |
|--------|----------|
| 🔐 Auth | Login, Register with username check, password strength, state selector |
| 🗺️ Map | All-India heatmap, 25+ blackspots, AI Copilot, risk filters, location search |
| 👥 Social | Find nearby users, filter by interest, guide profiles, connect |
| 🛰️ Follow-Up | Create group, track members, route visualization, rejoin |
| 🚨 Safety | Top hotspots, AI prediction form, risk scoring |
| 👤 Profile | Stats, interests, activity, settings |
| 🆘 SOS | Emergency button in top bar |

---

## 🛠️ TECH STACK

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, React-Leaflet |
| Mapping | Leaflet.js + OpenStreetMap |
| Backend | Node.js + Express.js |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Styling | Custom CSS (no Tailwind needed) |
| ML Engine | Custom GBM proxy in JS |
| Data | 25+ India blackspots, all 36 states |

---

## 🔧 ENV VARIABLES (backend/.env)

```
PORT=5000
JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## 📱 BUILD FOR PRODUCTION

```bash
# Build frontend
cd frontend && npm run build

# The build/ folder can be deployed to Vercel, Netlify, etc.
# Backend can be deployed to Railway, Render, Fly.io
```

---

## 🚀 DEPLOYMENT (Vercel + Railway)

**Frontend → Vercel:**
1. Push to GitHub
2. Import to vercel.com
3. Set `REACT_APP_API_URL=your-backend-url/api`

**Backend → Railway:**
1. railway.app → New Project → Deploy from GitHub
2. Add env variables from .env
3. Done!

---

*Built for TENSOR '26 Hackathon · ZYNTAX Team · PS56*
=======
# TR-141-Zyntax
>>>>>>> faf1005925c101b289b7e68c989ee2f71a49527b
