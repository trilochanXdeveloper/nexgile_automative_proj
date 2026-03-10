import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Avatar, Badge, SimpleBarChart, fmt, fmtFull } from '../ui/shared';
import { VEHICLES, DEALS, FI_PRODUCTS, MONTHLY_REV } from '../../data/mockData';

function ReportsPage() {
  const { toast } = useApp();
  const [tab, setTab] = useState('sales');

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Reports & Analytics</h2>
        <button className="btn btn-primary btn-sm" onClick={()=>toast('Report exported as PDF!','success')}><Icon name="download" size={14}/>Export PDF</button>
      </div>
      <div className="tabs">
        {['sales','service','inventory','fi','kpis'].map(t=><button key={t} className={`tab ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t.toUpperCase()}</button>)}
      </div>

      {tab === 'sales' && (
        <>
          <div className="g4" style={{ marginBottom:20 }}>
            {[
              { label:'MTD Revenue', val:'$1,050,000', chg:'+8.4%', up:true, color:'var(--accent)' },
              { label:'MTD Units', val:'54', chg:'+14.9%', up:true, color:'var(--green)' },
              { label:'Avg Selling Price', val:'$38,900', chg:'+2.1%', up:true, color:'var(--blue)' },
              { label:'Gross/Unit', val:'$6,420', chg:'+3.2%', up:true, color:'var(--purple)' },
            ].map((s,i)=>(
              <div key={i} className="stat-card" style={{ '--ac':s.color }}>
                <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
                <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
                <div style={{ fontSize:12, color:s.up?'var(--green)':'var(--red)', marginTop:6, display:'flex', alignItems:'center', gap:3 }}>
                  <Icon name={s.up?'arrow_up':'arrow_down'} size={11}/>{s.chg}
                </div>
              </div>
            ))}
          </div>
          <div className="g2">
            <div className="card">
              <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Revenue by Month</div>
              <SimpleBarChart data={MONTHLY_REV} valueKey="rev" labelKey="m" color="var(--accent)" height={160}/>
            </div>
            <div className="card">
              <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Units Sold by Month</div>
              <SimpleBarChart data={MONTHLY_REV} valueKey="units" labelKey="m" color="var(--blue)" height={160}/>
            </div>
          </div>
          <div className="card mt-4">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Salesperson Performance</div>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead><tr><th>Salesperson</th><th>Units Sold</th><th>Revenue</th><th>Gross</th><th>F&I Profit</th><th>Total Profit</th><th>Rank</th></tr></thead>
              <tbody>
                {[['Sarah Chen',32,fmtFull(1240000),fmtFull(199000),fmtFull(42000),'#1'],['James Wilson',22,fmtFull(856000),fmtFull(141000),fmtFull(28000),'#2']].map(([name,units,rev,gross,fi,rank])=>(
                  <tr key={name}>
                    <td><div className="flex items-center gap-2"><Avatar name={name} size={28}/><span style={{ fontWeight:600 }}>{name}</span></div></td>
                    <td style={{ fontWeight:700, fontFamily:'var(--fd)' }}>{units}</td>
                    <td style={{ color:'var(--accent)', fontWeight:600 }}>{rev}</td>
                    <td style={{ color:'var(--green)', fontWeight:600 }}>{gross}</td>
                    <td style={{ color:'var(--purple)', fontWeight:600 }}>{fi}</td>
                    <td><span style={{ fontFamily:'var(--fd)', fontWeight:800, fontSize:18, color:'var(--accent)' }}>{rank}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'service' && (
        <>
          <div className="g4" style={{ marginBottom:20 }}>
            {[['MTD ROs','255','+6.3%',true,'var(--accent)'],['MTD Revenue',fmt(124000),'+3.2%',true,'var(--green)'],['Avg RO Value','$486','+2.1%',true,'var(--blue)'],['CSI Score','94.2','+1.1%',true,'var(--purple)']].map(([l,v,c,u,col])=>(
              <div key={l} className="stat-card" style={{ '--ac':col }}>
                <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:col }}>{v}</div>
                <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{l}</div>
                <div style={{ fontSize:12, color:u?'var(--green)':'var(--red)', marginTop:6, display:'flex', alignItems:'center', gap:3 }}><Icon name={u?'arrow_up':'arrow_down'} size={11}/>{c}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Service Revenue by Month</div>
            <SimpleBarChart data={[{m:'Aug',r:98000},{m:'Sep',r:104000},{m:'Oct',r:92000},{m:'Nov',r:118000},{m:'Dec',r:131000},{m:'Jan',r:124000}]} valueKey="r" labelKey="m" color="var(--purple)" height={160}/>
          </div>
        </>
      )}

      {tab === 'inventory' && (
        <div className="card">
          <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:16 }}>Inventory Aging Report</div>
          {VEHICLES.map(v=>(
            <div key={v.id} className="kpi-row">
              <span className="kpi-label" style={{ width:220 }}>{v.year} {v.make} {v.model}</span>
              <div className="kpi-bar-wrap">
                <div className="prog-bar">
                  <div className="prog-fill" style={{ width:`${Math.min(v.days/60*100,100)}%`, background:v.days>30?'var(--red)':v.days>14?'var(--accent)':'var(--green)' }}/>
                </div>
              </div>
              <span style={{ fontWeight:700, color:v.days>30?'var(--red)':v.days>14?'var(--accent)':'var(--green)', fontSize:13, width:60, textAlign:'right' }}>{v.days}d</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'fi' && (
        <div>
          <div className="g2" style={{ marginBottom:16 }}>
            <div className="card" style={{ textAlign:'center' }}>
              <div style={{ fontSize:36, fontWeight:800, fontFamily:'var(--fd)', color:'var(--purple)' }}>64%</div>
              <div style={{ color:'var(--t2)', fontSize:13.5, marginTop:4 }}>Overall F&I Penetration</div>
            </div>
            <div className="card" style={{ textAlign:'center' }}>
              <div style={{ fontSize:36, fontWeight:800, fontFamily:'var(--fd)', color:'var(--green)' }}>{fmtFull(Math.round(DEALS.reduce((a,d)=>a+(d.fiProfit||0),0)/DEALS.length))}</div>
              <div style={{ color:'var(--t2)', fontSize:13.5, marginTop:4 }}>Average F&I Per Deal</div>
            </div>
          </div>
          {FI_PRODUCTS.map(p=>(
            <div key={p.id} className="card mb-2" style={{ display:'flex', alignItems:'center', gap:16, padding:'14px 18px' }}>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700 }}>{p.name}</div>
                <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:2 }}>{p.sold} units sold • {fmtFull((p.price-p.cost)*p.sold)} total profit</div>
              </div>
              <div style={{ textAlign:'center', minWidth:80 }}>
                <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:'var(--purple)' }}>{p.penetration}%</div>
                <div className="prog-bar" style={{ marginTop:4 }}>
                  <div className="prog-fill" style={{ width:`${p.penetration}%`, background:'var(--purple)' }}/>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'kpis' && (
        <div className="g2">
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Operational KPIs</div>
            {[['Avg Days in Stock','12.4 days','Target: <20 days','green'],['Lead Response Time','47 min','Target: <60 min','green'],['Lead Conversion Rate','18.2%','Target: 15%','green'],['CSI Score','94.2/100','Target: 90+','green'],['Service Retention','73%','Target: 70%','green'],['Gross Profit/Unit','$6,420','Target: $6,000','green']].map(([l,v,t,c])=>(
              <div key={l} className="flex items-center justify-between" style={{ padding:'10px 0', borderBottom:'1px solid var(--border)' }}>
                <div><div style={{ fontSize:13.5, fontWeight:500 }}>{l}</div><div style={{ fontSize:11.5, color:'var(--t3)' }}>{t}</div></div>
                <Badge type={c}>{v}</Badge>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15, marginBottom:14 }}>Revenue KPIs</div>
            {[['Monthly Revenue vs Target','$1.05M / $1.1M','95.5%'],['F&I Revenue','$9,250','MTD'],['Service Revenue','$124,000','MTD'],['Parts Revenue','$31,200','MTD'],['Total Gross Profit','$346,700','MTD']].map(([l,v,sub])=>(
              <div key={l} className="flex items-center justify-between" style={{ padding:'10px 0', borderBottom:'1px solid var(--border)' }}>
                <div><div style={{ fontSize:13.5, fontWeight:500 }}>{l}</div><div style={{ fontSize:11.5, color:'var(--t3)' }}>{sub}</div></div>
                <div style={{ fontWeight:700, color:'var(--accent)', fontFamily:'var(--fd)', fontSize:14 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


export default ReportsPage;
