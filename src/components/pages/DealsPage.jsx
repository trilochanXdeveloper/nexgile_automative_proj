import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Badge, Modal, Field, fmt, fmtFull } from '../ui/shared';
import { FI_PRODUCTS } from '../../data/mockData';

function DealsPage() {
  const { deals, setDeals, vehicles, toast } = useApp();
  const [view, setView] = useState('pipeline');
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ customer:'', vehicle:'', status:'negotiation', salePrice:'', tradeIn:'0', downPayment:'', term:'60', rate:'6.9', assigned:'James Wilson' });

  const stages = [
    { key:'negotiation', label:'Negotiation', color:'var(--amber)' },
    { key:'credit_app', label:'Credit App', color:'var(--blue)' },
    { key:'fi_review', label:'F&I Review', color:'var(--purple)' },
    { key:'delivery', label:'Delivery', color:'var(--cyan)' },
    { key:'closed_won', label:'Closed Won', color:'var(--green)' },
  ];

  const statusColor = { negotiation:'amber', credit_app:'blue', fi_review:'purple', delivery:'cyan', closed_won:'green', closed_lost:'red' };
  const statusLabel = { negotiation:'Negotiation', credit_app:'Credit App', fi_review:'F&I Review', delivery:'Delivery', closed_won:'Closed Won', closed_lost:'Lost' };

  const handleAdd = () => {
    if (!form.customer || !form.vehicle || !form.salePrice) { toast('Fill required fields','error'); return; }
    const finance = Number(form.salePrice) - Number(form.tradeIn||0) - Number(form.downPayment||0);
    const nd = { id:`DL-${String(deals.length+1).padStart(3,'0')}`, ...form, salePrice:Number(form.salePrice), tradeIn:Number(form.tradeIn||0), downPayment:Number(form.downPayment||0), financeAmt:finance, monthly:Math.round(finance*((Number(form.rate)/100/12)*(1+Number(form.rate)/100/12)**Number(form.term))/((1+Number(form.rate)/100/12)**Number(form.term)-1)), term:Number(form.term), rate:Number(form.rate), fiProducts:[], fiProfit:0, gross:Number(form.salePrice)*0.08|0, created:new Date().toISOString().slice(0,10), vehicleId:'' };
    setDeals(p=>[nd,...p]);
    setShowAdd(false);
    toast('Deal created!','success');
  };

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Sales & Deal Processing</h2>
        <div className="flex gap-2">
          <div className="tabs" style={{ margin:0 }}>
            <button className={`tab ${view==='pipeline'?'active':''}`} onClick={()=>setView('pipeline')}>Pipeline</button>
            <button className={`tab ${view==='list'?'active':''}`} onClick={()=>setView('list')}>List</button>
          </div>
          <button className="btn btn-primary btn-sm" onClick={()=>setShowAdd(true)}><Icon name="plus" size={14}/>New Deal</button>
        </div>
      </div>

      {/* Stats */}
      <div className="g4" style={{ marginBottom:20 }}>
        {[
          { label:'Open Deals', val:deals.filter(d=>d.status!=='closed_won'&&d.status!=='closed_lost').length, color:'var(--accent)' },
          { label:'Deals Closed', val:deals.filter(d=>d.status==='closed_won').length, color:'var(--green)' },
          { label:'Pipeline Value', val:fmt(deals.filter(d=>d.status!=='closed_won').reduce((a,d)=>a+d.salePrice,0)), color:'var(--blue)' },
          { label:'Total Gross', val:fmt(deals.reduce((a,d)=>a+(d.gross||0)+(d.fiProfit||0),0)), color:'var(--purple)' },
        ].map((s,i)=>(
          <div key={i} className="card" style={{ padding:'14px 18px', borderLeft:`3px solid ${s.color}` }}>
            <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {view === 'pipeline' ? (
        <div className="pipeline">
          {stages.map(stage => {
            const stageDeal = deals.filter(d=>d.status===stage.key);
            return (
              <div key={stage.key} className="pipeline-col">
                <div className="pipeline-hd">
                  <span style={{ color:stage.color }}>{stage.label}</span>
                  <span style={{ background:'var(--bg5)', borderRadius:10, padding:'2px 8px', fontSize:11 }}>{stageDeal.length}</span>
                </div>
                {stageDeal.length === 0 && <div style={{ fontSize:12.5, color:'var(--t3)', textAlign:'center', padding:'20px 0' }}>No deals</div>}
                {stageDeal.map(d=>(
                  <div key={d.id} className="pipeline-card" onClick={()=>setSelected(d)}>
                    <div className="pipeline-card-name">{d.customer}</div>
                    <div className="pipeline-card-vehicle">{d.vehicle}</div>
                    <div className="flex justify-between items-center">
                      <span className="pipeline-card-val">{fmtFull(d.salePrice)}</span>
                      <span style={{ fontSize:11.5, color:'var(--t3)' }}>{d.assigned?.split(' ')[0]}</span>
                    </div>
                    <div style={{ marginTop:8 }}>
                      <div style={{ fontSize:11.5, color:'var(--t3)' }}>F&I: <span style={{ color:'var(--green)' }}>{fmtFull(d.fiProfit)}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card" style={{ padding:0 }}>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Deal ID</th><th>Customer</th><th>Vehicle</th><th>Sale Price</th><th>Finance Amt</th><th>Monthly</th><th>Gross</th><th>F&I</th><th>Status</th><th>Assigned</th></tr></thead>
              <tbody>
                {deals.map(d=>(
                  <tr key={d.id} style={{ cursor:'pointer' }} onClick={()=>setSelected(d)}>
                    <td style={{ fontSize:12, color:'var(--t3)', fontFamily:'monospace' }}>{d.id}</td>
                    <td style={{ fontWeight:600 }}>{d.customer}</td>
                    <td style={{ fontSize:13, color:'var(--t2)' }}>{d.vehicle}</td>
                    <td style={{ fontWeight:700, color:'var(--accent)', fontFamily:'var(--fd)' }}>{fmtFull(d.salePrice)}</td>
                    <td style={{ color:'var(--t2)' }}>{fmtFull(d.financeAmt)}</td>
                    <td style={{ color:'var(--t2)' }}>{fmtFull(d.monthly)}/mo</td>
                    <td style={{ color:'var(--green)', fontWeight:600 }}>{fmtFull(d.gross)}</td>
                    <td style={{ color:'var(--purple)', fontWeight:600 }}>{fmtFull(d.fiProfit)}</td>
                    <td><Badge type={statusColor[d.status]||'gray'}>{statusLabel[d.status]||d.status}</Badge></td>
                    <td style={{ fontSize:13, color:'var(--t2)' }}>{d.assigned}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Deal Detail */}
      {selected && (
        <Modal title={`Deal ${selected.id}`} onClose={()=>setSelected(null)} maxWidth={640}
          footer={<>
            <button className="btn btn-sec" onClick={()=>setSelected(null)}>Close</button>
            <button className="btn btn-primary" onClick={()=>{const ns=['negotiation','credit_app','fi_review','delivery','closed_won'];const ci=ns.indexOf(selected.status);if(ci<ns.length-1){setDeals(p=>p.map(d=>d.id===selected.id?{...d,status:ns[ci+1]}:d));toast('Deal advanced to next stage!','success');setSelected(null);}}}>Advance Stage →</button>
          </>}>
          <div style={{ background:'var(--bg3)', borderRadius:12, padding:16, marginBottom:16 }}>
            <div className="flex justify-between items-center mb-2">
              <span style={{ fontWeight:600, fontSize:15 }}>{selected.customer}</span>
              <Badge type={statusColor[selected.status]||'gray'}>{statusLabel[selected.status]||selected.status}</Badge>
            </div>
            <div style={{ fontSize:13.5, color:'var(--t2)', marginBottom:12 }}>{selected.vehicle}</div>
            <div className="g3" style={{ gap:12 }}>
              {[['Sale Price',fmtFull(selected.salePrice),'var(--accent)'],['Trade-In',fmtFull(selected.tradeIn),'var(--t2)'],['Down Payment',fmtFull(selected.downPayment),'var(--t2)'],['Finance Amount',fmtFull(selected.financeAmt),'var(--blue)'],['Monthly Payment',`${fmtFull(selected.monthly)}/mo`,'var(--green)'],['Term & Rate',`${selected.term}mo @ ${selected.rate}%`,'var(--t2)']].map(([l,v,c])=>(
                <div key={l}><div style={{ fontSize:11, color:'var(--t3)', marginBottom:2 }}>{l}</div><div style={{ fontSize:14, fontWeight:700, color:c }}>{v}</div></div>
              ))}
            </div>
          </div>
          <div className="g2">
            <div className="card" style={{ padding:14 }}>
              <div style={{ fontSize:12, color:'var(--t3)', marginBottom:4 }}>Vehicle Gross</div>
              <div style={{ fontSize:22, fontWeight:800, color:'var(--green)', fontFamily:'var(--fd)' }}>{fmtFull(selected.gross)}</div>
            </div>
            <div className="card" style={{ padding:14 }}>
              <div style={{ fontSize:12, color:'var(--t3)', marginBottom:4 }}>F&I Profit</div>
              <div style={{ fontSize:22, fontWeight:800, color:'var(--purple)', fontFamily:'var(--fd)' }}>{fmtFull(selected.fiProfit)}</div>
            </div>
          </div>
          {selected.fiProducts?.length > 0 && (
            <div>
              <div style={{ fontSize:12, color:'var(--t3)', marginBottom:8 }}>F&I Products</div>
              <div className="flex gap-2" style={{ flexWrap:'wrap' }}>
                {selected.fiProducts.map(p=><Badge key={p} type="purple">{p}</Badge>)}
              </div>
            </div>
          )}
          <Field label="Update Status">
            <select className="inp" value={selected.status} onChange={e=>{setDeals(p=>p.map(d=>d.id===selected.id?{...d,status:e.target.value}:d));setSelected(p=>({...p,status:e.target.value}));}}>
              <option value="negotiation">Negotiation</option><option value="credit_app">Credit Application</option><option value="fi_review">F&I Review</option><option value="delivery">Delivery</option><option value="closed_won">Closed Won</option><option value="closed_lost">Closed Lost</option>
            </select>
          </Field>
          <Field label="Deal Notes"><textarea className="inp" placeholder="Add deal notes…"/></Field>
        </Modal>
      )}

      {/* Add Deal Modal */}
      {showAdd && (
        <Modal title="New Deal" onClose={()=>setShowAdd(false)}
          footer={<><button className="btn btn-sec" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}><Icon name="plus" size={14}/>Create Deal</button></>}>
          <Field label="Customer Name *"><input className="inp" placeholder="Customer full name" value={form.customer} onChange={e=>setForm(p=>({...p,customer:e.target.value}))}/></Field>
          <Field label="Vehicle *">
            <select className="inp" value={form.vehicle} onChange={e=>setForm(p=>({...p,vehicle:e.target.value}))}>
              <option value="">Select vehicle…</option>
              {vehicles.filter(v=>v.status==='available').map(v=><option key={v.id} value={`${v.year} ${v.make} ${v.model} ${v.trim}`}>{v.year} {v.make} {v.model} {v.trim} — {fmtFull(v.price)}</option>)}
            </select>
          </Field>
          <div className="g2">
            <Field label="Sale Price *"><input className="inp" type="number" placeholder="32000" value={form.salePrice} onChange={e=>setForm(p=>({...p,salePrice:e.target.value}))}/></Field>
            <Field label="Trade-In Value"><input className="inp" type="number" placeholder="0" value={form.tradeIn} onChange={e=>setForm(p=>({...p,tradeIn:e.target.value}))}/></Field>
            <Field label="Down Payment"><input className="inp" type="number" placeholder="5000" value={form.downPayment} onChange={e=>setForm(p=>({...p,downPayment:e.target.value}))}/></Field>
            <Field label="Term (months)"><select className="inp" value={form.term} onChange={e=>setForm(p=>({...p,term:e.target.value}))}><option>24</option><option>36</option><option>48</option><option>60</option><option>72</option><option>84</option></select></Field>
            <Field label="Interest Rate (%)"><input className="inp" type="number" step="0.1" value={form.rate} onChange={e=>setForm(p=>({...p,rate:e.target.value}))}/></Field>
            <Field label="Assigned To"><select className="inp" value={form.assigned} onChange={e=>setForm(p=>({...p,assigned:e.target.value}))}><option>James Wilson</option><option>Sarah Chen</option></select></Field>
          </div>
          {form.salePrice && form.downPayment && (
            <div style={{ background:'var(--gdim)', border:'1px solid rgba(16,185,129,0.2)', borderRadius:10, padding:'12px 14px', fontSize:13.5 }}>
              <strong style={{ color:'var(--green)' }}>Estimated Monthly: </strong>
              {fmtFull(Math.round((Number(form.salePrice)-Number(form.tradeIn||0)-Number(form.downPayment||0))*((Number(form.rate)/100/12)*(1+Number(form.rate)/100/12)**Number(form.term))/((1+Number(form.rate)/100/12)**Number(form.term)-1)))}/mo
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}


export default DealsPage;
