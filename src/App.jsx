import React, { useState } from 'react';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { LoginForm } from './components/LoginForm';
import { SignupForm } from './components/SignupForm';
import { MfaVerification } from './components/MfaVerification';
import { ForgotPassword } from './components/ForgotPassword';
import { Dashboard } from './components/Dashboard';
import { Toast } from './components/Toast';
import { SecurityAuditLog } from './components/SecurityAuditLog';
import { Shield, Terminal, Lock } from 'lucide-react';

export function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);

  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState(null);

  const [toast, setToast] = useState(null);

  const [auditLogs, setAuditLogs] = useState([]);
  const [isAuditDrawerOpen, setIsAuditDrawerOpen] = useState(false);

  const showToast = (message, type = 'info', duration = 4000) => {
    setToast({ message, type, duration });
  };

  const addAuditLog = (event, details, severity = 'info') => {
    const newEntry = {
      id: Math.random().toString(36).substring(2, 9),
      event,
      details,
      severity,
      time: new Date().toLocaleTimeString(),
    };
    setAuditLogs((prev) => [newEntry, ...prev]);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentScreen('mfa');
  };

  const handleSignupSuccess = (user) => {
    setCurrentUser(user);
    setCurrentScreen('mfa');
  };

  const handleMfaVerified = (user) => {
    setCurrentUser(user);
    setCurrentScreen('dashboard');
    showToast(`Welcome to ShieldAuth, ${user.name}!`, 'success');
  };

  const handleLogout = () => {
    addAuditLog('USER_LOGOUT', `User ${currentUser?.email || ''} terminated session.`, 'info');
    setCurrentUser(null);
    setCurrentScreen('login');
    showToast('Signed out safely.', 'info');
  };

  return (
    <div style={{ minHeight: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '24px' }}>
      
      <BackgroundCanvas />

      <Toast toast={toast} onClose={() => setToast(null)} />

      <SecurityAuditLog
        isOpen={isAuditDrawerOpen}
        onClose={() => setIsAuditDrawerOpen(false)}
        logs={auditLogs}
        onClear={() => setAuditLogs([])}
      />

      <header style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        padding: '10px 22px',
        borderRadius: '99px',
        background: 'rgba(18, 24, 38, 0.6)',
        backdropFilter: 'blur(24px) saturate(180%)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '1.05rem', color: '#ffffff', letterSpacing: '-0.02em' }}>
          <Shield size={22} color="#6366f1" />
          Shield<span style={{ color: '#6366f1' }}>Auth</span>
        </div>

        <div style={{ height: '16px', width: '1px', background: 'rgba(255, 255, 255, 0.15)' }} />

        <button
          onClick={() => setIsAuditDrawerOpen(true)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.82rem',
            fontWeight: 600
          }}
        >
          <Terminal size={16} color="#a5b4fc" />
          Audit Logs
          {auditLogs.length > 0 && (
            <span style={{
              background: '#6366f1',
              color: '#ffffff',
              borderRadius: '99px',
              padding: '2px 7px',
              fontSize: '0.7rem',
              fontWeight: 700
            }}>
              {auditLogs.length}
            </span>
          )}
        </button>
      </header>

      <main style={{ zIndex: 10, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '60px' }}>
        {currentScreen === 'login' && (
          <LoginForm
            onLoginSuccess={handleLoginSuccess}
            onNavigate={(screen) => setCurrentScreen(screen)}
            showToast={showToast}
            addAuditLog={addAuditLog}
            failedAttempts={failedAttempts}
            setFailedAttempts={setFailedAttempts}
            lockoutUntil={lockoutUntil}
            setLockoutUntil={setLockoutUntil}
          />
        )}

        {currentScreen === 'signup' && (
          <SignupForm
            onSignupSuccess={handleSignupSuccess}
            onNavigate={(screen) => setCurrentScreen(screen)}
            showToast={showToast}
            addAuditLog={addAuditLog}
          />
        )}

        {currentScreen === 'mfa' && (
          <MfaVerification
            user={currentUser || { email: 'alex@shield.io' }}
            onVerified={handleMfaVerified}
            onCancel={() => setCurrentScreen('login')}
            showToast={showToast}
            addAuditLog={addAuditLog}
          />
        )}

        {currentScreen === 'forgot-password' && (
          <ForgotPassword
            onNavigate={(screen) => setCurrentScreen(screen)}
            showToast={showToast}
            addAuditLog={addAuditLog}
          />
        )}

        {currentScreen === 'dashboard' && (
          <Dashboard
            user={currentUser || { name: 'Alex Vance', email: 'alex@shield.io' }}
            onLogout={handleLogout}
            showToast={showToast}
            addAuditLog={addAuditLog}
          />
        )}
      </main>

      <footer style={{
        position: 'fixed',
        bottom: '16px',
        fontSize: '0.78rem',
        color: 'var(--text-dim)',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <Lock size={12} /> Encrypted with AES-256 & TLS 1.3 • Apple Liquid Glass UI Design
      </footer>

    </div>
  );
}

export default App;
