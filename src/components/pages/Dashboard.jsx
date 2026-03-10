import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Avatar, Badge, MiniChart, SimpleBarChart, fmt, fmtFull } from '../ui/shared';
import { VEHICLES, DEALS, MONTHLY_REV } from '../../data/mockData';

function Dashboard() {
  const { user, vehicles, deals, leads, serviceOrders, toast } = useApp();

  const kpis = [
    { label:'Monthly Revenue', value:fmtFull(1050000), change:'+8.4%', up:true, icon:'deals', color:'var(--accent)', bg:'var(--adim)', spark:[870,920,880,1020,1180,1050] },
    { label:'Units Sold', value:'54', change:'+14.9%', up:true, icon:'car', color:'var(--blue)', bg:'var(--bdim)', spark:[39,42,47,39,52,61] },
    { label:'Avg Deal Gross', value:'$6,420', change:'+3.2%', up:true, icon:'award', color:'var(--green)', bg:'var(--gdim)', spark:[5800,6100,5900,6300,6800,6420] },
    { label:'Service Orders', value:'255', change:'-4.9%', up:false, icon:'service', color:'var(--purple)', bg:'var(--pdim)', spark:[210,224,198,241,268,255] },
  ];

  const recentDeals = deals.slice(0,4);
  const recentLeads = leads.slice(0,4);
  const statusColor = { available:'green', reserved:'amber', sold:'blue', in_progress:'amber', waiting_parts:'red', complete:'green', scheduled:'blue', new:'blue', contacted:'amber', qualified:'green', negotiation:'amber', closed_won:'green', fi_review:'purple', credit_app:'cyan', delivery:'green' };
  const statusLabel = { available:'Available', reserved:'Reserved', sold:'Sold', in_progress:'In Progress', waiting_parts:'Waiting Parts', complete:'Complete', scheduled:'Scheduled', new:'New', contacted:'Contacted', qualified:'Qualified', negotiation:'Negotiation', closed_won:'Closed', fi_review:'F&I Review', credit_app:'Credit App', delivery:'Delivery' };

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <div>
          <h2 className="sec-title">Good {new Date().getHours()<12?'Morning':'Afternoon'}, {user?.name?.split(' ')[0]} 👋</h2>
          <p style={{ color:'var(--t2)', fontSize:13.5, marginTop:4 }}>Here's what's happening at the dealership today</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={()=>toast('Report generated!','success')}><Icon name="download" size={14}/>Export Report</button>
      </div>

      {/* KPI Cards */}
      <div className="g-kpi">
        {kpis.map((k,i) => (
          <div key={i} className="stat-card" style={{ '--ac':k.color }}>
            <div className="flex justify-between items-center" style={{ marginBottom:12 }}>
              <div className="stat-icon" style={{ background:k.bg }}><Icon name={k.icon} size={20} color={k.color}/></div>
              <MiniChart data={k.spark} color={k.color} height={44}/>
            </div>
            <div className="stat-val">{k.value}</div>
            <div className="stat-lbl">{k.label}</div>
            <div className={`stat-chg ${k.up?'':'stat-down'}`} style={{ color:k.up?'var(--green)':'var(--red)' }}>
              <Icon name={k.up?'arrow_up':'arrow_down'} size={12}/>{k.change} vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="g2" style={{ marginBottom:20 }}>
        <div className="card">
          <div className="sec-hd" style={{ marginBottom:14 }}>
            <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15 }}>Monthly Revenue</span>
            <Badge type="green">↑ 8.4%</Badge>
          </div>
          <SimpleBarChart data={MONTHLY_REV} valueKey="rev" labelKey="m" color="var(--accent)" height={140}/>
        </div>
        <div className="card">
          <div className="sec-hd" style={{ marginBottom:14 }}>
            <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15 }}>Units Sold</span>
            <Badge type="blue">6 months</Badge>
          </div>
          <SimpleBarChart data={MONTHLY_REV} valueKey="units" labelKey="m" color="var(--blue)" height={140}/>
        </div>
      </div>

      {/* Recent Deals + Leads */}
      <div className="g2" style={{ marginBottom:20 }}>
        <div className="card">
          <div className="sec-hd" style={{ marginBottom:14 }}>
            <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15 }}>Active Deals</span>
            <Badge type="amber">{deals.length} open</Badge>
          </div>
          <div className="tbl-wrap">
            {recentDeals.map(d => (
              <div key={d.id} className="flex items-center gap-3" style={{ padding:'10px 0', borderBottom:'1px solid var(--border)' }}>
                <Avatar name={d.customer} size={34}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13.5, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{d.customer}</div>
                  <div style={{ fontSize:12, color:'var(--t2)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{d.vehicle}</div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:'var(--accent)', fontFamily:'var(--fd)' }}>{fmtFull(d.salePrice)}</div>
                  <Badge type={statusColor[d.status]||'gray'}>{statusLabel[d.status]||d.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="sec-hd" style={{ marginBottom:14 }}>
            <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15 }}>Hot Leads</span>
            <Badge type="red">{leads.filter(l=>l.score>80).length} high-score</Badge>
          </div>
          {recentLeads.map(l => (
            <div key={l.id} className="flex items-center gap-3" style={{ padding:'10px 0', borderBottom:'1px solid var(--border)' }}>
              <Avatar name={l.name} size={34}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13.5, fontWeight:600 }}>{l.name}</div>
                <div style={{ fontSize:12, color:'var(--t2)' }}>{l.interest} • {l.source}</div>
              </div>
              <div style={{ textAlign:'right', flexShrink:0 }}>
                <div style={{ fontSize:18, fontWeight:800, color:l.score>=80?'var(--green)':l.score>=65?'var(--accent)':'var(--red)', fontFamily:'var(--fd)' }}>{l.score}</div>
                <div style={{ fontSize:11, color:'var(--t3)' }}>lead score</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service + Inventory */}
      <div className="g2">
        <div className="card">
          <div className="sec-hd" style={{ marginBottom:14 }}>
            <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15 }}>Service Bay Status</span>
          </div>
          {serviceOrders.slice(0,4).map(s => (
            <div key={s.id} className="flex items-center gap-3" style={{ padding:'9px 0', borderBottom:'1px solid var(--border)' }}>
              <div style={{ fontSize:20 }}>🔧</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13.5, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{s.id} — {s.customer}</div>
                <div style={{ fontSize:12, color:'var(--t2)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{s.desc}</div>
              </div>
              <Badge type={statusColor[s.status]||'gray'}>{statusLabel[s.status]||s.status}</Badge>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="sec-hd" style={{ marginBottom:14 }}>
            <span style={{ fontFamily:'var(--fd)', fontWeight:700, fontSize:15 }}>Inventory Snapshot</span>
          </div>
          {[
            { label:'New Vehicles', val: vehicles.filter(v=>v.type==='new').length, total:vehicles.length, color:'var(--green)' },
            { label:'Used Vehicles', val: vehicles.filter(v=>v.type==='used').length, total:vehicles.length, color:'var(--blue)' },
            { label:'Available', val: vehicles.filter(v=>v.status==='available').length, total:vehicles.length, color:'var(--accent)' },
            { label:'Reserved/Sold', val: vehicles.filter(v=>v.status!=='available').length, total:vehicles.length, color:'var(--purple)' },
          ].map((row,i) => (
            <div key={i} className="kpi-row">
              <span className="kpi-label">{row.label}</span>
              <div className="kpi-bar-wrap">
                <div className="prog-bar"><div className="prog-fill" style={{ width:`${(row.val/row.total)*100}%`, background:row.color }}/></div>
              </div>
              <span className="kpi-val" style={{ color:row.color }}>{row.val}</span>
            </div>
          ))}
          <div className="divider"/>
          <div className="flex items-center gap-2 mt-2">
            <div style={{ flex:1, textAlign:'center' }}>
              <div style={{ fontSize:24, fontWeight:800, fontFamily:'var(--fd)', color:'var(--accent)' }}>{vehicles.length}</div>
              <div style={{ fontSize:12, color:'var(--t3)' }}>Total Units</div>
            </div>
            <div style={{ width:1, height:40, background:'var(--border)' }}/>
            <div style={{ flex:1, textAlign:'center' }}>
              <div style={{ fontSize:24, fontWeight:800, fontFamily:'var(--fd)', color:'var(--green)' }}>{fmt(vehicles.reduce((a,v)=>a+v.price,0))}</div>
              <div style={{ fontSize:12, color:'var(--t3)' }}>Total Value</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default Dashboard;
