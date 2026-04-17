import React, { useState, useEffect, useRef } from 'react';
import { useAuth, API } from '../App';
import { INDIA_STATES, INTERESTS } from '../data/india';
import './AuthPage.css';

export default function AuthPage() {
  const { login } = useAuth();
  const [mode, setMode]   = useState('login');
  const [step, setStep]   = useState(1);
  const [loading, setLoading] = useState(false);
  const [err, setErr]     = useState('');
  const [ok, setOk]       = useState('');
  const [uAvail, setUAvail] = useState(null);
  const [checking, setChecking] = useState(false);
  const [showPw, setShowPw]   = useState(false);
  const timer = useRef(null);

  const [f, setF] = useState({ username:'', password:'', displayName:'', email:'', city:'', state:'', interests:[] });
  const upd = (k,v) => setF(p => ({...p,[k]:v}));

  // username availability
  useEffect(() => {
    if (mode !== 'register' || f.username.length < 3) { setUAvail(null); return; }
    clearTimeout(timer.current);
    setChecking(true);
    timer.current = setTimeout(async () => {
      try {
        const r = await API.get(`/auth/check/${f.username}`);
        setUAvail(r.data.available);
      } catch { setUAvail(null); }
      finally { setChecking(false); }
    }, 500);
  }, [f.username, mode]);

  const toggleInt = i => setF(p => ({ ...p, interests: p.interests.includes(i) ? p.interests.filter(x=>x!==i) : [...p.interests,i] }));

  const handleLogin = async e => {
    e.preventDefault(); setErr(''); setLoading(true);
    try {
      const r = await API.post('/auth/login', { username: f.username, password: f.password });
      login(r.data.user, r.data.token);
    } catch(e) { setErr(e.response?.data?.error || 'Login failed'); }
    finally { setLoading(false); }
  };

  const handleReg1 = e => {
    e.preventDefault();
    if (!f.username || !f.password || !f.displayName) { setErr('Fill all fields'); return; }
    if (f.password.length < 6) { setErr('Password needs 6+ chars'); return; }
    if (uAvail === false) { setErr('Username taken'); return; }
    setErr(''); setStep(2);
  };

  const handleReg2 = async e => {
    e.preventDefault(); setErr(''); setLoading(true);
    try {
      const r = await API.post('/auth/register', f);
      setOk(`Welcome ${r.data.user.displayName}! 🚀`);
      setTimeout(() => login(r.data.user, r.data.token), 900);
    } catch(e) { setErr(e.response?.data?.error || 'Registration failed'); }
    finally { setLoading(false); }
  };

  const pw = f.password.length;

  return (
    <div className="auth-root">
      <div className="auth-bg">
        <div className="auth-grid"/>
        <div className="orb o1"/><div className="orb o2"/><div className="orb o3"/>
        {[...Array(28)].map((_,i)=>(
          <div key={i} className="dot" style={{'--dx':`${Math.random()*100}%`,'--dy':`${Math.random()*100}%`,'--dd':`${Math.random()*3}s`}}/>
        ))}
      </div>

      <div className="auth-card">
        <div className="auth-logo-row">
          <span className="logo-hex">⬡</span>
          <span className="logo-word">ROADSENTINEL</span>
          <span className="logo-x">X</span>
        </div>
        <div className="auth-sub">Smarter than maps. Safer than navigation.</div>

        <div className="toggle-row">
          <button className={`tog ${mode==='login'?'on':''}`} onClick={()=>{setMode('login');setStep(1);setErr('')}}>Sign In</button>
          <button className={`tog ${mode==='register'?'on':''}`} onClick={()=>{setMode('register');setStep(1);setErr('')}}>Create Account</button>
        </div>

        {mode==='login' && <div className="demo-bar">🔑 Demo: <code>karthik_rs</code> / <code>demo123</code></div>}

        {err && <div className="msg err">⚠️ {err}</div>}
        {ok  && <div className="msg suc">✅ {ok}</div>}

        {/* LOGIN */}
        {mode==='login' && (
          <form className="aform stagger" onSubmit={handleLogin}>
            <div className="fld">
              <label>USERNAME</label>
              <div className="iw">
                <span className="ii">@</span>
                <input className="input-base ai" type="text" placeholder="your_username" value={f.username} onChange={e=>upd('username',e.target.value)} autoFocus/>
              </div>
            </div>
            <div className="fld">
              <label>PASSWORD</label>
              <div className="iw">
                <span className="ii">🔒</span>
                <input className="input-base ai" type={showPw?'text':'password'} placeholder="••••••••" value={f.password} onChange={e=>upd('password',e.target.value)}/>
                <button type="button" className="eye" onClick={()=>setShowPw(s=>!s)}>{showPw?'🙈':'👁️'}</button>
              </div>
            </div>
            <button type="submit" className="btn-glow sub" disabled={loading}>
              {loading?<span className="spinner sm"/>:"LET'S GO →"}
            </button>
          </form>
        )}

        {/* REGISTER STEP 1 */}
        {mode==='register' && step===1 && (
          <form className="aform stagger" onSubmit={handleReg1}>
            <div className="steps">
              <div className="stp on">1</div><div className="sline"/><div className="stp">2</div>
              <span className="slabel">Identity & Security</span>
            </div>
            <div className="fld">
              <label>DISPLAY NAME</label>
              <input className="input-base ai plain" type="text" placeholder="What should we call you?" value={f.displayName} onChange={e=>upd('displayName',e.target.value)}/>
            </div>
            <div className="fld">
              <label>USERNAME <small>(your unique @handle)</small></label>
              <div className="iw">
                <span className="ii">@</span>
                <input className={`input-base ai ${uAvail===true?'ok':uAvail===false?'bad':''}`} type="text" placeholder="cool_handle" value={f.username} onChange={e=>upd('username',e.target.value.replace(/[^a-zA-Z0-9_]/g,'').slice(0,20))}/>
                <span className="ustat">{checking?'⏳':uAvail===true?'✅':uAvail===false?'❌':''}</span>
              </div>
              {uAvail===false&&<div className="fmsg bad">Taken — try another</div>}
              {uAvail===true&&<div className="fmsg ok">Available!</div>}
            </div>
            <div className="fld">
              <label>PASSWORD</label>
              <div className="iw">
                <span className="ii">🔒</span>
                <input className="input-base ai" type={showPw?'text':'password'} placeholder="Min 6 characters" value={f.password} onChange={e=>upd('password',e.target.value)}/>
                <button type="button" className="eye" onClick={()=>setShowPw(s=>!s)}>{showPw?'🙈':'👁️'}</button>
              </div>
              <div className="pwbar">
                {[1,2,3,4].map(n=><div key={n} className={`pwseg ${pw>=n*3?'on':''}`} style={{'--pc':pw>=12?'#10b981':pw>=8?'#eab308':'#ef4444'}}/>)}
                <span>{pw>=12?'Strong 💪':pw>=8?'OK 👍':pw>=6?'Weak':''}</span>
              </div>
            </div>
            <button type="submit" className="btn-glow sub">NEXT →</button>
          </form>
        )}

        {/* REGISTER STEP 2 */}
        {mode==='register' && step===2 && (
          <form className="aform stagger" onSubmit={handleReg2}>
            <div className="steps">
              <div className="stp done">✓</div><div className="sline on"/><div className="stp on">2</div>
              <span className="slabel">Your Vibe</span>
            </div>
            <div className="frow">
              <div className="fld">
                <label>CITY</label>
                <input className="input-base ai plain" type="text" placeholder="Chennai" value={f.city} onChange={e=>upd('city',e.target.value)}/>
              </div>
              <div className="fld">
                <label>STATE</label>
                <select className="input-base ai plain" value={f.state} onChange={e=>upd('state',e.target.value)}>
                  <option value="">Select</option>
                  {INDIA_STATES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="fld">
              <label>EMAIL <small>(optional)</small></label>
              <input className="input-base ai plain" type="email" placeholder="you@example.com" value={f.email} onChange={e=>upd('email',e.target.value)}/>
            </div>
            <div className="fld">
              <label>INTERESTS <small>(pick your vibe)</small></label>
              <div className="int-grid">
                {INTERESTS.map(i=>(
                  <button type="button" key={i} className={`int-chip ${f.interests.includes(i)?'on':''}`} onClick={()=>toggleInt(i)}>
                    {{'cycling':'🚴','travel':'✈️','reading':'📚','hiking':'🥾','photography':'📸','music':'🎵','food':'🍜','tech':'💻','fitness':'💪','gaming':'🎮'}[i]} {i}
                  </button>
                ))}
              </div>
            </div>
            <div className="brow">
              <button type="button" className="btn-ghost back-btn" onClick={()=>setStep(1)}>← Back</button>
              <button type="submit" className="btn-glow sub f1" disabled={loading}>
                {loading?<span className="spinner sm"/>:'CREATE ACCOUNT 🚀'}
              </button>
            </div>
          </form>
        )}

        <div className="auth-footer">
          <span>🛡️ Encrypted</span><span>🇮🇳 Made for Bharat</span><span>ZYNTAX · PS56</span>
        </div>
      </div>
    </div>
  );
}