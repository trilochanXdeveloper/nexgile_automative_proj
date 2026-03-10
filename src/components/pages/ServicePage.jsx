import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Badge, Modal, Field, fmt, fmtFull } from '../ui/shared';

function ServicePage() {
  const { serviceOrders, setServiceOrders, toast } = useApp();
  const [tab, setTab] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ customer:'', vehicle:'', vin:'', advisor:'Priya Patel', tech:'Carlos Rivera', type:'maintenance', desc:'', labor:'', parts:'', promised:'', notes:'' });

  const filtered = serviceOrders.filter(s => tab==='all' || s.status===tab || s.type===tab);
  const statusColor = { in_progress:'amber', waiting_parts:'red', complete:'green', scheduled:'blue' };
  const statusLabel = { in_progress:'In Progress', waiting_parts:'Waiting Parts', complete:'Complete', scheduled:'Scheduled' };
  const typeColor = { maintenance:'blue', repair:'amber', recall:'purple', warranty:'cyan' };

  const handleAdd = () => {
    if (!form.customer || !form.vehicle || !form.desc) { toast('Fill required fields','error'); return; }
    const ns = { id:`RO-${2405+serviceOrders.length}`, ...form, labor:Number(form.labor||0), parts:Number(form.parts||0), total:Number(form.labor||0)+Number(form.parts||0), status:'scheduled', created:'Today' };
    setServiceOrders(p=>[ns,...p]);
    setShowAdd(false);
    toast('Service order created!','success');
  };

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Service & Parts Operations</h2>
        <button className="btn btn-primary btn-sm" onClick={()=>setShowAdd(true)}><Icon name="plus" size={14}/>New Repair Order</button>
      </div>

      {/* Stats */}
      <div className="g4" style={{ marginBottom:20 }}>
        {[
          { label:'Open Orders', val:serviceOrders.filter(s=>s.status!=='complete').length, color:'var(--accent)' },
          { label:'In Progress', val:serviceOrders.filter(s=>s.status==='in_progress').length, color:'var(--amber, var(--accent))' },
          { label:'Completed Today', val:serviceOrders.filter(s=>s.status==='complete').length, color:'var(--green)' },
          { label:'Today Revenue', val:fmt(serviceOrders.filter(s=>s.status==='complete').reduce((a,s)=>a+s.total,0)), color:'var(--blue)' },
        ].map((s,i)=>(
          <div key={i} className="card" style={{ padding:'14px 18px', borderLeft:`3px solid ${s.color}` }}>
            <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {['all','scheduled','in_progress','waiting_parts','complete','maintenance','repair'].map(t=>
          <button key={t} className={`tab ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t.replace('_',' ')}</button>
        )}
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {filtered.map(s=>(
          <div key={s.id} className="card" style={{ padding:16, cursor:'pointer' }} onClick={()=>setSelected(s)}>
            <div className="flex items-center gap-3">
              <div style={{ fontSize:28, flexShrink:0 }}>🔧</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:14, color:'var(--accent)' }}>{s.id}</span>
                  <Badge type={statusColor[s.status]||'gray'}>{statusLabel[s.status]||s.status}</Badge>
                  <Badge type={typeColor[s.type]||'gray'}>{s.type}</Badge>
                </div>
                <div style={{ fontWeight:600, fontSize:14 }}>{s.customer} — {s.vehicle}</div>
                <div style={{ fontSize:13, color:'var(--t2)', marginTop:2 }}>{s.desc}</div>
              </div>
              <div style={{ textAlign:'right', flexShrink:0 }}>
                <div style={{ fontSize:18, fontWeight:800, fontFamily:'var(--fd)', color:'var(--green)' }}>{fmtFull(s.total)}</div>
                <div style={{ fontSize:12, color:'var(--t3)', marginTop:2 }}>Due: {s.promised}</div>
                <div style={{ fontSize:12, color:'var(--t3)' }}>Tech: {s.tech}</div>
              </div>
            </div>
            {s.notes && <div style={{ marginTop:10, fontSize:12.5, color:'var(--t3)', borderTop:'1px solid var(--border)', paddingTop:8 }}>📝 {s.notes}</div>}
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <Modal title={`Repair Order ${selected.id}`} onClose={()=>setSelected(null)}
          footer={<>
            <button className="btn btn-sec" onClick={()=>setSelected(null)}>Close</button>
            <button className="btn btn-primary" onClick={()=>{setServiceOrders(p=>p.map(s=>s.id===selected.id?{...s,status:'complete'}:s));toast('RO marked complete!','success');setSelected(null);}}>Mark Complete ✓</button>
          </>}>
          <div className="g2">
            {[['Customer',selected.customer],['Vehicle',selected.vehicle],['VIN',selected.vin],['Service Advisor',selected.advisor],['Technician',selected.tech],['Type',selected.type],['Status',selected.status],['Promised',selected.promised]].map(([l,v])=>(
              <div key={l}><div style={{ fontSize:11.5, color:'var(--t3)', marginBottom:2 }}>{l}</div><div style={{ fontSize:13.5, fontWeight:500 }}>{v||'—'}</div></div>
            ))}
          </div>
          <div style={{ background:'var(--bg3)', borderRadius:10, padding:'12px 14px', marginTop:8 }}>
            <div style={{ fontSize:13.5, fontWeight:500, marginBottom:8 }}>{selected.desc}</div>
            <div className="g3" style={{ gap:12 }}>
              <div><div style={{ fontSize:11.5, color:'var(--t3)' }}>Labor</div><div style={{ fontWeight:700, color:'var(--accent)' }}>{fmtFull(selected.labor)}</div></div>
              <div><div style={{ fontSize:11.5, color:'var(--t3)' }}>Parts</div><div style={{ fontWeight:700, color:'var(--blue)' }}>{fmtFull(selected.parts)}</div></div>
              <div><div style={{ fontSize:11.5, color:'var(--t3)' }}>Total</div><div style={{ fontWeight:700, color:'var(--green)', fontSize:16 }}>{fmtFull(selected.total)}</div></div>
            </div>
          </div>
          {selected.notes && <div style={{ fontSize:13, color:'var(--t2)', background:'var(--adim)', borderRadius:8, padding:'10px 12px', border:'1px solid var(--border)' }}>{selected.notes}</div>}
          <Field label="Update Status">
            <select className="inp" value={selected.status} onChange={e=>{setServiceOrders(p=>p.map(s=>s.id===selected.id?{...s,status:e.target.value}:s));setSelected(p=>({...p,status:e.target.value}));}}>
              <option value="scheduled">Scheduled</option><option value="in_progress">In Progress</option><option value="waiting_parts">Waiting Parts</option><option value="complete">Complete</option>
            </select>
          </Field>
          <Field label="Technician Notes"><textarea className="inp" defaultValue={selected.notes} placeholder="Add tech notes…"/></Field>
        </Modal>
      )}

      {/* New RO Modal */}
      {showAdd && (
        <Modal title="New Repair Order" onClose={()=>setShowAdd(false)}
          footer={<><button className="btn btn-sec" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}><Icon name="plus" size={14}/>Create RO</button></>}>
          <div className="g2">
            <Field label="Customer *"><input className="inp" placeholder="Customer name" value={form.customer} onChange={e=>setForm(p=>({...p,customer:e.target.value}))}/></Field>
            <Field label="Vehicle *"><input className="inp" placeholder="2020 Toyota Camry" value={form.vehicle} onChange={e=>setForm(p=>({...p,vehicle:e.target.value}))}/></Field>
            <Field label="VIN"><input className="inp" placeholder="VIN number" value={form.vin} onChange={e=>setForm(p=>({...p,vin:e.target.value}))}/></Field>
            <Field label="Service Type"><select className="inp" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value}))}><option value="maintenance">Maintenance</option><option value="repair">Repair</option><option value="recall">Recall</option><option value="warranty">Warranty</option></select></Field>
            <Field label="Technician"><select className="inp" value={form.tech} onChange={e=>setForm(p=>({...p,tech:e.target.value}))}><option>Carlos Rivera</option><option>Mike Johnson</option><option>Dan Torres</option></select></Field>
            <Field label="Promise Time"><input className="inp" type="datetime-local" value={form.promised} onChange={e=>setForm(p=>({...p,promised:e.target.value}))}/></Field>
            <Field label="Labor ($)"><input className="inp" type="number" placeholder="0" value={form.labor} onChange={e=>setForm(p=>({...p,labor:e.target.value}))}/></Field>
            <Field label="Parts ($)"><input className="inp" type="number" placeholder="0" value={form.parts} onChange={e=>setForm(p=>({...p,parts:e.target.value}))}/></Field>
          </div>
          <Field label="Description *"><textarea className="inp" placeholder="Describe the service or repair needed…" value={form.desc} onChange={e=>setForm(p=>({...p,desc:e.target.value}))}/></Field>
          <Field label="Notes"><textarea className="inp" placeholder="Any special instructions…" value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))}/></Field>
        </Modal>
      )}
    </div>
  );
}


export default ServicePage;
