import React, { useState, useEffect } from 'react';
import { ShieldCheck, LogOut, User, Lock, Activity, Cpu, Key, Clock, ShieldAlert, CheckCircle2, Copy } from 'lucide-react';
import { createMockToken } from '../utils/security';

export const Dashboard = ({ user, onLogout, showToast, addAuditLog }) => {
  const [sessionTime, setSessionTime] = useState(300);
  const [token, setToken] = useState('');
  const [copiedToken, setCopiedToken] = useState(false);

  useEffect(() => {
    const mockJwt = createMockToken(user);
    setToken(mockJwt);
    addAuditLog('SESSION_INITIALIZED', `JWT Session active for ${user.email}`, 'success');

    const interval = setInterval(() => {
      setSessionTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          addAuditLog('SESSION_EXPIRED', `Inactivity auto-logout triggered for ${user.email}`, 'warning');
          showToast('Session expired due to inactivity.', 'warning');
          onLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const copyToken = () => {
    navigator.clipboard.writeText(token);
    setCopiedToken(true);
    showToast('Encrypted JWT Token copied to clipboard!', 'info');
    setTimeout(() => setCopiedToken(false), 2000);
  };

  const minutes = Math.floor(sessionTime / 60);
  const seconds = sessionTime % 60;

  return (
    <div className="liquid-glass-card" style={{ width: '100%', maxWidth: '840px', padding: '40px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.4), rgba(16, 185, 129, 0.4))',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.4rem',
            fontWeight: 800,
            color: '#ffffff',
            boxShadow: '0 10px 25px rgba(99, 102, 241, 0.4)'
          }}>
            {user.name ? user.name[0].toUpperCase() : 'U'}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
                Welcome, {user.name || 'Secured User'}
              </h2>
              <span className="apple-badge" style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.12)', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
                <CheckCircle2 size={12} /> Authenticated
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              {user.email} • Zero-Trust Security Portal
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="liquid-button liquid-button-secondary"
          style={{ width: 'auto', padding: '12px 20px', fontSize: '0.88rem' }}
        >
          <LogOut size={16} color="#f43f5e" /> Sign Out
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        
        <div style={{
          background: 'rgba(15, 23, 42, 0.45)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '20px',
          backdropFilter: 'blur(16px)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Security Posture</span>
            <ShieldCheck size={20} color="#10b981" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#10b981', marginBottom: '4px' }}>
            98 / 100
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            MFA Active • Passkey Ready • TLS 1.3
          </p>
        </div>

        <div style={{
          background: 'rgba(15, 23, 42, 0.45)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '20px',
          backdropFilter: 'blur(16px)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Auto-Session Timeout</span>
            <Clock size={20} color="#6366f1" />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#a5b4fc', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            Auto-lock on inactivity
          </p>
        </div>

        <div style={{
          background: 'rgba(15, 23, 42, 0.45)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '20px',
          backdropFilter: 'blur(16px)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Device Integrity</span>
            <Cpu size={20} color="#a855f7" />
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>
            Verified Terminal
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
            IP: 192.168.1.104 (Encrypted)
          </p>
        </div>

      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.55)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '20px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Key size={18} color="#6366f1" />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff' }}>Active Cryptographic Token (JWT)</h4>
          </div>

          <button
            onClick={copyToken}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '10px',
              padding: '6px 14px',
              color: '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Copy size={14} /> {copiedToken ? 'Copied!' : 'Copy Token'}
          </button>
        </div>

        <div style={{
          background: 'rgba(7, 9, 14, 0.8)',
          borderRadius: '14px',
          padding: '16px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.76rem',
          color: '#a5b4fc',
          wordBreak: 'break-all',
          lineHeight: 1.6,
          border: '1px solid rgba(99, 102, 241, 0.2)'
        }}>
          {token}
        </div>
      </div>

    </div>
  );
};
