import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Badge, Modal, Field, fmt, fmtFull } from '../ui/shared';
import { DEALS, FI_PRODUCTS } from '../../data/mockData';

function FinancePage() {
  const { deals, toast } = useApp();
  const [tab, setTab] = useState('overview');
  const [calcForm, setCalcForm] = useState({ price:'35000', tradeIn:'0', down:'5000', rate:'6.9', term:'60' });

  const financeAmt = Number(calcForm.price) - Number(calcForm.tradeIn) - Number(calcForm.down);
  const r = Number(calcForm.rate)/100/12;
  const n = Number(calcForm.term);
  const monthly = r > 0 ? Math.round(financeAmt * (r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1)) : Math.round(financeAmt/n);
  const totalPaid = monthly * n;
  const totalInterest = totalPaid - financeAmt;

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Finance & F&I Management</h2>
      </div>

      <div className="tabs">
        {['overview','calculator','fi_products','credit'].map(t=><button key={t} className={`tab ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t.replace('_',' ').replace(/\b\w/g,c=>c.toUpperCase())}</button>)}
      </div>

      {tab === 'overview' && (
        <>
          <div className="g4" style={{ marginBottom:20 }}>
            {[
              { label:'Total Finance Volume', val:fmt(deals.reduce((a,d)=>a+d.financeAmt,0)), color:'var(--accent)' },
              { label:'F&I Revenue', val:fmt(deals.reduce((a,d)=>a+(d.fiProfit||0),0)), color:'var(--green)' },
              { label:'Avg F&I/Deal', val:fmtFull(Math.round(deals.reduce((a,d)=>a+(d.fiProfit||0),0)/deals.length)), color:'var(--blue)' },
              { label:'F&I Penetration', val:'64%', color:'var(--purple)' },
            ].map((s,i)=>(
              <div key={i} className="card" style={{ padding:'14px 18px', borderLeft:`3px solid ${s.color}` }}>
                <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
                <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Deal Finance Summary</div>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Customer</th><th>Vehicle</th><th>Sale Price</th><th>Finance Amt</th><th>Monthly</th><th>Term</th><th>Rate</th><th>F&I Products</th><th>F&I Profit</th></tr></thead>
                <tbody>
                  {deals.map(d=>(
                    <tr key={d.id}>
                      <td style={{ fontWeight:600 }}>{d.customer}</td>
                      <td style={{ fontSize:12.5, color:'var(--t2)' }}>{d.vehicle}</td>
                      <td style={{ color:'var(--accent)', fontWeight:600 }}>{fmtFull(d.salePrice)}</td>
                      <td>{fmtFull(d.financeAmt)}</td>
                      <td>{fmtFull(d.monthly)}/mo</td>
                      <td>{d.term}mo</td>
                      <td>{d.rate}%</td>
                      <td><div className="flex gap-1" style={{ flexWrap:'wrap' }}>{(d.fiProducts||[]).map(p=><Badge key={p} type="purple" style={{ fontSize:10 }}>{p.split(' ')[0]}</Badge>)}</div></td>
                      <td style={{ color:'var(--purple)', fontWeight:700 }}>{fmtFull(d.fiProfit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'calculator' && (
        <div className="g2">
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:16 }}>Payment Calculator</div>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <Field label="Vehicle Price ($)"><input className="inp" type="number" value={calcForm.price} onChange={e=>setCalcForm(p=>({...p,price:e.target.value}))}/></Field>
              <Field label="Trade-In Value ($)"><input className="inp" type="number" value={calcForm.tradeIn} onChange={e=>setCalcForm(p=>({...p,tradeIn:e.target.value}))}/></Field>
              <Field label="Down Payment ($)"><input className="inp" type="number" value={calcForm.down} onChange={e=>setCalcForm(p=>({...p,down:e.target.value}))}/></Field>
              <Field label="Interest Rate (%)"><input className="inp" type="number" step="0.1" value={calcForm.rate} onChange={e=>setCalcForm(p=>({...p,rate:e.target.value}))}/></Field>
              <Field label="Loan Term">
                <select className="inp" value={calcForm.term} onChange={e=>setCalcForm(p=>({...p,term:e.target.value}))}>
                  <option value="24">24 months</option><option value="36">36 months</option><option value="48">48 months</option><option value="60">60 months</option><option value="72">72 months</option><option value="84">84 months</option>
                </select>
              </Field>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <div className="card" style={{ textAlign:'center', padding:28 }}>
              <div style={{ fontSize:13, color:'var(--t3)', marginBottom:8 }}>Monthly Payment</div>
              <div style={{ fontSize:52, fontWeight:800, fontFamily:'var(--fd)', color:'var(--accent)', lineHeight:1 }}>{fmtFull(monthly)}</div>
              <div style={{ fontSize:14, color:'var(--t2)', marginTop:8 }}>per month</div>
            </div>
            <div className="card">
              {[['Finance Amount',fmtFull(financeAmt),'var(--t1)'],['Total Interest',fmtFull(totalInterest),'var(--red)'],['Total Cost',fmtFull(totalPaid),'var(--accent)'],['Monthly Savings vs Cash',fmtFull(Math.round(Number(calcForm.price)*0.03)),'var(--green)']].map(([l,v,c])=>(
                <div key={l} className="flex justify-between items-center" style={{ padding:'9px 0', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ fontSize:13.5, color:'var(--t2)' }}>{l}</span>
                  <span style={{ fontWeight:700, color:c }}>{v}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-primary w-full" style={{ justifyContent:'center' }} onClick={()=>toast('Payment quote sent to customer!','success')}><Icon name="mail" size={14}/>Email Quote to Customer</button>
          </div>
        </div>
      )}

      {tab === 'fi_products' && (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {FI_PRODUCTS.map(p=>(
            <div key={p.id} className="card" style={{ display:'flex', alignItems:'center', gap:16 }}>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:14.5, marginBottom:3 }}>{p.name}</div>
                <div style={{ fontSize:13, color:'var(--t2)', marginBottom:8 }}>{p.description}</div>
                <div className="flex gap-4">
                  <div><div style={{ fontSize:11, color:'var(--t3)' }}>Retail Price</div><div style={{ fontWeight:700, color:'var(--accent)' }}>{fmtFull(p.price)}</div></div>
                  <div><div style={{ fontSize:11, color:'var(--t3)' }}>Cost</div><div style={{ fontWeight:700, color:'var(--t2)' }}>{fmtFull(p.cost)}</div></div>
                  <div><div style={{ fontSize:11, color:'var(--t3)' }}>Profit/Unit</div><div style={{ fontWeight:700, color:'var(--green)' }}>{fmtFull(p.price-p.cost)}</div></div>
                  <div><div style={{ fontSize:11, color:'var(--t3)' }}>Units Sold</div><div style={{ fontWeight:700, color:'var(--blue)' }}>{p.sold}</div></div>
                </div>
              </div>
              <div style={{ textAlign:'center', minWidth:100 }}>
                <div style={{ fontSize:28, fontWeight:800, fontFamily:'var(--fd)', color:p.penetration>=50?'var(--green)':'var(--accent)' }}>{p.penetration}%</div>
                <div style={{ fontSize:12, color:'var(--t3)' }}>penetration</div>
                <div className="prog-bar" style={{ marginTop:6 }}>
                  <div className="prog-fill" style={{ width:`${p.penetration}%`, background:p.penetration>=50?'var(--green)':'var(--accent)' }}/>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'credit' && (
        <div className="g2">
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:16 }}>Credit Application</div>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {[['Customer Name','text','John Smith'],['SSN (Last 4)','text','XXXX'],['Annual Income','number','75000'],['Employment Status','text','Employed'],['Employer','text','ABC Corp'],['Years at Job','number','5'],['Monthly Housing','number','1500'],['Requested Amount','number','25000']].map(([l,t,ph])=>(
                <Field key={l} label={l}><input className="inp" type={t} placeholder={ph}/></Field>
              ))}
              <button className="btn btn-primary w-full" style={{ justifyContent:'center', marginTop:4 }} onClick={()=>toast('Credit application submitted for review!','success')}><Icon name="check" size={14}/>Submit Application</button>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <div className="card">
              <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:14, marginBottom:12 }}>Lender Partners</div>
              {['Chase Auto Finance','Wells Fargo Dealer Services','Capital One Auto','TD Auto Finance','Ally Financial','Credit Acceptance'].map(l=>(
                <div key={l} className="flex items-center justify-between" style={{ padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ fontSize:13.5 }}>{l}</span>
                  <Badge type="green">Active</Badge>
                </div>
              ))}
            </div>
            <div className="card">
              <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:14, marginBottom:12 }}>Quick Rate Lookup</div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {[['720-850','Excellent','4.9% - 5.9%','green'],['680-719','Good','5.9% - 7.9%','blue'],['620-679','Fair','7.9% - 12%','amber'],['580-619','Poor','12% - 18%','red'],['<580','Very Poor','18%+ / Subprime','red']].map(([score,grade,rate,color])=>(
                  <div key={score} className="flex items-center justify-between" style={{ padding:'7px 10px', background:'var(--bg3)', borderRadius:8 }}>
                    <span style={{ fontSize:13, fontWeight:600 }}>{score}</span>
                    <Badge type={color}>{grade}</Badge>
                    <span style={{ fontSize:13, color:'var(--t2)' }}>{rate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


export default FinancePage;
