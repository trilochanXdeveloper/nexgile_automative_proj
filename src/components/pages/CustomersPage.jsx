import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Avatar, Badge, Modal, Field, fmt, fmtFull } from '../ui/shared';

function CustomersPage() {
  const { customers, setCustomers, toast } = useApp();
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name:'', email:'', phone:'', city:'', type:'prospect', source:'Web', creditScore:'', notes:'' });

  const filtered = customers.filter(c=>!search||`${c.name} ${c.email} ${c.phone} ${c.city}`.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = () => {
    if (!form.name || !form.email) { toast('Name and email required','error'); return; }
    setCustomers(p=>[...p,{ id:`C-${String(p.length+1).padStart(3,'0')}`, ...form, creditScore:Number(form.creditScore||0), lastContact:'Today', totalSpend:0, status:'active', vehicles:[] }]);
    setShowAdd(false);
    toast('Customer added!','success');
  };

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Customer Management</h2>
        <button className="btn btn-primary btn-sm" onClick={()=>setShowAdd(true)}><Icon name="plus" size={14}/>Add Customer</button>
      </div>
      <div className="g4" style={{ marginBottom:20 }}>
        {[
          { label:'Total Customers', val:customers.length, color:'var(--accent)' },
          { label:'Buyers', val:customers.filter(c=>c.type==='buyer').length, color:'var(--green)' },
          { label:'Prospects', val:customers.filter(c=>c.type==='prospect').length, color:'var(--blue)' },
          { label:'Total Revenue', val:fmt(customers.reduce((a,c)=>a+c.totalSpend,0)), color:'var(--purple)' },
        ].map((s,i)=>(
          <div key={i} className="card" style={{ padding:'14px 18px', borderLeft:`3px solid ${s.color}` }}>
            <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding:0 }}>
        <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)' }}>
          <div className="search-wrap" style={{ maxWidth:360 }}>
            <span className="search-icon"><Icon name="search" size={14}/></span>
            <input className="search-input" placeholder="Search customers…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Customer</th><th>Contact</th><th>Location</th><th>Type</th><th>Source</th><th>Credit Score</th><th>Total Spend</th><th>Last Contact</th><th></th></tr></thead>
            <tbody>
              {filtered.map(c=>(
                <tr key={c.id} style={{ cursor:'pointer' }}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Avatar name={c.name} size={30}/>
                      <div><div style={{ fontWeight:600 }}>{c.name}</div><div style={{ fontSize:11.5, color:'var(--t3)' }}>{c.id}</div></div>
                    </div>
                  </td>
                  <td><div style={{ fontSize:13 }}>{c.email}</div><div style={{ fontSize:12, color:'var(--t3)' }}>{c.phone}</div></td>
                  <td style={{ fontSize:13, color:'var(--t2)' }}>{c.city}</td>
                  <td><Badge type={c.type==='buyer'?'green':'blue'}>{c.type}</Badge></td>
                  <td><Badge type="gray">{c.source}</Badge></td>
                  <td>
                    <span style={{ fontWeight:700, color:c.creditScore>=740?'var(--green)':c.creditScore>=680?'var(--accent)':'var(--red)', fontFamily:'var(--fd)' }}>{c.creditScore||'—'}</span>
                  </td>
                  <td style={{ fontWeight:600, color:'var(--accent)' }}>{c.totalSpend>0?fmtFull(c.totalSpend):'—'}</td>
                  <td style={{ fontSize:12.5, color:'var(--t2)' }}>{c.lastContact}</td>
                  <td>
                    <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>setSelected(c)}><Icon name="eye" size={13}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {selected && (
        <Modal title={`Customer: ${selected.name}`} onClose={()=>setSelected(null)}
          footer={<><button className="btn btn-sec" onClick={()=>setSelected(null)}>Close</button><button className="btn btn-primary" onClick={()=>{toast(`Contact logged for ${selected.name}`,'success');setSelected(null);}}>Log Contact</button></>}>
          <div className="flex items-center gap-3" style={{ padding:'0 0 16px', borderBottom:'1px solid var(--border)' }}>
            <Avatar name={selected.name} size={56}/>
            <div>
              <div style={{ fontFamily:'var(--fd)', fontWeight:800, fontSize:18 }}>{selected.name}</div>
              <div style={{ fontSize:13, color:'var(--t2)' }}>{selected.email}</div>
              <div style={{ fontSize:13, color:'var(--t2)' }}>{selected.phone} • {selected.city}</div>
            </div>
            <div style={{ marginLeft:'auto', textAlign:'center' }}>
              <Badge type={selected.type==='buyer'?'green':'blue'}>{selected.type}</Badge>
            </div>
          </div>
          <div className="g2 mt-4">
            {[['Source',selected.source],['Credit Score',selected.creditScore||'N/A'],['Total Spend',selected.totalSpend?fmtFull(selected.totalSpend):'—'],['Last Contact',selected.lastContact]].map(([l,v])=>(
              <div key={l}><div style={{ fontSize:11.5, color:'var(--t3)', marginBottom:2 }}>{l}</div><div style={{ fontSize:14, fontWeight:600 }}>{v}</div></div>
            ))}
          </div>
          {selected.vehicles?.length > 0 && (
            <div><div style={{ fontSize:12.5, color:'var(--t3)', marginBottom:6 }}>Vehicles Purchased</div><div className="flex gap-2" style={{ flexWrap:'wrap' }}>{selected.vehicles.map(v=><Badge key={v} type="blue">{v}</Badge>)}</div></div>
          )}
          <Field label="Add Note"><textarea className="inp" placeholder="Enter note about this customer…"/></Field>
        </Modal>
      )}
      {showAdd && (
        <Modal title="Add Customer" onClose={()=>setShowAdd(false)}
          footer={<><button className="btn btn-sec" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}><Icon name="plus" size={14}/>Add Customer</button></>}>
          <div className="g2">
            <Field label="Full Name *"><input className="inp" placeholder="John Smith" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))}/></Field>
            <Field label="Email *"><input className="inp" type="email" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))}/></Field>
            <Field label="Phone"><input className="inp" value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))}/></Field>
            <Field label="City"><input className="inp" value={form.city} onChange={e=>setForm(p=>({...p,city:e.target.value}))}/></Field>
            <Field label="Type"><select className="inp" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}><option value="prospect">Prospect</option><option value="buyer">Buyer</option><option value="service">Service Only</option></select></Field>
            <Field label="Source"><select className="inp" value={form.source} onChange={e=>setForm(p=>({...p,source:e.target.value}))}><option>Web</option><option>Autotrader</option><option>Phone</option><option>Referral</option><option>Walk-in</option></select></Field>
            <Field label="Credit Score"><input className="inp" type="number" value={form.creditScore} onChange={e=>setForm(p=>({...p,creditScore:e.target.value}))}/></Field>
          </div>
          <Field label="Notes"><textarea className="inp" value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))}/></Field>
        </Modal>
      )}
    </div>
  );
}


export default CustomersPage;
