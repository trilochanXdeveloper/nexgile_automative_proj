import { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Avatar } from '../ui/shared';
import { VEHICLES, CUSTOMERS, LEADS } from '../../data/mockData';

function Topbar({ title }) {
  const { user, logout, notifications, unread, markRead, markAllRead, toast } = useApp();
  const [showProfile, setShowProfile] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const profileRef = useRef();
  const notifRef = useRef();

  useEffect(() => {
    const close = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const handleSearch = (val) => {
    setSearch(val);
    if (!val.trim()) { setSearchResults([]); return; }
    const q = val.toLowerCase();
    const results = [
      ...VEHICLES.filter(v=>`${v.make} ${v.model} ${v.vin} ${v.id}`.toLowerCase().includes(q)).slice(0,3).map(v=>({ label:`${v.year} ${v.make} ${v.model}`, sub:v.id, type:'Vehicle' })),
      ...CUSTOMERS.filter(c=>c.name.toLowerCase().includes(q)||c.email.toLowerCase().includes(q)).slice(0,2).map(c=>({ label:c.name, sub:c.email, type:'Customer' })),
      ...LEADS.filter(l=>l.name.toLowerCase().includes(q)).slice(0,2).map(l=>({ label:l.name, sub:l.interest, type:'Lead' })),
    ];
    setSearchResults(results);
  };

  const notifColor = { info:'var(--blue)', success:'var(--green)', warning:'var(--accent)', error:'var(--red)' };
  const notifIcon = { info:'info', success:'check', warning:'warn', error:'x' };

  return (
    <div className="topbar">
      <span className="topbar-title">{title}</span>
      <div className="search-wrap">
        <span className="search-icon"><Icon name="search" size={15}/></span>
        <input className="search-input" placeholder="Search vehicles, customers, leads…" value={search} onChange={e=>handleSearch(e.target.value)} onBlur={()=>setTimeout(()=>setSearchResults([]),200)}/>
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((r,i) => (
              <div key={i} className="search-result-item" onClick={()=>{setSearch('');setSearchResults([]);}}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13.5, fontWeight:500 }}>{r.label}</div>
                  <div style={{ fontSize:12, color:'var(--t3)' }}>{r.sub}</div>
                </div>
                <span className="search-result-type">{r.type}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button className="icon-btn" onClick={()=>{setShowNotif(p=>!p);setShowProfile(false);}}>
          <Icon name="bell" size={17}/>
          {unread > 0 && <span className="notif-dot pulse"/>}
        </button>
        {showNotif && (
          <div className="dropdown notif-dropdown">
            <div className="dropdown-header flex justify-between items-center">
              <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15 }}>Notifications</span>
              <button className="btn btn-ghost btn-sm" style={{ fontSize:12, padding:'4px 8px' }} onClick={markAllRead}>Mark all read</button>
            </div>
            <div style={{ maxHeight:360, overflowY:'auto' }}>
              {notifications.map(n => (
                <div key={n.id} className={`notif-item ${!n.read?'unread':''}`} onClick={()=>markRead(n.id)}>
                  <div className="notif-icon" style={{ background:`${notifColor[n.type]}22` }}>
                    <Icon name={notifIcon[n.type]} size={15} color={notifColor[n.type]}/>
                  </div>
                  <div style={{ flex:1 }}>
                    <div className="notif-title">{n.title}</div>
                    <div className="notif-msg">{n.msg}</div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                  {!n.read && <div style={{ width:7, height:7, background:'var(--accent)', borderRadius:'50%', marginTop:4, flexShrink:0 }}/>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="relative" ref={profileRef}>
        <button className="flex items-center gap-2" style={{ background:'none', border:'none', cursor:'pointer', padding:'4px 8px', borderRadius:10, transition:'var(--tr)' }} onClick={()=>{setShowProfile(p=>!p);setShowNotif(false);}}>
          <Avatar name={user?.avatar||user?.name||'U'} size={32}/>
          <div style={{ textAlign:'left' }}>
            <div style={{ fontSize:13, fontWeight:600, color:'var(--t1)', lineHeight:1.2 }}>{user?.name}</div>
            <div style={{ fontSize:11, color:'var(--t3)', lineHeight:1.2, textTransform:'capitalize' }}>{user?.role?.replace('_',' ')}</div>
          </div>
        </button>
        {showProfile && (
          <div className="dropdown profile-dropdown">
            <div className="dropdown-header">
              <div style={{ fontSize:13.5, fontWeight:600 }}>{user?.name}</div>
              <div style={{ fontSize:12, color:'var(--t3)' }}>{user?.email}</div>
              <div style={{ fontSize:11.5, color:'var(--accent)', marginTop:2, textTransform:'capitalize' }}>{user?.role?.replace('_',' ')}</div>
            </div>
            <button className="dropdown-item"><Icon name="user" size={15}/>My Profile</button>
            <button className="dropdown-item"><Icon name="settings" size={15}/>Settings</button>
            <button className="dropdown-item"><Icon name="award" size={15}/>My Performance</button>
            <div className="dropdown-divider"/>
            <button className="dropdown-item danger" onClick={()=>{logout();toast('Logged out successfully','info');}}><Icon name="logout" size={15}/>Sign Out</button>
          </div>
        )}
      </div>
    </div>
  );
}


export default Topbar;
