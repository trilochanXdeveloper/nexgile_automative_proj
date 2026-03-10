import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Avatar, Badge, Field, fmt, fmtFull } from '../ui/shared';
import { ROLES } from '../../data/mockData';

function SettingsPage() {
  const { user, users, toast } = useApp();
  const [tab, setTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({ name:user?.name||'', email:user?.email||'', phone:user?.phone||'', dept:user?.dept||'' });

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Settings</h2>
      </div>
      <div className="tabs">
        {['profile','users','system','notifications_settings','integrations'].map(t=><button key={t} className={`tab ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t.replace('_',' ').replace(/\b\w/g,c=>c.toUpperCase())}</button>)}
      </div>

      {tab === 'profile' && (
        <div className="g2">
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:16 }}>My Profile</div>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div style={{ display:'flex', justifyContent:'center', marginBottom:8 }}>
                <div style={{ position:'relative' }}>
                  <Avatar name={user?.avatar||user?.name||'U'} size={72}/>
                  <button className="btn btn-sec btn-sm" style={{ position:'absolute', bottom:-4, right:-4, padding:'4px 8px', fontSize:11 }} onClick={()=>toast('Photo upload coming soon','info')}>Edit</button>
                </div>
              </div>
              <Field label="Full Name"><input className="inp" value={profileForm.name} onChange={e=>setProfileForm(p=>({...p,name:e.target.value}))}/></Field>
              <Field label="Email"><input className="inp" type="email" value={profileForm.email} onChange={e=>setProfileForm(p=>({...p,email:e.target.value}))}/></Field>
              <Field label="Phone"><input className="inp" value={profileForm.phone} onChange={e=>setProfileForm(p=>({...p,phone:e.target.value}))}/></Field>
              <Field label="Department"><input className="inp" value={profileForm.dept} onChange={e=>setProfileForm(p=>({...p,dept:e.target.value}))}/></Field>
              <Field label="Role"><input className="inp" value={user?.role?.replace('_',' ')} disabled style={{ opacity:0.5, cursor:'not-allowed' }}/></Field>
              <button className="btn btn-primary" style={{ justifyContent:'center' }} onClick={()=>toast('Profile updated successfully!','success')}><Icon name="check" size={14}/>Save Changes</button>
            </div>
          </div>
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:16 }}>Change Password</div>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <Field label="Current Password"><input className="inp" type="password" placeholder="••••••••"/></Field>
              <Field label="New Password"><input className="inp" type="password" placeholder="••••••••"/></Field>
              <Field label="Confirm New Password"><input className="inp" type="password" placeholder="••••••••"/></Field>
              <button className="btn btn-sec" style={{ justifyContent:'center' }} onClick={()=>toast('Password updated!','success')}><Icon name="lock" size={14}/>Update Password</button>
            </div>
            <div className="divider"/>
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:14, marginBottom:12 }}>Preferences</div>
            {[['Email notifications for new leads','true'],['SMS alerts for deal milestones','true'],['Daily performance digest','false'],['Weekly report email','true']].map(([l,def])=>(
              <div key={l} className="flex items-center justify-between" style={{ padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:13.5 }}>{l}</span>
                <div style={{ width:36, height:20, background:def==='true'?'var(--green)':'var(--bg5)', borderRadius:10, position:'relative', cursor:'pointer' }} onClick={()=>toast('Preference saved','info')}>
                  <div style={{ width:14, height:14, background:'white', borderRadius:50, position:'absolute', top:3, left:def==='true'?18:3, transition:'left 0.2s' }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'users' && user?.role === ROLES.ADMIN && (
        <div className="card" style={{ padding:0 }}>
          <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontFamily:'var(--fd)', fontWeight:700 }}>System Users ({users.length})</span>
            <button className="btn btn-primary btn-sm"><Icon name="plus" size={13}/>Add User</button>
          </div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Department</th><th>Phone</th><th>Joined</th><th>Status</th></tr></thead>
              <tbody>
                {users.map(u=>(
                  <tr key={u.id}>
                    <td><div className="flex items-center gap-2"><Avatar name={u.avatar} size={28}/><span style={{ fontWeight:600 }}>{u.name}</span></div></td>
                    <td style={{ fontSize:13, color:'var(--t2)' }}>{u.email}</td>
                    <td><Badge type={u.role===ROLES.ADMIN?'red':u.role===ROLES.SALES_MGR?'amber':'blue'}>{u.role?.replace('_',' ')}</Badge></td>
                    <td style={{ fontSize:13, color:'var(--t2)' }}>{u.dept}</td>
                    <td style={{ fontSize:12.5, color:'var(--t2)' }}>{u.phone}</td>
                    <td style={{ fontSize:12, color:'var(--t3)' }}>{u.joined}</td>
                    <td><Badge type="green">Active</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'system' && (
        <div className="g2">
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Dealership Info</div>
            {[['Dealership Name','Nexgile Automotive Group'],['DMS Version','2.0.1'],['Timezone','Central Time (CT)'],['Currency','USD ($)'],['Business Hours','Mon-Sat: 8am-8pm, Sun: 10am-6pm'],['Main Phone','+1-555-NEXGILE'],['Website','www.nexgile.com']].map(([l,v])=>(
              <div key={l} className="flex justify-between items-center" style={{ padding:'9px 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:13, color:'var(--t2)' }}>{l}</span>
                <span style={{ fontSize:13.5, fontWeight:500 }}>{v}</span>
              </div>
            ))}
            <button className="btn btn-primary btn-sm mt-4" onClick={()=>toast('Settings saved!','success')}>Save Settings</button>
          </div>
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>System Features</div>
            {[['Vehicle Appraisal (KBB)','Active'],['Digital Credit Decisioning','Active'],['Electronic Doc Signing','Active'],['SMS Notifications','Active'],['Email Marketing','Active'],['Trade-In Calculator','Active'],['Multi-Lender Portal','Active'],['Service Scheduling','Active']].map(([f,s])=>(
              <div key={f} className="flex justify-between items-center" style={{ padding:'9px 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:13.5 }}>{f}</span>
                <Badge type="green">{s}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'notifications_settings' && (
        <div className="card">
          <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:16 }}>Notification Preferences</div>
          {[
            { section:'Sales', items:['New lead assigned','Lead status change','Deal stage advance','Deal closed','Credit application update'] },
            { section:'Service', items:['New RO created','Parts arrived','RO completed','Service overdue alert'] },
            { section:'Inventory', items:['Low stock alert','New vehicle arrival','Vehicle sold','Price change'] },
            { section:'System', items:['Daily digest','Weekly report','System maintenance','Login from new device'] },
          ].map(({ section, items }) => (
            <div key={section} style={{ marginBottom:20 }}>
              <div style={{ fontWeight:600, fontSize:13.5, color:'var(--accent)', marginBottom:10, fontFamily:'var(--fd)' }}>{section}</div>
              {items.map(item=>(
                <div key={item} className="flex items-center justify-between" style={{ padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ fontSize:13.5 }}>{item}</span>
                  <div className="flex gap-2">
                    {['Email','SMS','In-App'].map(ch=>(
                      <label key={ch} className="flex items-center gap-1" style={{ fontSize:12, color:'var(--t2)', cursor:'pointer' }}>
                        <input type="checkbox" defaultChecked={ch==='In-App'} style={{ accentColor:'var(--accent)' }}/>{ch}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
          <button className="btn btn-primary" onClick={()=>toast('Notification preferences saved!','success')}>Save Preferences</button>
        </div>
      )}

      {tab === 'integrations' && (
        <div className="g2">
          {[
            { name:'Autotrader', desc:'Sync inventory listings and leads', status:'connected', color:'var(--green)' },
            { name:'KBB (Kelley Blue Book)', desc:'Real-time vehicle valuations', status:'connected', color:'var(--green)' },
            { name:'Cars.com', desc:'Inventory distribution platform', status:'connected', color:'var(--green)' },
            { name:'Reynolds & Reynolds', desc:'DMS integration', status:'connected', color:'var(--green)' },
            { name:'RouteOne', desc:'Credit application portal', status:'connected', color:'var(--green)' },
            { name:'DealerSocket', desc:'CRM integration', status:'disconnected', color:'var(--red)' },
            { name:'Dealertrack', desc:'F&I and compliance tools', status:'connected', color:'var(--green)' },
            { name:'Google Analytics', desc:'Website traffic tracking', status:'disconnected', color:'var(--red)' },
          ].map(i=>(
            <div key={i.name} className="card flex items-center gap-3" style={{ padding:'14px 18px' }}>
              <div style={{ width:42, height:42, background:'var(--bg4)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>🔌</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:14 }}>{i.name}</div>
                <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:2 }}>{i.desc}</div>
              </div>
              <div>
                <Badge type={i.status==='connected'?'green':'red'}>{i.status}</Badge>
                <div style={{ marginTop:6 }}>
                  <button className="btn btn-sec btn-sm" style={{ fontSize:11, padding:'4px 10px' }} onClick={()=>toast(`${i.name} ${i.status==='connected'?'disconnected':'connected'}!`,i.status==='connected'?'info':'success')}>{i.status==='connected'?'Disconnect':'Connect'}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


export default SettingsPage;
