// ============================================================
//  MAP SCREEN — Interactive India map with AI heatmap
// ============================================================
import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { INDIA_BLACKSPOTS, CAUSE_META, RISK_META } from '../data/india';
import './MapScreen.css';

function MapController({ center }) {
  const map = useMap();
  useEffect(() => { if (center) map.setView(center, 13, { animate: true }); }, [center]);
  return null;
}

export default function MapScreen() {
  const [filter, setFilter] = useState('all');
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [searchVal, setSearchVal] = useState('');
  const [mapCenter, setMapCenter] = useState(null);
  const [aiPanel, setAiPanel] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [aiQuery, setAiQuery] = useState('');

  const filtered = INDIA_BLACKSPOTS.filter(s => {
    if (filter === 'all') return true;
    if (filter === 'critical') return s.risk >= 80;
    if (filter === 'high') return s.risk >= 60 && s.risk < 80;
    return s.cause === filter;
  }).filter(s =>
    !searchVal || s.name.toLowerCase().includes(searchVal.toLowerCase()) ||
    s.city.toLowerCase().includes(searchVal.toLowerCase()) ||
    s.state.toLowerCase().includes(searchVal.toLowerCase())
  );

  const handleAskAI = async () => {
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiResponse('');
    // Simulate AI response (in production calls Anthropic API)
    await new Promise(r => setTimeout(r, 1400));
    const responses = {
      default: `🧠 **AI Analysis for "${aiQuery}"**\n\nBased on our GBM risk model analyzing ${INDIA_BLACKSPOTS.length} hotspots across India:\n\n• **Silk Board Junction, Bengaluru** is currently the highest-risk location (93/100) due to severe junction design flaws and 8,000 veh/hr peak traffic.\n\n• **NH-44 Delhi-Panipat** shows extreme speeding patterns, especially 10 PM–4 AM.\n\n• **Night-time + fog** combination increases accident probability by 340%.\n\n💡 **Recommendation:** Use NH-48 alternate via Dwarka if travelling Delhi → Haryana after 9 PM.`,
    };
    setAiResponse(responses.default);
    setAiLoading(false);
  };

  const handleSpotClick = (spot) => {
    setSelectedSpot(spot);
    setMapCenter([spot.lat, spot.lon]);
  };

  return (
    <div className="map-screen">
      {/* Search bar */}
      <div className="map-search-bar">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search city, state, road..."
          value={searchVal}
          onChange={e => setSearchVal(e.target.value)}
        />
        {searchVal && <button className="search-clear" onClick={() => setSearchVal('')}>✕</button>}
      </div>

      {/* Filter chips */}
      <div className="map-filters noselect">
        {['all','critical','high','speeding','visibility','junction_design','weather'].map(f => (
          <button key={f} className={`filter-chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}>
            {f === 'all' ? '🗺️ All' : f === 'critical' ? '🔴 Critical' : f === 'high' ? '🟠 High' :
             CAUSE_META[f] ? `${CAUSE_META[f].icon} ${CAUSE_META[f].label}` : f}
          </button>
        ))}
      </div>

      {/* Map */}
      <div className="map-container">
        <MapContainer
          center={[20.5937, 78.9629]} zoom={5}
          style={{ width: '100%', height: '100%' }}
          zoomControl={false}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="©️ OSM" />
          {mapCenter && <MapController center={mapCenter} />}

          {filtered.map(spot => {
            const rm = RISK_META(spot.risk);
            const cm = CAUSE_META[spot.cause] || {};
            return (
              <CircleMarker
                key={spot.id}
                center={[spot.lat, spot.lon]}
                radius={Math.max(6, spot.risk / 9)}
                pathOptions={{
                  fillColor: rm.color, color: rm.color,
                  fillOpacity: 0.6, weight: 1.5, opacity: 0.9
                }}
                eventHandlers={{ click: () => handleSpotClick(spot) }}
              >
                <Popup>
                  <div className="map-popup">
                    <div className="popup-title">{spot.name}</div>
                    <div className="popup-loc">📍 {spot.city}, {spot.state}</div>
                    <div className="popup-risk" style={{ color: rm.color }}>
                      {rm.label} · {spot.risk}/100
                    </div>
                    <div className="popup-cause">{cm.icon} {cm.label || spot.cause}</div>
                    <div className="popup-stat">💥 {spot.accidents} accidents (3yr)</div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>

        {/* Floating action buttons */}
        <div className="map-fabs">
          <button className="fab-btn" title="AI Copilot" onClick={() => setAiPanel(true)}>⚡</button>
          <button className="fab-btn" title="My Location" onClick={() => {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition(pos => {
                setMapCenter([pos.coords.latitude, pos.coords.longitude]);
              });
            }
          }}>📍</button>
          <button className="fab-btn" title="Reset to India" onClick={() => setMapCenter([20.5937, 78.9629])}>🇮🇳</button>
        </div>

        {/* Stats overlay */}
        <div className="map-stats-overlay">
          <div className="stat-pill">🔴 {INDIA_BLACKSPOTS.filter(s => s.risk >= 80).length} Critical</div>
          <div className="stat-pill">📍 {filtered.length} shown</div>
        </div>
      </div>

      {/* Spot list drawer */}
      {searchVal && filtered.length > 0 && (
        <div className="spot-search-results">
          {filtered.slice(0,5).map(s => {
            const rm = RISK_META(s.risk);
            return (
              <div key={s.id} className="spot-result-item" onClick={() => { handleSpotClick(s); setSearchVal(''); }}>
                <div className="sri-left">
                  <div className="sri-name">{s.name}</div>
                  <div className="sri-loc">{s.city} · {s.state}</div>
                </div>
                <div className="sri-badge chip" style={{ background: `${rm.color}20`, color: rm.color, border: `1px solid ${rm.color}40` }}>
                  {rm.label} {s.risk}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Selected spot card */}
      {selectedSpot && (
        <div className="spot-card slide-up">
          <button className="spot-card-close" onClick={() => setSelectedSpot(null)}>✕</button>
          <div className="sc-header">
            <div>
              <div className="sc-name">{selectedSpot.name}</div>
              <div className="sc-loc">📍 {selectedSpot.city}, {selectedSpot.district}, {selectedSpot.state}</div>
            </div>
            <div className="sc-score" style={{ color: RISK_META(selectedSpot.risk).color }}>
              <span className="sc-score-num">{selectedSpot.risk}</span>
              <span className="sc-score-label">RISK</span>
            </div>
          </div>
          <div className="sc-risk-bar">
            <div className="sc-risk-fill" style={{ width: `${selectedSpot.risk}%`, background: RISK_META(selectedSpot.risk).color }}></div>
          </div>
          <div className="sc-stats">
            <div className="sc-stat">
              <span>Primary Cause</span>
              <span>{CAUSE_META[selectedSpot.cause]?.icon} {CAUSE_META[selectedSpot.cause]?.label}</span>
            </div>
            <div className="sc-stat">
              <span>Accidents (3yr)</span>
              <span>💥 {selectedSpot.accidents}</span>
            </div>
          </div>
          <div className="sc-why">
            <div className="sc-why-title">⚡ WHY IS THIS RISKY?</div>
            <div className="sc-why-text">
              {selectedSpot.cause === 'speeding' && `High-speed corridor with ${selectedSpot.accidents} recorded accidents. Vehicles frequently exceed posted limits, especially at night.`}
              {selectedSpot.cause === 'junction_design' && `Complex intersection with poor sight distance and inadequate signal timing. ${selectedSpot.accidents} accidents in last 3 years.`}
              {selectedSpot.cause === 'visibility' && `Low-visibility zone due to poor lighting, fog, or road curvature. Accounts for ${selectedSpot.accidents} incidents.`}
              {selectedSpot.cause === 'road_surface' && `Severely degraded road surface with potholes and drainage failure causing ${selectedSpot.accidents} accidents.`}
              {selectedSpot.cause === 'weather' && `Weather-sensitive zone — rain and mist significantly increase risk here. ${selectedSpot.accidents} weather-related incidents recorded.`}
              {selectedSpot.cause === 'pedestrian' && `High pedestrian activity with inadequate crossing infrastructure. ${selectedSpot.accidents} accidents involved pedestrians.`}
            </div>
          </div>
        </div>
      )}

      {/* AI Copilot Panel */}
      {aiPanel && (
        <div className="ai-panel-overlay" onClick={e => e.target === e.currentTarget && setAiPanel(false)}>
          <div className="ai-panel slide-up">
            <div className="ai-panel-header">
              <div className="ai-panel-title">⚡ AI SAFETY COPILOT</div>
              <button className="ai-panel-close" onClick={() => setAiPanel(false)}>✕</button>
            </div>
            <div className="ai-panel-body">
              <div className="ai-suggestions">
                {['Why is Silk Board risky?', 'Safest route Delhi to Jaipur?', 'Night driving tips India', 'Most dangerous NH in India'].map(s => (
                  <button key={s} className="ai-suggestion-chip" onClick={() => setAiQuery(s)}>{s}</button>
                ))}
              </div>
              {aiResponse && (
                <div className="ai-response">
                  {aiResponse.split('\n').map((line, i) => (
                    <p key={i} style={{ marginBottom: 6 }}
                      dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
                    />
                  ))}
                </div>
              )}
              {aiLoading && (
                <div className="ai-loading">
                  <div className="ai-typing"><span></span><span></span><span></span></div>
                  <span>AI analyzing road conditions...</span>
                </div>
              )}
            </div>
            <div className="ai-panel-input">
              <input
                className="input-base ai-input"
                placeholder="Ask about any road, route, or risk..."
                value={aiQuery}
                onChange={e => setAiQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAskAI()}
              />
              <button className="btn-glow ai-send-btn" onClick={handleAskAI}>⚡</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}