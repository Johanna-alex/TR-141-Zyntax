import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import AuthPage from './pages/AuthPage';
import MainApp  from './pages/MainApp';
import './App.css';

export const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

// ── API base — uses CRA proxy (package.json "proxy": "http://localhost:4000")
export const API = axios.create({ baseURL: '/api' });
API.interceptors.request.use(cfg => {
  const t = localStorage.getItem('rsx_token');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export default function App() {
  const [user,  setUser]  = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('rsx_token');
    if (!token) { setReady(true); return; }
    API.get('/auth/verify')
      .then(r => setUser(r.data.user))
      .catch(() => localStorage.removeItem('rsx_token'))
      .finally(() => setReady(true));
  }, []);

  const login  = (u, t) => { localStorage.setItem('rsx_token', t); setUser(u); };
  const logout = ()     => { localStorage.removeItem('rsx_token'); setUser(null); };

  if (!ready) return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',flexDirection:'column',gap:16}}>
      <div className="spinner"/>
      <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:11,color:'#2a6496',letterSpacing:'0.2em'}}>ROADSENTINEL X</span>
    </div>
  );

  return (
    <AuthCtx.Provider value={{ user, login, logout }}>
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={!user ? <AuthPage/> : <Navigate to="/" replace/>}/>
          <Route path="/*"   element={ user ? <MainApp/>  : <Navigate to="/auth" replace/>}/>
        </Routes>
      </BrowserRouter>
    </AuthCtx.Provider>
  );
}