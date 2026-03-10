import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Field } from '../ui/shared';
import { ROLES } from '../../data/mockData';

function RegisterPage({ onSwitch }) {
  const { register, toast } = useApp();
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'', role:ROLES.SALES_REP, dept:'Sales', phone:'' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRegister = async () => {
    setError('');
    if (!form.name || !form.email || !form.password) { setError('All fields are required'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    await new Promise(r=>setTimeout(r,900));
    const res = register(form);
    setLoading(false);
    if (!res.ok) setError(res.error);
    else { setSuccess(true); toast('Account created! You can now sign in.','success'); }
  };

  if (success) return (
    <div className="auth-page">
      <div className="auth-bg"/>
      <div className="auth-card" style={{ textAlign:'center' }}>
        <div style={{ fontSize:52, marginBottom:16 }}>✅</div>
        <h2 className="auth-title">Account Created!</h2>
        <p style={{ color:'var(--t2)', marginBottom:24, fontSize:14 }}>Your account has been created successfully. Sign in to access the portal.</p>
        <button className="btn btn-primary w-full" style={{ justifyContent:'center' }} onClick={onSwitch}>Go to Sign In</button>
      </div>
    </div>
  );

  return (
    <div className="auth-page">
      <div className="auth-bg"/>
      <div className="auth-card" style={{ maxWidth:500 }}>
        <div className="auth-logo">
          <div className="logo-icon" style={{ width:44, height:44, fontSize:20 }}>N</div>
          <div style={{ fontFamily:'var(--fd)', fontWeight:800, fontSize:22 }}>Nexgile <span style={{ color:'var(--accent)' }}>DMS</span></div>
        </div>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-sub">Join the Nexgile dealership platform</p>
        <div style={{ display:'flex', flexDirection:'column', gap:13 }}>
          <div className="g2">
            <Field label="Full Name *"><input className="inp" placeholder="John Smith" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/></Field>
            <Field label="Phone"><input className="inp" placeholder="+1-555-0000" value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))}/></Field>
          </div>
          <Field label="Email Address *"><input className="inp" type="email" placeholder="john@nexgile.com" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/></Field>
          <div className="g2">
            <Field label="Role">
              <select className="inp" value={form.role} onChange={e=>setForm(p=>({...p,role:e.target.value}))}>
                <option value={ROLES.SALES_REP}>Sales Representative</option>
                <option value={ROLES.SALES_MGR}>Sales Manager</option>
                <option value={ROLES.SERVICE}>Service Advisor</option>
                <option value={ROLES.FINANCE}>Finance Manager</option>
                <option value={ROLES.PARTS}>Parts Manager</option>
              </select>
            </Field>
            <Field label="Department"><input className="inp" placeholder="Sales" value={form.dept} onChange={e=>setForm(p=>({...p,dept:e.target.value}))}/></Field>
          </div>
          <div className="g2">
            <Field label="Password *"><input className="inp" type="password" placeholder="Min. 6 chars" value={form.password} onChange={e=>setForm(p=>({...p,password:e.target.value}))}/></Field>
            <Field label="Confirm Password *"><input className="inp" type="password" placeholder="Repeat password" value={form.confirm} onChange={e=>setForm(p=>({...p,confirm:e.target.value}))}/></Field>
          </div>
          {error && <div style={{ background:'var(--rdim)', border:'1px solid rgba(239,68,68,0.2)', borderRadius:8, padding:'10px 12px', fontSize:13.5, color:'var(--red)', display:'flex', alignItems:'center', gap:8 }}><Icon name="warn" size={14} color="var(--red)"/>{error}</div>}
          <button className="btn btn-primary" style={{ justifyContent:'center', padding:'12px', fontSize:15 }} onClick={handleRegister} disabled={loading}>
            {loading ? <><div style={{ width:18, height:18, border:'2px solid rgba(0,0,0,0.3)', borderTop:'2px solid #000', borderRadius:'50%', animation:'spin 0.7s linear infinite' }}/> Creating Account…</> : <><Icon name="user" size={16}/>Create Account</>}
          </button>
          <div style={{ textAlign:'center', fontSize:13.5, color:'var(--t2)' }}>Already have an account? <span className="auth-link" onClick={onSwitch}>Sign In</span></div>
        </div>
      </div>
    </div>
  );
}


export default RegisterPage;
