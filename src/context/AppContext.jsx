import { createContext, useContext, useState } from 'react';
import {
  ROLES, MOCK_USERS, VEHICLES, LEADS, DEALS,
  SERVICE_ORDERS, PARTS, CUSTOMERS,
} from '../data/mockData';

const AppCtx = createContext();
export const useApp = () => useContext(AppCtx);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [users, setUsers] = useState([...MOCK_USERS]);
  const [vehicles, setVehicles] = useState([...VEHICLES]);
  const [leads, setLeads] = useState([...LEADS]);
  const [deals, setDeals] = useState([...DEALS]);
  const [serviceOrders, setServiceOrders] = useState([...SERVICE_ORDERS]);
  const [parts, setParts] = useState([...PARTS]);
  const [customers, setCustomers] = useState([...CUSTOMERS]);
  const [notifications, setNotifications] = useState([
    { id:1, type:'info',    title:'New Lead Assigned', msg:'Toyota Camry inquiry from Chris J.', time:'5m ago',  read:false },
    { id:2, type:'success', title:'Deal Closed!',       msg:'Ford F-150 — $53,800',              time:'1h ago',  read:false },
    { id:3, type:'warning', title:'Service Overdue',    msg:'RO-2402 parts still pending',        time:'2h ago',  read:false },
    { id:4, type:'info',    title:'Inventory Alert',    msg:'Low stock: Air Filters (3 units)',   time:'3h ago',  read:true  },
    { id:5, type:'success', title:'Finance Approved',   msg:'Credit approval for Lisa Park',      time:'4h ago',  read:true  },
    { id:6, type:'info',    title:'Vehicle Arrived',    msg:'2024 Kia EV6 GT-Line checked in',   time:'5h ago',  read:true  },
  ]);
  const [toasts, setToasts] = useState([]);

  const login = (email, password) => {
    const found = users.find(u => u.email === email && u.password === password);
    if (found) { setUser(found); return { ok: true }; }
    return { ok: false, error: 'Invalid email or password' };
  };

  const register = (data) => {
    if (users.find(u => u.email === data.email)) return { ok: false, error: 'Email already registered' };
    const nu = {
      id: users.length + 1,
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role || ROLES.SALES_REP,
      avatar: data.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      dept: data.dept || 'Sales',
      phone: data.phone || '',
      joined: new Date().toISOString().slice(0, 10),
    };
    setUsers(p => [...p, nu]);
    return { ok: true };
  };

  const logout = () => { setUser(null); setPage('dashboard'); };

  const toast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(p => [...p, { id, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  };

  const markRead    = (id) => setNotifications(p => p.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = ()   => setNotifications(p => p.map(n => ({ ...n, read: true })));
  const unread      = notifications.filter(n => !n.read).length;
  const addNotif    = (n)  => setNotifications(p => [{ id: Date.now(), ...n, time: 'Just now', read: false }, ...p]);

  return (
    <AppCtx.Provider value={{
      user, login, logout, register,
      page, setPage,
      users,
      vehicles, setVehicles,
      leads, setLeads,
      deals, setDeals,
      serviceOrders, setServiceOrders,
      parts, setParts,
      customers, setCustomers,
      notifications, unread, markRead, markAllRead, addNotif,
      toasts, toast,
    }}>
      {children}
    </AppCtx.Provider>
  );
}
