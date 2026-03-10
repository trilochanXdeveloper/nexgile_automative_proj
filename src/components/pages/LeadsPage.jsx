import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Avatar, Badge, Modal, Field, fmtFull } from '../ui/shared';

function LeadsPage() {
  const { leads, setLeads, toast } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', phone:'', source:'Website', interest:'', status:'new', assigned:'James Wilson', notes:'', score:'70' });

  const filtered = leads.filter(l => filter==='all' || l.status===filter);
  const scoreColor = s => s>=80?'var(--green)':s>=65?'var(--accent)':'var(--red)';
  const statusMap = { new:'blue', contacted:'amber', qualified:'green', lost:'red' };

  const handleAdd = () => {
    if (!form.name || !form.email) { toast('Name and email are required','error'); return; }
    const nl = { id:`LD-${String(leads.length+1).padStart(3,'0')}`, ...form, score:Number(form.score), created:new Date().toISOString().slice(0,10) };
    setLeads(p=>[nl,...p]);
    setShowAdd(false);
    setForm({ name:'', email:'', phone:'', source:'Website', interest:'', status:'new', assigned:'James Wilson', notes:'', score:'70' });
    toast('New lead added!','success');
  };

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Lead Management</h2>
        <button className="btn btn-primary btn-sm" onClick={()=>setShowAdd(true)}><Icon name="plus" size={14}/>New Lead</button>
      </div>

      {/* Stats */}
      <div className="g4" style={{ marginBottom:20 }}>
        {[
          { label:'Total Leads', val:leads.length, color:'var(--accent)' },
          { label:'New', val:leads.filter(l=>l.status==='new').length, color:'var(--blue)' },
          { label:'Qualified', val:leads.filter(l=>l.status==='qualified').length, color:'var(--green)' },
          { label:'Avg Score', val:Math.round(leads.reduce((a,l)=>a+l.score,0)/leads.length), color:'var(--purple)' },
        ].map((s,i)=>(
          <div key={i} className="card" style={{ padding:'14px 18px', borderLeft:`3px solid ${s.color}` }}>
            <div style={{ fontSize:24, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {['all','new','contacted','qualified','lost'].map(s=><button key={s} className={`tab ${filter===s?'active':''}`} onClick={()=>setFilter(s)}>{s.charAt(0).toUpperCase()+s.slice(1)}</button>)}
      </div>

      <div className="card" style={{ padding:0 }}>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Lead</th><th>Contact</th><th>Source</th><th>Interest</th><th>Score</th><th>Status</th><th>Assigned</th><th>Created</th><th></th></tr></thead>
            <tbody>
              {filtered.map(l=>(
                <tr key={l.id}>
                  <td><div style={{ fontWeight:600 }}>{l.name}</div><div style={{ fontSize:11.5, color:'var(--t3)' }}>{l.id}</div></td>
                  <td><div style={{ fontSize:13 }}>{l.email}</div><div style={{ fontSize:12, color:'var(--t3)' }}>{l.phone}</div></td>
                  <td><Badge type="gray">{l.source}</Badge></td>
                  <td style={{ fontSize:13, color:'var(--t2)' }}>{l.interest}</td>
                  <td>
                    <div style={{ fontSize:20, fontWeight:800, fontFamily:'var(--fd)', color:scoreColor(l.score) }}>{l.score}</div>
                    <div className="prog-bar" style={{ width:50, marginTop:3 }}>
                      <div className="prog-fill" style={{ width:`${l.score}%`, background:scoreColor(l.score) }}/>
                    </div>
                  </td>
                  <td><Badge type={statusMap[l.status]||'gray'}>{l.status}</Badge></td>
                  <td style={{ fontSize:13, color:'var(--t2)' }}>{l.assigned}</td>
                  <td style={{ fontSize:12, color:'var(--t3)' }}>{l.created}</td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>setSelected(l)}><Icon name="eye" size={13}/></button>
                      <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>{setLeads(p=>p.map(x=>x.id===l.id?{...x,status:'contacted'}:x));toast(`${l.name} marked as contacted`,'success');}}><Icon name="phone" size={13}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Lead Modal */}
      {selected && (
        <Modal title={`Lead: ${selected.name}`} onClose={()=>setSelected(null)}
          footer={<>
            <button className="btn btn-sec" onClick={()=>setSelected(null)}>Close</button>
            <button className="btn btn-primary" onClick={()=>{setLeads(p=>p.map(l=>l.id===selected.id?{...l,status:'qualified'}:l));toast('Lead qualified!','success');setSelected(null);}}>Mark Qualified</button>
          </>}>
          <div className="flex items-center gap-3" style={{ padding:'0 0 16px', borderBottom:'1px solid var(--border)' }}>
            <Avatar name={selected.name} size={52}/>
            <div>
              <div style={{ fontSize:19, fontWeight:700, fontFamily:'var(--fd)' }}>{selected.name}</div>
              <div style={{ fontSize:13, color:'var(--t2)' }}>{selected.email} • {selected.phone}</div>
            </div>
            <div style={{ marginLeft:'auto', textAlign:'center' }}>
              <div style={{ fontSize:32, fontWeight:800, fontFamily:'var(--fd)', color:scoreColor(selected.score) }}>{selected.score}</div>
              <div style={{ fontSize:12, color:'var(--t3)' }}>Lead Score</div>
            </div>
          </div>
          <div className="g2 mt-4">
            {[['Source',selected.source],['Interest',selected.interest],['Status',selected.status],['Assigned To',selected.assigned],['Created',selected.created]].map(([l,v])=>(
              <div key={l}><div style={{ fontSize:12, color:'var(--t3)', marginBottom:2 }}>{l}</div><div style={{ fontSize:14, fontWeight:500 }}>{v}</div></div>
            ))}
          </div>
          {selected.notes && <div style={{ background:'var(--bg3)', borderRadius:'var(--r)', padding:'12px 14px', marginTop:12, fontSize:13.5, color:'var(--t2)' }}>{selected.notes}</div>}
          <Field label="Add Follow-up Note"><textarea className="inp" placeholder="Enter follow-up notes…"/></Field>
          <Field label="Update Status"><select className="inp" defaultValue={selected.status} onChange={e=>setLeads(p=>p.map(l=>l.id===selected.id?{...l,status:e.target.value}:l))}><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="lost">Lost</option></select></Field>
        </Modal>
      )}

      {/* Add Lead Modal */}
      {showAdd && (
        <Modal title="New Lead" onClose={()=>setShowAdd(false)}
          footer={<><button className="btn btn-sec" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}><Icon name="plus" size={14}/>Add Lead</button></>}>
          <div className="g2">
            <Field label="Full Name *"><input className="inp" placeholder="John Smith" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/></Field>
            <Field label="Email *"><input className="inp" type="email" placeholder="john@email.com" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/></Field>
            <Field label="Phone"><input className="inp" placeholder="+1-555-0000" value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))}/></Field>
            <Field label="Lead Source"><select className="inp" value={form.source} onChange={e=>setForm(p=>({...p,source:e.target.value}))}><option>Website</option><option>Autotrader</option><option>Phone</option><option>Facebook</option><option>Referral</option><option>Walk-in</option></select></Field>
          </div>
          <Field label="Vehicle Interest"><input className="inp" placeholder="Toyota Camry 2024" value={form.interest} onChange={e=>setForm(p=>({...p,interest:e.target.value}))}/></Field>
          <div className="g2">
            <Field label="Assign To"><select className="inp" value={form.assigned} onChange={e=>setForm(p=>({...p,assigned:e.target.value}))}><option>James Wilson</option><option>Sarah Chen</option></select></Field>
            <Field label="Lead Score (0-100)"><input className="inp" type="number" min="0" max="100" value={form.score} onChange={e=>setForm(p=>({...p,score:e.target.value}))}/></Field>
          </div>
          <Field label="Notes"><textarea className="inp" placeholder="Initial notes about this lead…" value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))}/></Field>
        </Modal>
      )}
    </div>
  );
}


export default LeadsPage;
