import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Toast } from './components/ui/shared';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import PageRouter from './components/layout/PageRouter';
import './styles/globals.css';

function AppInner({ authPage, setAuthPage }) {
  const { user, toasts } = useApp();
  return (
    <>
      <Toast toasts={toasts} />
      {!user ? (
        authPage === 'login'
          ? <LoginPage onSwitch={() => setAuthPage('register')} />
          : <RegisterPage onSwitch={() => setAuthPage('login')} />
      ) : (
        <PageRouter />
      )}
    </>
  );
}

export default function App() {
  const [authPage, setAuthPage] = useState('login');
  return (
    <AppProvider>
      <AppInner authPage={authPage} setAuthPage={setAuthPage} />
    </AppProvider>
  );
}
