import { useApp } from '../../context/AppContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Dashboard from '../pages/Dashboard';
import Inventory from '../pages/Inventory';
import LeadsPage from '../pages/LeadsPage';
import DealsPage from '../pages/DealsPage';
import ServicePage from '../pages/ServicePage';
import PartsPage from '../pages/PartsPage';
import FinancePage from '../pages/FinancePage';
import CustomersPage from '../pages/CustomersPage';
import ReportsPage from '../pages/ReportsPage';
import SettingsPage from '../pages/SettingsPage';

const pages = {
  dashboard: <Dashboard />,
  inventory: <Inventory />,
  leads:     <LeadsPage />,
  deals:     <DealsPage />,
  service:   <ServicePage />,
  parts:     <PartsPage />,
  finance:   <FinancePage />,
  customers: <CustomersPage />,
  reports:   <ReportsPage />,
  settings:  <SettingsPage />,
};

const titles = {
  dashboard: 'Dashboard',
  inventory: 'Vehicle Inventory',
  leads:     'Lead Management',
  deals:     'Deal Processing',
  service:   'Service Operations',
  parts:     'Parts Inventory',
  finance:   'Finance & F&I',
  customers: 'Customer CRM',
  reports:   'Reports & Analytics',
  settings:  'Settings',
};

export default function PageRouter() {
  const { page } = useApp();
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <Topbar title={titles[page] || 'Dashboard'} />
        <div className="page-content">
          {pages[page] || <Dashboard />}
        </div>
      </div>
    </div>
  );
}
