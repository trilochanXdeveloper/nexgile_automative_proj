import Icon from './Icon';

// ── Formatters ────────────────────────────────────────────────
export const fmt     = (n) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : n >= 1000 ? `$${(n / 1000).toFixed(0)}K` : `$${n}`;
export const fmtFull = (n) => `$${Number(n).toLocaleString()}`;

// ── Avatar ────────────────────────────────────────────────────
export function Avatar({ name = '?', size = 32 }) {
  const colors = ['#f59e0b','#3b82f6','#10b981','#8b5cf6','#ef4444','#22d3ee','#f97316'];
  const bg = colors[(name.charCodeAt(0) || 0) % colors.length];
  return (
    <div className="avatar" style={{
      width: size, height: size,
      background: `${bg}22`, border: `1px solid ${bg}44`,
      fontSize: size * 0.35, color: bg,
    }}>
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}

// ── Badge ─────────────────────────────────────────────────────
export function Badge({ type = 'gray', children }) {
  const map = {
    green: 'badge-green', red: 'badge-red', amber: 'badge-amber',
    blue: 'badge-blue', purple: 'badge-purple', cyan: 'badge-cyan', gray: 'badge-gray',
  };
  return <span className={`badge ${map[type] || 'badge-gray'}`}>{children}</span>;
}

// ── Toast ─────────────────────────────────────────────────────
export function Toast({ toasts }) {
  const icons = { success: 'check', error: 'x', info: 'info', warning: 'warn' };
  const clss  = { success: 'toast-s', error: 'toast-e', info: 'toast-i', warning: 'toast-w' };
  const cols  = { success: 'var(--green)', error: 'var(--red)', info: 'var(--blue)', warning: 'var(--accent)' };
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${clss[t.type] || 'toast-i'}`}>
          <Icon name={icons[t.type] || 'info'} size={16} color={cols[t.type] || 'var(--blue)'} />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────
export function Modal({ title, onClose, children, footer, maxWidth = 560 }) {
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth }}>
        <div className="modal-hd">
          <span className="modal-title">{title}</span>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

// ── Field ─────────────────────────────────────────────────────
export function Field({ label, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}

// ── MiniChart (sparkline) ─────────────────────────────────────
export function MiniChart({ data, color = 'var(--accent)', height = 60 }) {
  const max   = Math.max(...data);
  const min   = Math.min(...data);
  const range = max - min || 1;
  const w = 120, h = height;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * (h - 4) - 2}`)
    .join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── SimpleBarChart ────────────────────────────────────────────
export function SimpleBarChart({ data, valueKey, labelKey, color = 'var(--accent)', height = 160 }) {
  const max = Math.max(...data.map(d => d[valueKey])) || 1;
  const W = 500;
  const H = height;
  const gap = 10;
  const barW = (W - gap * (data.length + 1)) / data.length;

  return (
    <div style={{ width: '100%' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: height, display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {data.map((d, i) => {
          const barH = Math.max(4, (d[valueKey] / max) * (H - 8));
          const x = gap + i * (barW + gap);
          const y = H - barH;
          return (
            <rect
              key={i}
              x={x} y={y}
              width={barW} height={barH}
              rx={4} ry={4}
              fill="url(#barGrad)"
            >
              <title>{d[labelKey]}: {d[valueKey]}</title>
            </rect>
          );
        })}
      </svg>
      <div style={{ display: 'flex', marginTop: 6 }}>
        {data.map((d, i) => (
          <span key={i} style={{ flex: 1, textAlign: 'center', fontSize: 11, color: 'var(--t3)' }}>{d[labelKey]}</span>
        ))}
      </div>
    </div>
  );
}
