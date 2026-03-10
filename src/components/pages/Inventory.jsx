import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Badge, Modal, Field, fmt, fmtFull } from '../ui/shared';

function Inventory() {
  const { vehicles, setVehicles, toast } = useApp();
  const [tab, setTab] = useState('all');
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ make:'', model:'', year:'2024', trim:'', color:'', vin:'', price:'', cost:'', mileage:'0', type:'new', status:'available', location:'', engine:'', trans:'Automatic', mpg:'', emoji:'🚗' });

  const filtered = vehicles.filter(v => {
    if (tab === 'new' && v.type !== 'new') return false;
    if (tab === 'used' && v.type !== 'used') return false;
    if (tab === 'available' && v.status !== 'available') return false;
    const q = search.toLowerCase();
    return !q || `${v.make} ${v.model} ${v.vin} ${v.id} ${v.color}`.toLowerCase().includes(q);
  });

  const statusColor = { available:'green', reserved:'amber', sold:'blue' };

  const handleAdd = () => {
    if (!form.make || !form.model || !form.vin || !form.price) { toast('Please fill all required fields','error'); return; }
    const nv = { ...form, id:`VH-${String(vehicles.length+1).padStart(3,'0')}`, price:Number(form.price), cost:Number(form.cost), mileage:Number(form.mileage), days:0, year:Number(form.year) };
    setVehicles(p=>[...p,nv]);
    setShowAdd(false);
    setForm({ make:'', model:'', year:'2024', trim:'', color:'', vin:'', price:'', cost:'', mileage:'0', type:'new', status:'available', location:'', engine:'', trans:'Automatic', mpg:'', emoji:'🚗' });
    toast('Vehicle added to inventory!','success');
  };

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Vehicle Inventory</h2>
        <div className="flex gap-2">
          <button className="btn btn-sec btn-sm" onClick={()=>setView(v=>v==='grid'?'list':'grid')}><Icon name={view==='grid'?'clipboard':'car'} size={14}/>{view==='grid'?'List View':'Grid View'}</button>
          <button className="btn btn-primary btn-sm" onClick={()=>setShowAdd(true)}><Icon name="plus" size={14}/>Add Vehicle</button>
        </div>
      </div>

      {/* Stats */}
      <div className="g4" style={{ marginBottom:20 }}>
        {[
          { label:'Total Units', val:vehicles.length, color:'var(--accent)' },
          { label:'New Vehicles', val:vehicles.filter(v=>v.type==='new').length, color:'var(--green)' },
          { label:'Used Vehicles', val:vehicles.filter(v=>v.type==='used').length, color:'var(--blue)' },
          { label:'Total Value', val:fmt(vehicles.reduce((a,v)=>a+v.price,0)), color:'var(--purple)' },
        ].map((s,i) => (
          <div key={i} className="card" style={{ padding:'14px 18px', borderLeft:`3px solid ${s.color}` }}>
            <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4" style={{ flexWrap:'wrap' }}>
        <div className="tabs" style={{ margin:0, flex:1, minWidth:300 }}>
          {['all','new','used','available'].map(t => <button key={t} className={`tab ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>)}
        </div>
        <div className="search-wrap" style={{ flex:'0 0 240px' }}>
          <span className="search-icon"><Icon name="search" size={14}/></span>
          <input className="search-input" placeholder="Search…" value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
      </div>

      {/* Vehicle grid */}
      {view === 'grid' ? (
        <div className="g3">
          {filtered.map(v => (
            <div key={v.id} className="vehicle-card" onClick={()=>setSelected(v)}>
              <div className="vehicle-img" style={{ background:'var(--bg3)' }}>
                <span style={{ fontSize:56 }}>{v.emoji}</span>
                <div style={{ position:'absolute', top:10, right:10 }}><Badge type={statusColor[v.status]||'gray'}>{v.status}</Badge></div>
                <div style={{ position:'absolute', top:10, left:10 }}><Badge type={v.type==='new'?'green':'blue'}>{v.type}</Badge></div>
              </div>
              <div className="vehicle-body">
                <div className="vehicle-name">{v.year} {v.make} {v.model}</div>
                <div style={{ fontSize:13, color:'var(--t2)', marginBottom:8 }}>{v.trim} • {v.color}</div>
                <div className="flex justify-between items-center">
                  <span className="vehicle-price">{fmtFull(v.price)}</span>
                  <span style={{ fontSize:12, color:'var(--t3)' }}>{v.days}d in stock</span>
                </div>
                <div style={{ fontSize:12, color:'var(--t3)', marginTop:4 }}>{v.location} • {v.mileage > 0 ? `${v.mileage.toLocaleString()} mi` : 'New'}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding:0 }}>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>ID</th><th>Vehicle</th><th>VIN</th><th>Type</th><th>Status</th><th>Price</th><th>Cost</th><th>Location</th><th>Days</th><th></th></tr></thead>
              <tbody>
                {filtered.map(v => (
                  <tr key={v.id}>
                    <td style={{ color:'var(--t3)', fontSize:12 }}>{v.id}</td>
                    <td><div style={{ fontWeight:600 }}>{v.year} {v.make} {v.model}</div><div style={{ fontSize:12, color:'var(--t2)' }}>{v.trim} • {v.color}</div></td>
                    <td style={{ fontSize:12, color:'var(--t3)', fontFamily:'monospace' }}>{v.vin}</td>
                    <td><Badge type={v.type==='new'?'green':'blue'}>{v.type}</Badge></td>
                    <td><Badge type={statusColor[v.status]||'gray'}>{v.status}</Badge></td>
                    <td style={{ fontWeight:700, color:'var(--accent)', fontFamily:'var(--fd)' }}>{fmtFull(v.price)}</td>
                    <td style={{ color:'var(--t2)' }}>{fmtFull(v.cost)}</td>
                    <td style={{ fontSize:12, color:'var(--t2)' }}>{v.location}</td>
                    <td style={{ fontSize:12, color:v.days>30?'var(--red)':'var(--t2)' }}>{v.days}d</td>
                    <td><button className="btn btn-ghost btn-icon btn-sm" onClick={()=>setSelected(v)}><Icon name="eye" size={14}/></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <Modal title={`${selected.year} ${selected.make} ${selected.model}`} onClose={()=>setSelected(null)} maxWidth={640}
          footer={<>
            <button className="btn btn-sec" onClick={()=>setSelected(null)}>Close</button>
            <button className="btn btn-primary" onClick={()=>{toast(`Vehicle ${selected.id} status updated`,'success');setSelected(null);}}>Update Status</button>
          </>}>
          <div style={{ textAlign:'center', padding:'20px 0', fontSize:64 }}>{selected.emoji}</div>
          <div className="g2">
            {[['VIN',selected.vin],['Status',selected.status],['Location',selected.location],['Engine',selected.engine],['Transmission',selected.trans],['Fuel Economy',selected.mpg],['Mileage',selected.mileage?`${selected.mileage.toLocaleString()} mi`:'New'],['Days in Stock',`${selected.days} days`]].map(([l,v])=>(
              <div key={l}><div style={{ fontSize:12, color:'var(--t3)', marginBottom:2 }}>{l}</div><div style={{ fontSize:14, fontWeight:500 }}>{v}</div></div>
            ))}
          </div>
          <div className="divider"/>
          <div className="g2">
            <div className="card" style={{ textAlign:'center', padding:14 }}>
              <div style={{ fontSize:22, fontWeight:800, color:'var(--accent)', fontFamily:'var(--fd)' }}>{fmtFull(selected.price)}</div>
              <div style={{ fontSize:12, color:'var(--t3)' }}>Retail Price</div>
            </div>
            <div className="card" style={{ textAlign:'center', padding:14 }}>
              <div style={{ fontSize:22, fontWeight:800, color:'var(--green)', fontFamily:'var(--fd)' }}>{fmtFull(selected.price - selected.cost)}</div>
              <div style={{ fontSize:12, color:'var(--t3)' }}>Potential Gross</div>
            </div>
          </div>
          <Field label="Update Status">
            <select className="inp" defaultValue={selected.status} onChange={e=>setVehicles(p=>p.map(v=>v.id===selected.id?{...v,status:e.target.value}:v))}>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </Field>
          <Field label="Internal Notes">
            <textarea className="inp" placeholder="Add notes about this vehicle…"/>
          </Field>
        </Modal>
      )}

      {/* Add Vehicle Modal */}
      {showAdd && (
        <Modal title="Add Vehicle to Inventory" onClose={()=>setShowAdd(false)}
          footer={<><button className="btn btn-sec" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}><Icon name="plus" size={14}/>Add Vehicle</button></>}>
          <div className="g2">
            <Field label="Make *"><input className="inp" placeholder="Toyota" value={form.make} onChange={e=>setForm(p=>({...p,make:e.target.value}))}/></Field>
            <Field label="Model *"><input className="inp" placeholder="Camry" value={form.model} onChange={e=>setForm(p=>({...p,model:e.target.value}))}/></Field>
            <Field label="Year"><input className="inp" type="number" value={form.year} onChange={e=>setForm(p=>({...p,year:e.target.value}))}/></Field>
            <Field label="Trim"><input className="inp" placeholder="XSE" value={form.trim} onChange={e=>setForm(p=>({...p,trim:e.target.value}))}/></Field>
            <Field label="Color"><input className="inp" placeholder="Midnight Black" value={form.color} onChange={e=>setForm(p=>({...p,color:e.target.value}))}/></Field>
            <Field label="VIN *"><input className="inp" placeholder="17-character VIN" value={form.vin} onChange={e=>setForm(p=>({...p,vin:e.target.value}))}/></Field>
            <Field label="Retail Price *"><input className="inp" type="number" placeholder="32500" value={form.price} onChange={e=>setForm(p=>({...p,price:e.target.value}))}/></Field>
            <Field label="Cost"><input className="inp" type="number" placeholder="27800" value={form.cost} onChange={e=>setForm(p=>({...p,cost:e.target.value}))}/></Field>
            <Field label="Type"><select className="inp" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}><option value="new">New</option><option value="used">Used</option></select></Field>
            <Field label="Mileage"><input className="inp" type="number" value={form.mileage} onChange={e=>setForm(p=>({...p,mileage:e.target.value}))}/></Field>
          </div>
          <Field label="Location"><input className="inp" placeholder="Lot A-12" value={form.location} onChange={e=>setForm(p=>({...p,location:e.target.value}))}/></Field>
          <Field label="Engine"><input className="inp" placeholder="2.5L 4-Cyl" value={form.engine} onChange={e=>setForm(p=>({...p,engine:e.target.value}))}/></Field>
          <div className="g2">
            <Field label="Transmission"><select className="inp" value={form.trans} onChange={e=>setForm(p=>({...p,trans:e.target.value}))}><option>Automatic</option><option>Manual</option><option>CVT</option><option>Single-speed</option></select></Field>
            <Field label="MPG / Range"><input className="inp" placeholder="29/39" value={form.mpg} onChange={e=>setForm(p=>({...p,mpg:e.target.value}))}/></Field>
          </div>
        </Modal>
      )}
    </div>
  );
}


export default Inventory;
