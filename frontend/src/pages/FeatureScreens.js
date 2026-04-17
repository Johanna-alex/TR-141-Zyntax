// ============================================================
//  SOCIAL SCREEN — Find nearby users, cyclists, travelers
// ============================================================
import React, { useState } from 'react';
import { NEARBY_USERS, INTERESTS } from '../data/india';
import './FeatureScreens.css';

export function SocialScreen() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = NEARBY_USERS.filter(u =>
    filter === 'all' ? true :
    filter === 'guides' ? u.isGuide :
    u.interests.includes(filter)
  );

  return (
    <div className="screen page-enter">
      <div className="screen-header">
        <div>
          <div className="screen-title">SOCIAL MAP</div>
          <div className="screen-sub">Find your people nearby</div>
        </div>
        <div className="online-badge">
          <span className="live-dot"></span> {NEARBY_USERS.length} nearby
        </div>
      </div>

      {/* Filters */}
      <div className="horiz-scroll px-16">
        {['all','guides','cycling','travel','reading','hiking','photography'].map(f => (
          <button key={f} className={`filter-pill ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}>
            {f === 'all' ? '🌍 All' : f === 'guides' ? '🧭 Guides' :
             f === 'cycling' ? '🚴 Cycling' : f === 'travel' ? '✈️ Travel' :
             f === 'reading' ? '📚 Reading' : f === 'hiking' ? '🥾 Hiking' : '📸 Photo'}
          </button>
        ))}
      </div>

      {/* User cards */}
      <div className="user-cards px-16 stagger">
        {filtered.map(user => (
          <div key={user.id} className="user-card" onClick={() => setSelected(user)}>
            <div className="uc-avatar">{user.avatar}</div>
            <div className="uc-info">
              <div className="uc-name">{user.displayName}
                {user.isGuide && <span className="guide-badge">GUIDE</span>}
              </div>
              <div className="uc-meta">@{user.username} · {user.city}</div>
              <div className="uc-interests">
                {user.interests.slice(0,3).map(i => (
                  <span key={i} className="mini-chip">{i}</span>
                ))}
              </div>
            </div>
            <div className="uc-right">
              <div className="uc-dist">{user.distance} km</div>
              {user.rating > 0 && <div className="uc-rating">⭐ {user.rating}</div>}
            </div>
          </div>
        ))}
      </div>

      {/* Profile modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="profile-modal slide-up" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <div className="pm-avatar">{selected.avatar}</div>
            <div className="pm-name">{selected.displayName}
              {selected.isGuide && <span className="guide-badge lg">VERIFIED GUIDE</span>}
            </div>
            <div className="pm-username">@{selected.username}</div>
            <div className="pm-location">📍 {selected.city}, {selected.state}</div>
            {selected.rating > 0 && <div className="pm-rating">⭐ {selected.rating} · {Math.floor(Math.random()*200+50)} trips</div>}
            <div className="pm-interests">
              {selected.interests.map(i => <span key={i} className="interest-chip-sm">{i}</span>)}
            </div>
            <div className="pm-actions">
              <button className="btn-glow pm-btn">Connect 🤝</button>
              {selected.isGuide && <button className="btn-glow pm-btn green-btn">Book Guide 🧭</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  FOLLOW-UP SCREEN — Track team routes
// ============================================================
export function FollowUpScreen() {
  const [groupCreated, setGroupCreated] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupColor, setGroupColor] = useState('#0ea5e9');
  const [members] = useState([
    { name: 'You', avatar: '🧑‍💻', dist: 0, eta: 0, status: 'leader', color: '#0ea5e9' },
    { name: 'Arjun', avatar: '🧑‍🎤', dist: 120, eta: 4, status: 'behind', color: '#10b981' },
    { name: 'Priya', avatar: '👩‍🦱', dist: 340, eta: 11, status: 'behind', color: '#a855f7' },
  ]);

  return (
    <div className="screen page-enter">
      <div className="screen-header">
        <div>
          <div className="screen-title">FOLLOW-UP</div>
          <div className="screen-sub">Keep your squad in sync</div>
        </div>
      </div>

      {!groupCreated ? (
        <div className="follow-setup px-16 stagger">
          <div className="fu-hero">
            <div className="fu-hero-icon">🛰️</div>
            <div className="fu-hero-title">CREATE A FOLLOW GROUP</div>
            <div className="fu-hero-sub">Track your team's routes in real-time. Know who's ahead, who's behind, and how to rejoin.</div>
          </div>
          <div className="field-block">
            <label className="field-label">GROUP NAME</label>
            <input className="input-base feat-input" placeholder="e.g. Chennai Cyclers, Trip Team A"
              value={groupName} onChange={e => setGroupName(e.target.value)} />
          </div>
          <div className="field-block">
            <label className="field-label">GROUP COLOR</label>
            <div className="color-row">
              {['#0ea5e9','#10b981','#a855f7','#ef4444','#f97316','#eab308'].map(c => (
                <button key={c} className={`color-dot ${groupColor === c ? 'selected' : ''}`}
                  style={{ background: c }} onClick={() => setGroupColor(c)}></button>
              ))}
            </div>
          </div>
          <button className="btn-glow fu-create-btn" onClick={() => setGroupCreated(true)}>
            🛰️ START TRACKING
          </button>

          <div className="fu-feature-list stagger">
            {[
              { icon:'📏', text:'Live distance between team members' },
              { icon:'⏱️', text:'ETA calculations for each member' },
              { icon:'🔄', text:'Rejoin route suggestions if separated' },
              { icon:'🔔', text:'Alerts when someone falls too far behind' },
            ].map((f, i) => (
              <div key={i} className="fu-feature">
                <span className="fu-feat-icon">{f.icon}</span>
                <span className="fu-feat-text">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="follow-active px-16">
          <div className="fa-group-header" style={{ borderColor: groupColor }}>
            <div className="fa-group-dot" style={{ background: groupColor }}></div>
            <div className="fa-group-name">{groupName || 'My Group'}</div>
            <div className="fa-group-status">LIVE</div>
          </div>

          {/* Route visualization */}
          <div className="route-viz">
            <div className="route-line" style={{ background: `linear-gradient(90deg, ${groupColor}, #1a3355)` }}></div>
            {members.map((m, i) => (
              <div key={i} className="route-member" style={{ left: `${100 - i*30}%`, color: m.color }}>
                <div className="rm-avatar">{m.avatar}</div>
                {i > 0 && <div className="rm-dist">-{m.dist}m</div>}
              </div>
            ))}
          </div>

          {/* Member cards */}
          <div className="member-cards stagger">
            {members.map((m, i) => (
              <div key={i} className="member-card" style={{ borderLeftColor: m.color }}>
                <span className="mc-avatar">{m.avatar}</span>
                <div className="mc-info">
                  <div className="mc-name">{m.name} {m.status === 'leader' && '👑'}</div>
                  <div className="mc-status" style={{ color: m.color }}>
                    {m.status === 'leader' ? 'Leading the group' : `${m.dist}m behind · ETA ${m.eta} min`}
                  </div>
                </div>
                {m.status === 'behind' && (
                  <button className="btn-ghost mc-btn">Ping</button>
                )}
              </div>
            ))}
          </div>

          <button className="btn-glow rejoin-btn">🔄 SUGGEST REJOIN ROUTE</button>
          <button className="btn-ghost stop-btn" onClick={() => setGroupCreated(false)}>Stop Tracking</button>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  SAFETY SCREEN — AI prediction + blackspot list
// ============================================================
export function SafetyScreen() {
  const [activeTab, setActiveTab] = useState('hotspots');
  const [predForm, setPredForm] = useState({ road_type:'urban', speed_limit:60, lighting:'daylight', surface:'asphalt_good', weather:'clear', junction:'none', accidents_3yr:0 });
  const [predResult, setPredResult] = useState(null);
  const [predLoading, setPredLoading] = useState(false);
  const { INDIA_BLACKSPOTS, CAUSE_META, RISK_META } = require('../data/india');

  const runPrediction = async () => {
    setPredLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    // Client-side ML (same logic as backend)
    let score = 0;
    score += (Math.min(predForm.accidents_3yr, 60) / 60) * 35;
    score += { daylight:2, dusk:8, night_lit:12, night_unlit:18 }[predForm.lighting] || 5;
    score += { asphalt_good:1, asphalt_worn:8, gravel:12, potholed:18 }[predForm.surface] || 5;
    score += { clear:1, mist:5, rain:10, fog:15 }[predForm.weather] || 2;
    score += { none:1, t:8, x:12, roundabout:5, ramp:9 }[predForm.junction] || 3;
    score += (predForm.speed_limit / 120) * 15;
    const riskScore = Math.min(100, Math.round(score));
    const rm = RISK_META(riskScore);
    setPredResult({ score: riskScore, ...rm });
    setPredLoading(false);
  };

  return (
    <div className="screen page-enter">
      <div className="screen-header">
        <div>
          <div className="screen-title">SAFETY AI</div>
          <div className="screen-sub">Predict risk. Stay safe.</div>
        </div>
      </div>

      <div className="tab-bar px-16">
        {['hotspots','predict'].map(t => (
          <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}>
            {t === 'hotspots' ? '🔥 Hotspots' : '⚡ Predict'}
          </button>
        ))}
      </div>

      {activeTab === 'hotspots' && (
        <div className="hotspot-list px-16 stagger">
          {[...INDIA_BLACKSPOTS].sort((a,b) => b.risk - a.risk).slice(0,15).map((spot, i) => {
            const rm = RISK_META(spot.risk);
            const cm = CAUSE_META[spot.cause] || {};
            return (
              <div key={spot.id} className="hotspot-row">
                <div className="hr-rank num">#{i+1}</div>
                <div className="hr-info">
                  <div className="hr-name">{spot.name}</div>
                  <div className="hr-meta">{spot.city} · {cm.icon} {cm.label}</div>
                </div>
                <div className="hr-right">
                  <div className="hr-score num" style={{ color: rm.color }}>{spot.risk}</div>
                  <div className={`chip hr-badge ${rm.cls}`}>{rm.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'predict' && (
        <div className="predict-form px-16">
          <div className="pred-grid stagger">
            {[
              { label:'ROAD TYPE', key:'road_type', type:'select', opts:['urban','nh','sh','rural','expressway'], labels:['Urban Road','National Highway','State Highway','Rural Road','Expressway'] },
              { label:'SPEED LIMIT (km/h)', key:'speed_limit', type:'select', opts:[30,40,60,80,100], labels:['30','40','60','80','100'] },
              { label:'LIGHTING', key:'lighting', type:'select', opts:['daylight','night_lit','night_unlit','dusk'], labels:['Daylight','Night (Lit)','Night (Unlit)','Dusk/Dawn'] },
              { label:'SURFACE', key:'surface', type:'select', opts:['asphalt_good','asphalt_worn','gravel','potholed'], labels:['Good Asphalt','Worn Asphalt','Gravel','Potholed'] },
              { label:'WEATHER', key:'weather', type:'select', opts:['clear','mist','rain','fog'], labels:['Clear','Mist','Rain','Fog'] },
              { label:'JUNCTION', key:'junction', type:'select', opts:['none','t','x','roundabout','ramp'], labels:['No Junction','T-Junction','X Junction','Roundabout','Highway Ramp'] },
            ].map(field => (
              <div key={field.key} className="pred-field">
                <label className="field-label">{field.label}</label>
                <select className="input-base feat-input" value={predForm[field.key]}
                  onChange={e => setPredForm(f => ({ ...f, [field.key]: e.target.value }))}>
                  {field.opts.map((o, i) => <option key={o} value={o}>{field.labels[i]}</option>)}
                </select>
              </div>
            ))}
            <div className="pred-field">
              <label className="field-label">ACCIDENTS (LAST 3 YRS)</label>
              <input className="input-base feat-input" type="number" min="0" max="100"
                value={predForm.accidents_3yr}
                onChange={e => setPredForm(f => ({ ...f, accidents_3yr: parseInt(e.target.value) || 0 }))} />
            </div>
          </div>

          <button className="btn-glow pred-btn" onClick={runPrediction} disabled={predLoading}>
            {predLoading ? '⏳ Analyzing...' : '⚡ ANALYZE ROAD SEGMENT'}
          </button>

          {predResult && (
            <div className="pred-result slide-up">
              <div className="pr-score-ring" style={{ borderColor: predResult.color }}>
                <div className="pr-num num" style={{ color: predResult.color }}>{predResult.score}</div>
                <div className="pr-label">RISK</div>
              </div>
              <div className="pr-info">
                <div className="pr-class" style={{ color: predResult.color }}>{predResult.label} RISK</div>
                <div className="pr-text">
                  {predResult.score >= 80 ? '🚨 Avoid this route if possible. Consider alternate roads.' :
                   predResult.score >= 60 ? '⚠️ Proceed with caution. Reduce speed and stay alert.' :
                   predResult.score >= 40 ? '🟡 Moderate risk. Drive carefully.' : '✅ Relatively safe. Standard precautions apply.'}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
//  PROFILE SCREEN
// ============================================================
export function ProfileScreen() {
  const { user, logout } = require('../App').useAuth();
  const [editing, setEditing] = useState(false);

  return (
    <div className="screen page-enter">
      <div className="screen-header">
        <div className="screen-title">PROFILE</div>
        <button className="btn-ghost edit-btn" onClick={() => setEditing(e => !e)}>
          {editing ? 'Done' : 'Edit'}
        </button>
      </div>

      <div className="profile-page px-16">
        {/* Avatar & name */}
        <div className="pp-hero stagger">
          <div className="pp-avatar">{user?.avatar || '👤'}</div>
          <div className="pp-name">{user?.displayName}</div>
          <div className="pp-username">@{user?.username}</div>
          <div className="pp-location">📍 {user?.city || '—'}, {user?.state || '—'}</div>
        </div>

        {/* Stats */}
        <div className="pp-stats stagger">
          {[
            { label:'Points', value:user?.points || 100, icon:'⚡' },
            { label:'Reports', value:Math.floor(Math.random()*20+5), icon:'📝' },
            { label:'Trips', value:Math.floor(Math.random()*50+10), icon:'🗺️' },
            { label:'Badges', value:Math.floor(Math.random()*8+2), icon:'🏆' },
          ].map(s => (
            <div key={s.label} className="pp-stat">
              <div className="pp-stat-icon">{s.icon}</div>
              <div className="pp-stat-val num">{s.value}</div>
              <div className="pp-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Interests */}
        <div className="pp-section">
          <div className="pp-section-title">MY INTERESTS</div>
          <div className="interest-tags">
            {(user?.interests || ['travel','tech']).map(i => (
              <span key={i} className="interest-chip-sm">{i}</span>
            ))}
          </div>
        </div>

        {/* Features used */}
        <div className="pp-section stagger">
          <div className="pp-section-title">ACTIVITY</div>
          {[
            { icon:'🗺️', label:'Maps viewed', val:'142' },
            { icon:'🚨', label:'Risk zones avoided', val:'8' },
            { icon:'👥', label:'Connections made', val:'12' },
            { icon:'🛰️', label:'Follow groups', val:'3' },
          ].map(a => (
            <div key={a.label} className="pp-activity-row">
              <span>{a.icon} {a.label}</span>
              <span className="num" style={{ color: 'var(--blue)' }}>{a.val}</span>
            </div>
          ))}
        </div>

        {/* Settings */}
        <div className="pp-section stagger">
          <div className="pp-section-title">SETTINGS</div>
          {[
            { label:'🔔 Notifications', sub:'Risk alerts, pings' },
            { label:'🔒 Privacy', sub:'Location sharing' },
            { label:'🌐 Language', sub:'English' },
            { label:'ℹ️ About RoadSentinel X', sub:'v1.0 · ZYNTAX · PS56' },
          ].map(s => (
            <div key={s.label} className="settings-row">
              <div>
                <div className="sr-label">{s.label}</div>
                <div className="sr-sub">{s.sub}</div>
              </div>
              <span className="sr-arrow">›</span>
            </div>
          ))}
        </div>

        <button className="btn-ghost logout-btn" onClick={logout}>
          🚪 Sign Out
        </button>
      </div>
    </div>
  );
}

export default SocialScreen;