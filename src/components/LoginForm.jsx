import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, ShieldAlert, Fingerprint, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { sanitizeInput } from '../utils/security';

export const LoginForm = ({ onLoginSuccess, onNavigate, showToast, addAuditLog, failedAttempts, setFailedAttempts, lockoutUntil, setLockoutUntil }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [lockoutCountdown, setLockoutCountdown] = useState(0);

  useEffect(() => {
    if (!lockoutUntil) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, Math.ceil((lockoutUntil - now) / 1000));
      setLockoutCountdown(remaining);

      if (remaining === 0) {
        setLockoutUntil(null);
        setFailedAttempts(0);
        addAuditLog('LOCKOUT_EXPIRED', 'Brute-force security lock lifted.', 'info');
        showToast('Security lockout lifted. You may try logging in again.', 'info');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lockoutUntil, setLockoutUntil, addAuditLog, showToast]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (lockoutUntil && Date.now() < lockoutUntil) {
      showToast(`Account temporarily locked. Please wait ${lockoutCountdown}s.`, 'warning');
      return;
    }

    const cleanEmail = sanitizeInput(email.trim());
    const cleanPassword = password;

    if (!cleanEmail || !cleanPassword) {
      showToast('Please fill in both email and password fields.', 'error');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (cleanEmail === 'alex@shield.io' && cleanPassword === 'Shield#2026') {
        setFailedAttempts(0);
        addAuditLog('CREDENTIALS_VALIDATED', `Primary authentication passed for ${cleanEmail}`, 'success');
        showToast('Credentials verified. Proceeding to 2FA Step...', 'security');
        onLoginSuccess({ email: cleanEmail, name: 'Alex Vance' });
      } else {
        const newFailed = failedAttempts + 1;
        setFailedAttempts(newFailed);
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);

        addAuditLog('LOGIN_FAILED', `Failed attempt ${newFailed}/3 from ${cleanEmail || 'unknown'}`, 'warning');

        if (newFailed >= 3) {
          const lockTime = Date.now() + 30000;
          setLockoutUntil(lockTime);
          addAuditLog('LOCKOUT_TRIGGERED', '3 consecutive failed logins detected. Lockout 30s activated.', 'error');
          showToast('Security Threat Detected! Account locked for 30 seconds.', 'error');
        } else {
          showToast(`Invalid credentials. ${3 - newFailed} attempts remaining before lockout.`, 'error');
        }
      }
    }, 1200);
  };

  const handleBiometricLogin = () => {
    if (lockoutUntil) return;
    setIsLoading(true);
    addAuditLog('BIOMETRIC_REQUESTED', 'Touch ID / WebAuthn prompt invoked', 'info');

    setTimeout(() => {
      setIsLoading(false);
      addAuditLog('BIOMETRIC_SUCCESS', 'Apple Passkey Touch ID verified successfully', 'success');
      showToast('Passkey / Biometric verified!', 'success');
      onLoginSuccess({ email: 'alex@shield.io', name: 'Alex Vance (Passkey)' });
    }, 1500);
  };

  const isLocked = Boolean(lockoutUntil && Date.now() < lockoutUntil);

  return (
    <div className={`liquid-glass-card ${isShaking ? 'shake-animation' : ''}`} style={{ width: '100%', maxWidth: '440px', padding: '40px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{
          width: '54px',
          height: '54px',
          margin: '0 auto 16px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.3))',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)'
        }}>
          <ShieldCheck size={28} color="#6366f1" />
        </div>

        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#ffffff', marginBottom: '6px' }}>
          Welcome Back
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Access your high-security liquid portal
        </p>

        <div style={{
          marginTop: '12px',
          padding: '6px 12px',
          borderRadius: '12px',
          background: 'rgba(99, 102, 241, 0.12)',
          border: '1px solid rgba(99, 102, 241, 0.25)',
          fontSize: '0.75rem',
          color: '#a5b4fc',
          fontFamily: 'var(--font-mono)'
        }}>
          Demo: <strong>alex@shield.io</strong> / <strong>Shield#2026</strong>
        </div>
      </div>

      {isLocked && (
        <div style={{
          padding: '14px 16px',
          borderRadius: '16px',
          background: 'rgba(244, 63, 94, 0.15)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          color: '#fecdd3',
          fontSize: '0.85rem'
        }}>
          <ShieldAlert size={20} color="#f43f5e" style={{ shrink: 0 }} />
          <div>
            <strong>Rate Limit Lockout Active</strong>
            <div style={{ fontSize: '0.78rem', color: '#fda4af', marginTop: '2px' }}>
              Locked out for {lockoutCountdown}s due to failed attempts.
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        
        <div className="liquid-input-wrapper">
          <input
            type="email"
            className="liquid-input"
            placeholder="Work Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLocked || isLoading}
            required
          />
          <Mail className="input-icon" size={18} />
        </div>

        <div className="liquid-input-wrapper" style={{ marginBottom: '16px' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            className="liquid-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLocked || isLoading}
            required
          />
          <Lock className="input-icon" size={18} />
          
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', fontSize: '0.84rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ accentColor: 'var(--primary-accent)', borderRadius: '4px' }}
            />
            Remember device
          </label>

          <button
            type="button"
            onClick={() => onNavigate('forgot-password')}
            style={{ background: 'none', border: 'none', color: '#a5b4fc', cursor: 'pointer', fontWeight: 600 }}
          >
            Forgot password?
          </button>
        </div>

        <button type="submit" className="liquid-button" disabled={isLocked || isLoading}>
          {isLoading ? (
            <>
              <RefreshCw className="animate-spin" size={18} />
              Authenticating...
            </>
          ) : (
            <>
              Sign In <ArrowRight size={18} />
            </>
          )}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', margin: '24px 0', gap: '12px' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>Or passkey</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />
        </div>

        <button
          type="button"
          className="liquid-button liquid-button-secondary"
          onClick={handleBiometricLogin}
          disabled={isLocked || isLoading}
        >
          <Fingerprint size={20} color="#a855f7" />
          Sign in with Apple Passkey / Touch ID
        </button>

      </form>

      <div style={{ textAlign: 'center', marginTop: '28px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
        Don't have an account?{' '}
        <button
          onClick={() => onNavigate('signup')}
          style={{ background: 'none', border: 'none', color: '#a5b4fc', cursor: 'pointer', fontWeight: 700 }}
        >
          Create Account
        </button>
      </div>

    </div>
  );
};
