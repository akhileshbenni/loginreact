import React from 'react';
import { Shield, X, Terminal, CheckCircle2, AlertTriangle, AlertCircle, Info, Trash2 } from 'lucide-react';

export const SecurityAuditLog = ({ isOpen, onClose, logs, onClear }) => {
  if (!isOpen) return null;

  const getSeverityBadge = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={14} color="#10b981" />;
      case 'error':
        return <AlertCircle size={14} color="#f43f5e" />;
      case 'warning':
        return <AlertTriangle size={14} color="#f59e0b" />;
      default:
        return <Info size={14} color="#3b82f6" />;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: '100%',
      maxWidth: '420px',
      background: 'rgba(10, 14, 23, 0.88)',
      backdropFilter: 'blur(30px) saturate(200%)',
      borderLeft: '1px solid rgba(255, 255, 255, 0.15)',
      boxShadow: '-20px 0 50px rgba(0, 0, 0, 0.7)',
      zIndex: 90,
      display: 'flex',
      flexDirection: 'column',
      animation: 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      
      <div style={{
        padding: '24px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Terminal size={20} color="#6366f1" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>
            Security Audit Logs
          </h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {logs.length > 0 && (
            <button
              onClick={onClear}
              title="Clear Logs"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                borderRadius: '8px',
                padding: '6px',
                color: 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              <Trash2 size={16} />
            </button>
          )}

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              borderRadius: '8px',
              padding: '6px',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
        {logs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-dim)' }}>
            <Shield size={36} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
            <p style={{ fontSize: '0.85rem' }}>No telemetry events recorded yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {logs.map((log) => (
              <div
                key={log.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: '#ffffff' }}>
                    {getSeverityBadge(log.severity)}
                    {log.event}
                  </span>
                  <span style={{ color: 'var(--text-dim)', fontSize: '0.7rem' }}>
                    {log.time}
                  </span>
                </div>
                <div style={{ color: 'var(--text-muted)', lineHeight: 1.4 }}>
                  {log.details}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', fontSize: '0.75rem', color: 'var(--text-dim)', textAlign: 'center' }}>
        Zero-Trust Telemetry Engine • Cryptographically Signed
      </div>

    </div>
  );
};
