# Nexgile DMS — Automotive Retail Portal

A full-featured Dealer Management System frontend built with React.js.

## 🚀 Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Demo Credentials

| Role             | Email                    | Password     |
|------------------|--------------------------|--------------|
| Admin            | admin@nexgile.com        | admin123     |
| Sales Manager    | sales@nexgile.com        | sales123     |
| Sales Rep        | rep@nexgile.com          | rep123       |
| Service Advisor  | service@nexgile.com      | service123   |
| Finance Manager  | finance@nexgile.com      | finance123   |

---

## 📁 Project Structure

```
src/
├── App.jsx                         # Root component + auth routing
├── index.jsx                       # React DOM entry point
│
├── styles/
│   └── globals.css                 # Design system, CSS variables, all styles
│
├── data/
│   └── mockData.js                 # All mock data (vehicles, deals, leads, etc.)
│
├── context/
│   └── AppContext.jsx              # Global state (auth, page routing, CRUD)
│
└── components/
    ├── ui/
    │   ├── Icon.jsx                # Inline SVG icon library
    │   └── shared.jsx              # Avatar, Badge, Toast, Modal, Field, Charts
    │
    ├── layout/
    │   ├── Sidebar.jsx             # Collapsible role-based sidebar nav
    │   ├── Topbar.jsx              # Search, notifications, profile dropdown
    │   └── PageRouter.jsx          # Maps page state to page components
    │
    ├── auth/
    │   ├── LoginPage.jsx           # Role-based login with demo credentials
    │   └── RegisterPage.jsx        # New user registration
    │
    └── pages/
        ├── Dashboard.jsx           # KPI cards, charts, live snapshots
        ├── Inventory.jsx           # Vehicle inventory grid/list + add modal
        ├── LeadsPage.jsx           # Lead scoring, pipeline, CRM
        ├── DealsPage.jsx           # Kanban pipeline + deal calculator
        ├── ServicePage.jsx         # Repair orders, bay status
        ├── PartsPage.jsx           # Parts inventory, low-stock alerts
        ├── FinancePage.jsx         # Payment calc, F&I products, credit apps
        ├── CustomersPage.jsx       # Customer CRM with credit scores
        ├── ReportsPage.jsx         # Sales/Service/Inventory/F&I analytics
        └── SettingsPage.jsx        # Profile, users, integrations, notifications
```

---

## ✨ Features

- **Role-Based Access Control** — 5 roles, each with scoped sidebar navigation
- **Vehicle Inventory** — Grid + list view, add/edit vehicles, status tracking
- **Lead Management** — Lead scoring (0–100), pipeline stages, assignment
- **Deal Processing** — Kanban pipeline, deal calculator, F&I integration
- **Service Operations** — Repair orders, tech assignment, parts tracking
- **Parts Inventory** — Low-stock alerts, auto-reorder buttons
- **Finance & F&I** — Payment calculator, credit applications, lender rates
- **Customer CRM** — Credit scores, purchase history, contact logging
- **Reports & Analytics** — Bar charts, KPIs, salesperson leaderboards
- **Settings** — Profile, system users, integrations, notification preferences
- **Global Search** — Live search across vehicles, customers, leads
- **Notification Center** — Real-time alerts with read/unread state
- **Toast Notifications** — Feedback for all user actions
