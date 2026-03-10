import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Icon from '../ui/Icon';
import { ROLES } from '../../data/mockData';

function Sidebar() {
  const { page, setPage, user, unread } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  const allNav = [
    { section: 'Main', items: [
      { id: 'dashboard', label: 'Dashboard',   icon: 'dashboard' },
      { id: 'inventory', label: 'Inventory',   icon: 'car' },
      { id: 'leads',     label: 'Leads',       icon: 'leads', badge: unread > 0 ? unread : null },
      { id: 'deals',     label: 'Deals',       icon: 'deals' },
    ]},
    { section: 'Operations', items: [
      { id: 'customers', label: 'Customers',     icon: 'customers' },
      { id: 'service',   label: 'Service',       icon: 'service' },
      { id: 'parts',     label: 'Parts',         icon: 'parts' },
      { id: 'finance',   label: 'Finance & F&I', icon: 'finance' },
    ]},
    { section: 'Analytics', items: [
      { id: 'reports',  label: 'Reports',  icon: 'reports' },
    ]},
    { section: 'Admin', items: [
      { id: 'settings', label: 'Settings', icon: 'settings' },
    ]},
  ];

  const roleAccess = {
    [ROLES.ADMIN]:     ['dashboard','inventory','leads','deals','customers','service','parts','finance','reports','settings'],
    [ROLES.SALES_MGR]: ['dashboard','inventory','leads','deals','customers','finance','reports','settings'],
    [ROLES.SALES_REP]: ['dashboard','inventory','leads','deals','customers'],
    [ROLES.SERVICE]:   ['dashboard','service','parts','customers'],
    [ROLES.FINANCE]:   ['dashboard','deals','finance','customers','reports'],
    [ROLES.PARTS]:     ['dashboard','parts','service'],
  };
  const allowed = roleAccess[user?.role] || ['dashboard'];

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

      {/* Logo */}
      <div className="sidebar-logo" style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div className="logo-icon">N</div>
        {!collapsed && (
          <div className="logo-text">
            <span>Nex</span>gile{' '}
            <span style={{ color: 'var(--t2)', fontSize: 12, fontWeight: 400 }}>DMS</span>
          </div>
        )}
        <button
          style={{
            marginLeft: collapsed ? 0 : 'auto',
            background: 'none', border: 'none',
            cursor: 'pointer', color: 'var(--t2)',
            display: 'flex', alignItems: 'center',
            padding: 4, borderRadius: 6,
          }}
          onClick={() => setCollapsed(p => !p)}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          <Icon name="menu" size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        {allNav.map(section => {
          const visible = section.items.filter(i => allowed.includes(i.id));
          if (!visible.length) return null;
          return (
            <div key={section.section} className="nav-section">
              {!collapsed && (
                <div className="nav-section-label">{section.section}</div>
              )}
              {visible.map(item => (
                <button
                  key={item.id}
                  className={`nav-item ${page === item.id ? 'active' : ''}`}
                  onClick={() => setPage(item.id)}
                  title={collapsed ? item.label : ''}
                  style={{ justifyContent: collapsed ? 'center' : 'flex-start', position: 'relative' }}
                >
                  <Icon name={item.icon} size={17} />
                  {!collapsed && <span>{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className="nav-badge">{item.badge}</span>
                  )}
                  {collapsed && item.badge && (
                    <span style={{
                      position: 'absolute', top: 4, right: 4,
                      width: 8, height: 8, borderRadius: '50%',
                      background: 'var(--red)', border: '2px solid var(--bg2)',
                    }} />
                  )}
                </button>
              ))}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{
        padding: collapsed ? '12px 8px' : '12px 16px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: collapsed ? 'center' : 'flex-start',
      }}>
        {!collapsed && (
          <div style={{ fontSize: 11, color: 'var(--t3)' }}>Nexgile DMS v2.0 • 2024</div>
        )}
        {collapsed && (
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)' }} />
        )}
      </div>
    </div>
  );
}

export default Sidebar;