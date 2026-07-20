import React, { useState } from 'react';
import { Mail, ArrowLeft, Send, ShieldCheck, RefreshCw, CheckCircle2 } from 'lucide-react';
import { sanitizeInput } from '../utils/security';

export const ForgotPassword = ({ onNavigate, showToast, addAuditLog }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = sanitizeInput(email.trim());

    if (!cleanEmail) {
      showToast('Please enter your account email.', 'error');
      return;
    }

    setIsLoading(true);
    addAuditLog('RECOVERY_REQUESTED', `Password reset token requested for ${cleanEmail}`, 'info');

    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      addAuditLog('RECOVERY_DISPATCHED', `Reset link sent to ${cleanEmail}`, 'success');
      showToast(`Password recovery link sent to ${cleanEmail}`, 'success');
    }, 1200);
  };

  return (
    <div className="liquid-glass-card" style={{ width: '100%', maxWidth: '440px', padding: '36px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{
          width: '52px',
          height: '52px',
          margin: '0 auto 14px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.3), rgba(99, 102, 241, 0.3))',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(245, 158, 11, 0.3)'
        }}>
          <ShieldCheck size={26} color="#f59e0b" />
        </div>

        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', marginBottom: '6px' }}>
          Reset Password
        </h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          Enter your registered email to receive an encrypted reset token
        </p>
      </div>

      {isSent ? (
        <div style={{ textAlign: 'center', padding: '16px 0' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '99px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <CheckCircle2 size={32} color="#10b981" />
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>Recovery Link Dispatched</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
            We have dispatched a single-use high-entropy reset link to <strong style={{ color: '#ffffff' }}>{email}</strong>.
          </p>
          <button className="liquid-button" onClick={() => onNavigate('login')}>
            Return to Login
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="liquid-input-wrapper" style={{ marginBottom: '24px' }}>
            <input
              type="email"
              className="liquid-input"
              placeholder="Account Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
            <Mail className="input-icon" size={18} />
          </div>

          <button type="submit" className="liquid-button" disabled={isLoading}>
            {isLoading ? (
              <>
                <RefreshCw className="animate-spin" size={18} /> Sending Link...
              </>
            ) : (
              <>
                Send Recovery Link <Send size={18} />
              </>
            )}
          </button>
        </form>
      )}

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <button
          onClick={() => onNavigate('login')}
          style={{ background: 'none', border: 'none', color: '#a5b4fc', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600 }}
        >
          <ArrowLeft size={16} /> Back to Sign In
        </button>
      </div>

    </div>
  );
};
