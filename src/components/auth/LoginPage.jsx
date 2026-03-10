import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Field } from '../ui/shared';

function LoginPage({ onSwitch }) {
  const { login, toast } = useApp();
  const [form, setForm] = useState({ email:'', password:'' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');
    if (!form.email || !form.password) { setError('Please enter email and password'); return; }
    setLoading(true);
    await new Promise(r=>setTimeout(r,800));
    const res = login(form.email, form.password);
    setLoading(false);
    if (!res.ok) setError(res.error);
    else toast('Welcome back!','success');
  };

  return (
    <div className="auth-page">
      <div className="auth-bg"/>
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-icon" style={{ width:44, height:44, fontSize:20 }}>N</div>
          <div style={{ fontFamily:'var(--fd)', fontWeight:800, fontSize:22 }}>Nexgile <span style={{ color:'var(--accent)' }}>DMS</span></div>
        </div>
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-sub">Sign in to your dealership portal</p>
        <div className="auth-form">
          <Field label="Email Address">
            <div style={{ position:'relative' }}>
              <span style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--t3)' }}><Icon name="mail" size={15}/></span>
              <input className="inp" style={{ paddingLeft:36 }} type="email" placeholder="you@nexgile.com" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))} onKeyDown={e=>e.key==='Enter'&&handleLogin()}/>
            </div>
          </Field>
          <Field label="Password">
            <div style={{ position:'relative' }}>
              <span style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'var(--t3)' }}><Icon name="lock" size={15}/></span>
              <input className="inp" style={{ paddingLeft:36 }} type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm(p=>({...p,password:e.target.value}))} onKeyDown={e=>e.key==='Enter'&&handleLogin()}/>
            </div>
          </Field>
          {error && <div style={{ background:'var(--rdim)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:8, padding:'10px 12px', fontSize:13.5, color:'var(--red)', display:'flex', alignItems:'center', gap:8 }}><Icon name="warn" size={14} color="var(--red)"/>{error}</div>}
          <button className="btn btn-primary" style={{ justifyContent:'center', padding:'12px', fontSize:15 }} onClick={handleLogin} disabled={loading}>
            {loading ? <><div style={{ width:18, height:18, border:'2px solid rgba(0,0,0,0.3)', borderTop:'2px solid #000', borderRadius:'50%', animation:'spin 0.7s linear infinite' }}/> Signing in…</> : <><Icon name="check" size={16}/>Sign In</>}
          </button>
        </div>
        <div style={{ textAlign:'center', marginTop:20, fontSize:13.5, color:'var(--t2)' }}>
          Don't have an account? <span className="auth-link" onClick={onSwitch}>Create Account</span>
        </div>
        <div className="demo-creds">
          <strong>Demo Credentials:</strong><br/>
          Admin: admin@nexgile.com / admin123<br/>
          Sales Mgr: sales@nexgile.com / sales123<br/>
          Service: service@nexgile.com / service123<br/>
          Finance: finance@nexgile.com / finance123
        </div>
      </div>
    </div>
  );
}


export default LoginPage;
