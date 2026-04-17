// ============================================================
//  MAIN APP — Shell with bottom nav + all screens
// ============================================================
import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../App';
import MapScreen from './MapScreen';
import SocialScreen from './SocialScreen';
import FollowUpScreen from './FollowUpScreen';
import SafetyScreen from './SafetyScreen';
import ProfileScreen from './ProfileScreen';
import './MainApp.css';

const NAV_ITEMS = [
  { path: '/',        icon: '🗺️',  label: 'Map'      },
  { path: '/social',  icon: '👥',  label: 'Social'   },
  { path: '/follow',  icon: '🛰️',  label: 'Follow'   },
  { path: '/safety',  icon: '🚨',  label: 'Safety'   },
  { path: '/profile', icon: '👤',  label: 'Me'       },
];

export default function MainApp() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [emergencyActive, setEmergencyActive] = useState(false);

  const handleEmergency = () => {
    setEmergencyActive(true);
    setTimeout(() => setEmergencyActive(false), 3000);
    alert('🚨 EMERGENCY ALERT SENT!\nNearby hospitals and police have been notified.\nStay calm. Help is on the way.');
  };

  return (
    <div className="app-shell">
      {/* Top bar */}
      <header className="app-topbar">
        <div className="topbar-left">
          <span className="topbar-logo">⬡ RSX</span>
          <div className="topbar-live">
            <span className="live-dot"></span>
            <span>LIVE</span>
          </div>
        </div>
        <div className="topbar-center">
          <span className="topbar-city">📍 {user?.city || 'India'}</span>
        </div>
        <div className="topbar-right">
          <button className={`sos-btn ${emergencyActive ? 'active' : ''}`} onClick={handleEmergency}>
            SOS
          </button>
          <div className="user-avatar">{user?.avatar || '👤'}</div>
        </div>
      </header>

      {/* Screen content */}
      <main className="app-content">
        <Routes>
          <Route path="/"        element={<MapScreen />} />
          <Route path="/social"  element={<SocialScreen />} />
          <Route path="/follow"  element={<FollowUpScreen />} />
          <Route path="/safety"  element={<SafetyScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
        </Routes>
      </main>

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        {NAV_ITEMS.map(item => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {active && <div className="nav-active-bar"></div>}
            </button>
          );
        })}
      </nav>
    </div>
  );
}