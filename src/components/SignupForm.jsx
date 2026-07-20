import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, ShieldCheck, Check, X, ArrowRight, RefreshCw } from 'lucide-react';
import { sanitizeInput, evaluatePasswordStrength } from '../utils/security';

export const SignupForm = ({ onSignupSuccess, onNavigate, showToast, addAuditLog }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const passwordEval = evaluatePasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = sanitizeInput(fullName.trim());
    const cleanEmail = sanitizeInput(email.trim());

    if (!cleanName || !cleanEmail || !password || !confirmPassword) {
      showToast('Please complete all registration fields.', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    if (passwordEval.score < 2) {
      showToast('Please create a stronger password according to security policy.', 'warning');
      return;
    }

    if (!agreeTerms) {
      showToast('Please accept the Security Policy & Terms of Service.', 'warning');
      return;
    }

    setIsLoading(true);
    addAuditLog('SIGNUP_SUBMITTED', `New registration initiated for ${cleanEmail}`, 'info');

    setTimeout(() => {
      setIsLoading(false);
      addAuditLog('ACCOUNT_CREATED', `Account successfully provisioned for ${cleanEmail}`, 'success');
      showToast('Account created! Proceeding to 2FA verification setup.', 'success');
      onSignupSuccess({ email: cleanEmail, name: cleanName });
    }, 1200);
  };

  return (
    <div className="liquid-glass-card" style={{ width: '100%', maxWidth: '460px', padding: '36px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{
          width: '50px',
          height: '50px',
          margin: '0 auto 12px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(99, 102, 241, 0.3))',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)'
        }}>
          <ShieldCheck size={26} color="#10b981" />
        </div>

        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', marginBottom: '4px' }}>
          Create Account
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Join the high-entropy liquid security network
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        
        <div className="liquid-input-wrapper" style={{ marginBottom: '14px' }}>
          <input
            type="text"
            className="liquid-input"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            disabled={isLoading}
            required
          />
          <User className="input-icon" size={18} />
        </div>

        <div className="liquid-input-wrapper" style={{ marginBottom: '14px' }}>
          <input
            type="email"
            className="liquid-input"
            placeholder="Work Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
          />
          <Mail className="input-icon" size={18} />
        </div>

        <div className="liquid-input-wrapper" style={{ marginBottom: '12px' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            className="liquid-input"
            placeholder="High-Entropy Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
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
              cursor: 'pointer'
            }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {password && (
          <div style={{
            background: 'rgba(15, 23, 42, 0.5)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '14px',
            padding: '12px 16px',
            marginBottom: '14px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '0.78rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Strength: <strong style={{ color: passwordEval.color }}>{passwordEval.label}</strong></span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>{passwordEval.percent}%</span>
            </div>

            <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '99px', overflow: 'hidden', marginBottom: '10px' }}>
              <div
                style={{
                  height: '100%',
                  width: `${passwordEval.percent}%`,
                  background: passwordEval.color,
                  transition: 'all 0.3s ease',
                  borderRadius: '99px'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '0.72rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: passwordEval.checks.length ? '#10b981' : '#64748b' }}>
                {passwordEval.checks.length ? <Check size={12} /> : <X size={12} />} 8+ Characters
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: passwordEval.checks.uppercase ? '#10b981' : '#64748b' }}>
                {passwordEval.checks.uppercase ? <Check size={12} /> : <X size={12} />} Uppercase Letter
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: passwordEval.checks.numbers ? '#10b981' : '#64748b' }}>
                {passwordEval.checks.numbers ? <Check size={12} /> : <X size={12} />} Numeric Digit
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: passwordEval.checks.symbols ? '#10b981' : '#64748b' }}>
                {passwordEval.checks.symbols ? <Check size={12} /> : <X size={12} />} Symbol (!@#$)
              </div>
            </div>
          </div>
        )}

        <div className="liquid-input-wrapper" style={{ marginBottom: '16px' }}>
          <input
            type="password"
            className="liquid-input"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isLoading}
            required
          />
          <Lock className="input-icon" size={18} />
        </div>

        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '20px', fontSize: '0.8rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            style={{ marginTop: '2px', accentColor: 'var(--emerald-accent)' }}
          />
          <span>I agree to the <strong style={{ color: '#ffffff' }}>Zero-Trust Security Policy</strong> and Encryption Standard.</span>
        </label>

        <button type="submit" className="liquid-button" disabled={isLoading}>
          {isLoading ? (
            <>
              <RefreshCw className="animate-spin" size={18} /> Provisioning...
            </>
          ) : (
            <>
              Register Account <ArrowRight size={18} />
            </>
          )}
        </button>

      </form>

      <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        Already registered?{' '}
        <button
          onClick={() => onNavigate('login')}
          style={{ background: 'none', border: 'none', color: '#a5b4fc', cursor: 'pointer', fontWeight: 700 }}
        >
          Sign In
        </button>
      </div>

    </div>
  );
};
