import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { Badge, Modal, Field, fmt } from '../ui/shared';

function PartsPage() {
  const { parts, setParts, toast } = useApp();
  const [search, setSearch]       = useState('');
  const [showAdd, setShowAdd]     = useState(false);
  const [showOrder, setShowOrder] = useState(false);
  const [orderPart, setOrderPart] = useState(null);   // null = order all low-stock
  const [orderQty, setOrderQty]   = useState(20);

  const [form, setForm] = useState({
    name:'', number:'', category:'Filters', qty:'', minQty:'',
    cost:'', retail:'', supplier:'', location:''
  });

  const filtered  = parts.filter(p =>
    !search || `${p.name} ${p.number} ${p.category} ${p.supplier}`
      .toLowerCase().includes(search.toLowerCase())
  );
  const lowStock = parts.filter(p => p.qty <= p.minQty);

  const handleAdd = () => {
    if (!form.name || !form.number) { toast('Name and part number required', 'error'); return; }
    setParts(p => [...p, {
      id: `PT-${String(p.length + 1).padStart(3, '0')}`,
      ...form,
      qty: Number(form.qty), minQty: Number(form.minQty),
      cost: Number(form.cost), retail: Number(form.retail),
    }]);
    setShowAdd(false);
    setForm({ name:'', number:'', category:'Filters', qty:'', minQty:'', cost:'', retail:'', supplier:'', location:'' });
    toast('Part added to inventory!', 'success');
  };

  const handleOrder = () => {
    const qty = Number(orderQty);
    if (!qty || qty < 1) { toast('Enter a valid quantity', 'error'); return; }
    if (orderPart) {
      // Order for a single specific part
      setParts(prev => prev.map(x => x.id === orderPart.id ? { ...x, qty: x.qty + qty } : x));
      toast(`Ordered ${qty}x ${orderPart.name}`, 'success');
    } else {
      // Order for all low-stock parts
      setParts(prev => prev.map(x =>
        x.qty <= x.minQty ? { ...x, qty: x.qty + qty } : x
      ));
      toast(`Restocked ${lowStock.length} low-stock parts (+${qty} each)`, 'success');
    }
    setShowOrder(false);
    setOrderPart(null);
    setOrderQty(20);
  };

  const openOrderModal = (part = null) => {
    setOrderPart(part);
    setOrderQty(part ? 10 : 20);
    setShowOrder(true);
  };

  return (
    <div style={{ animation:'fadeUp 0.4s ease' }}>
      <div className="sec-hd">
        <h2 className="sec-title">Parts Inventory</h2>
        <div className="flex gap-2">
          <button className="btn btn-sec btn-sm" onClick={() => openOrderModal()}>
            <Icon name="truck" size={14}/> Order Parts
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(true)}>
            <Icon name="plus" size={14}/> Add Part
          </button>
        </div>
      </div>

      {/* Low stock alert */}
      {lowStock.length > 0 && (
        <div style={{ background:'var(--rdim)', border:'1px solid rgba(239,68,68,0.25)', borderRadius:12, padding:'12px 16px', marginBottom:16, display:'flex', alignItems:'center', gap:10 }}>
          <Icon name="warn" size={18} color="var(--red)"/>
          <span style={{ fontSize:13.5, flex:1 }}>
            <strong style={{ color:'var(--red)' }}>{lowStock.length} parts</strong> below minimum stock: {lowStock.map(p => p.name).join(', ')}
          </span>
          <button className="btn btn-danger btn-sm" onClick={() => openOrderModal()}>
            Restock All
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="g4" style={{ marginBottom:20 }}>
        {[
          { label:'Total SKUs',            val: parts.length,                                              color:'var(--accent)' },
          { label:'Low Stock',             val: lowStock.length,                                           color:'var(--red)'    },
          { label:'Total Inventory Value', val: fmt(parts.reduce((a,p) => a + p.cost   * p.qty, 0)),      color:'var(--green)'  },
          { label:'Retail Value',          val: fmt(parts.reduce((a,p) => a + p.retail * p.qty, 0)),      color:'var(--blue)'   },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding:'14px 18px', borderLeft:`3px solid ${s.color}` }}>
            <div style={{ fontSize:22, fontWeight:800, fontFamily:'var(--fd)', color:s.color }}>{s.val}</div>
            <div style={{ fontSize:12.5, color:'var(--t2)', marginTop:3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card" style={{ padding:0 }}>
        <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)' }}>
          <div className="search-wrap" style={{ maxWidth:360 }}>
            <span className="search-icon"><Icon name="search" size={14}/></span>
            <input className="search-input" placeholder="Search parts…" value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
        </div>
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Part</th><th>Part #</th><th>Category</th>
                <th>Qty</th><th>Min</th><th>Cost</th><th>Retail</th>
                <th>Supplier</th><th>Location</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight:600 }}>{p.name}</td>
                  <td style={{ fontSize:12, fontFamily:'monospace', color:'var(--t2)' }}>{p.number}</td>
                  <td><Badge type="gray">{p.category}</Badge></td>
                  <td>
                    <span style={{ fontWeight:700, color: p.qty <= p.minQty ? 'var(--red)' : 'var(--green)', fontSize:15, fontFamily:'var(--fd)' }}>{p.qty}</span>
                    {p.qty <= p.minQty && <span style={{ fontSize:11, color:'var(--red)', marginLeft:4 }}>⚠ Low</span>}
                  </td>
                  <td style={{ color:'var(--t3)' }}>{p.minQty}</td>
                  <td style={{ color:'var(--t2)' }}>${p.cost.toFixed(2)}</td>
                  <td style={{ color:'var(--accent)', fontWeight:600 }}>${p.retail.toFixed(2)}</td>
                  <td style={{ fontSize:12, color:'var(--t2)' }}>{p.supplier}</td>
                  <td style={{ fontSize:12, color:'var(--t3)' }}>{p.location}</td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-sec btn-sm" onClick={() => openOrderModal(p)} title="Order this part">
                        <Icon name="truck" size={12}/>
                      </button>
                      <button className="btn btn-success btn-sm btn-icon" onClick={() => { setParts(prev => prev.map(x => x.id === p.id ? { ...x, qty: x.qty + 10 } : x)); toast(`Added 10x ${p.name}`, 'success'); }}>+10</button>
                      <button className="btn btn-danger btn-sm btn-icon"  onClick={() => { setParts(prev => prev.map(x => x.id === p.id ? { ...x, qty: Math.max(0, x.qty - 1) } : x)); }}>-1</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Parts Modal */}
      {showOrder && (
        <Modal
          title={orderPart ? `Order — ${orderPart.name}` : 'Order Low-Stock Parts'}
          onClose={() => { setShowOrder(false); setOrderPart(null); }}
          footer={
            <>
              <button className="btn btn-sec" onClick={() => { setShowOrder(false); setOrderPart(null); }}>Cancel</button>
              <button className="btn btn-primary" onClick={handleOrder}>
                <Icon name="truck" size={14}/> Place Order
              </button>
            </>
          }
        >
          {!orderPart && lowStock.length > 0 && (
            <div style={{ background:'var(--bg3)', borderRadius:10, padding:'12px 14px', marginBottom:4 }}>
              <div style={{ fontSize:12.5, color:'var(--t2)', marginBottom:8 }}>Parts to restock:</div>
              {lowStock.map(p => (
                <div key={p.id} style={{ display:'flex', justifyContent:'space-between', fontSize:13, padding:'4px 0', borderBottom:'1px solid var(--border)' }}>
                  <span>{p.name}</span>
                  <span style={{ color:'var(--red)', fontWeight:600 }}>Qty: {p.qty} / Min: {p.minQty}</span>
                </div>
              ))}
            </div>
          )}
          {orderPart && (
            <div style={{ background:'var(--bg3)', borderRadius:10, padding:'12px 14px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:13.5 }}>
                <span style={{ color:'var(--t2)' }}>Current Stock</span>
                <span style={{ fontWeight:700, color: orderPart.qty <= orderPart.minQty ? 'var(--red)' : 'var(--green)' }}>{orderPart.qty}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:13.5, marginTop:6 }}>
                <span style={{ color:'var(--t2)' }}>Min Required</span>
                <span style={{ fontWeight:600 }}>{orderPart.minQty}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:13.5, marginTop:6 }}>
                <span style={{ color:'var(--t2)' }}>Supplier</span>
                <span>{orderPart.supplier}</span>
              </div>
            </div>
          )}
          <Field label="Order Quantity">
            <input
              className="inp"
              type="number"
              min="1"
              value={orderQty}
              onChange={e => setOrderQty(e.target.value)}
            />
          </Field>
          {orderPart && (
            <div style={{ fontSize:13, color:'var(--t2)', background:'var(--bg3)', borderRadius:8, padding:'10px 14px' }}>
              Estimated cost: <strong style={{ color:'var(--accent)' }}>${(orderPart.cost * Number(orderQty)).toFixed(2)}</strong>
            </div>
          )}
        </Modal>
      )}

      {/* Add Part Modal */}
      {showAdd && (
        <Modal
          title="Add Part"
          onClose={() => setShowAdd(false)}
          footer={
            <>
              <button className="btn btn-sec" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>
                <Icon name="plus" size={14}/> Add Part
              </button>
            </>
          }
        >
          <div className="g2">
            <Field label="Part Name *"><input className="inp" placeholder="Oil Filter - Toyota" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}/></Field>
            <Field label="Part Number *"><input className="inp" placeholder="TOY-90915-YZZD4" value={form.number} onChange={e => setForm(p => ({ ...p, number: e.target.value }))}/></Field>
            <Field label="Category">
              <select className="inp" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                <option>Filters</option><option>Brakes</option><option>Wipers</option>
                <option>Ignition</option><option>Fluids</option><option>Electrical</option><option>Suspension</option>
              </select>
            </Field>
            <Field label="Supplier"><input className="inp" placeholder="Supplier name" value={form.supplier} onChange={e => setForm(p => ({ ...p, supplier: e.target.value }))}/></Field>
            <Field label="Quantity"><input className="inp" type="number" placeholder="0" value={form.qty} onChange={e => setForm(p => ({ ...p, qty: e.target.value }))}/></Field>
            <Field label="Min Quantity"><input className="inp" type="number" placeholder="5" value={form.minQty} onChange={e => setForm(p => ({ ...p, minQty: e.target.value }))}/></Field>
            <Field label="Cost ($)"><input className="inp" type="number" step="0.01" placeholder="0.00" value={form.cost} onChange={e => setForm(p => ({ ...p, cost: e.target.value }))}/></Field>
            <Field label="Retail Price ($)"><input className="inp" type="number" step="0.01" placeholder="0.00" value={form.retail} onChange={e => setForm(p => ({ ...p, retail: e.target.value }))}/></Field>
          </div>
          <Field label="Shelf Location"><input className="inp" placeholder="Shelf A-01" value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))}/></Field>
        </Modal>
      )}
    </div>
  );
}

export default PartsPage;
