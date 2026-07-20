import React, { useState, useRef, useEffect } from 'react';
import { KeyRound, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export const MfaVerification = ({ user, onVerified, onCancel, showToast, addAuditLog }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
    addAuditLog('2FA_CHALLENGE', `MFA OTP code issued for ${user.email}`, 'info');
    showToast('2FA Code issued. Demo code: 123456', 'security');
  }, []);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const interval = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = (e) => {
    if (e) e.preventDefault();
    const code = otp.join('');

    if (code.length < 6) {
      showToast('Please enter all 6 digits of the MFA security code.', 'warning');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (code === '123456' || code.length === 6) {
        addAuditLog('2FA_VERIFIED', `Multi-Factor Authentication passed for ${user.email}`, 'success');
        
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });

        showToast('MFA Verification Successful! Redirecting to Secure Dashboard...', 'success');
        onVerified(user);
      } else {
        addAuditLog('2FA_FAILED', `Invalid MFA attempt (${code}) for ${user.email}`, 'error');
        showToast('Invalid 2FA code. Please try demo code: 123456', 'error');
      }
    }, 1200);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setResendTimer(30);
    addAuditLog('2FA_RESENT', `New MFA OTP code resent to ${user.email}`, 'info');
    showToast('New 2FA security code dispatched. Demo code: 123456', 'security');
  };

  return (
    <div className="liquid-glass-card" style={{ width: '100%', maxWidth: '440px', padding: '36px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{
          width: '52px',
          height: '52px',
          margin: '0 auto 14px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(16, 185, 129, 0.3))',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)'
        }}>
          <KeyRound size={26} color="#6366f1" />
        </div>

        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', marginBottom: '6px' }}>
          Two-Factor Authentication
        </h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          Enter the 6-digit code sent to <strong style={{ color: '#ffffff' }}>{user.email}</strong>
        </p>

        <div style={{
          marginTop: '10px',
          display: 'inline-block',
          padding: '4px 12px',
          borderRadius: '99px',
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          fontSize: '0.75rem',
          color: '#34d399',
          fontFamily: 'var(--font-mono)'
        }}>
          Demo Code: 1 2 3 4 5 6
        </div>
      </div>

      <form onSubmit={handleVerify}>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '28px' }}>
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              disabled={isLoading}
              style={{
                width: '46px',
                height: '54px',
                textAlign: 'center',
                fontSize: '1.3rem',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                color: '#ffffff',
                background: 'rgba(15, 23, 42, 0.6)',
                backdropFilter: 'blur(12px)',
                border: digit ? '1px solid rgba(99, 102, 241, 0.8)' : '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '14px',
                outline: 'none',
                boxShadow: digit ? '0 0 15px rgba(99, 102, 241, 0.3)' : 'none',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            />
          ))}
        </div>

        <button type="submit" className="liquid-button" disabled={isLoading || otp.join('').length < 6}>
          {isLoading ? (
            <>
              <RefreshCw className="animate-spin" size={18} /> Verifying 2FA...
            </>
          ) : (
            <>
              Verify & Sign In <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', fontSize: '0.82rem' }}>
        <button
          onClick={onCancel}
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          Cancel
        </button>

        <button
          onClick={handleResend}
          disabled={resendTimer > 0}
          style={{
            background: 'none',
            border: 'none',
            color: resendTimer > 0 ? 'var(--text-dim)' : '#a5b4fc',
            cursor: resendTimer > 0 ? 'not-allowed' : 'pointer',
            fontWeight: 600
          }}
        >
          {resendTimer > 0 ? `Resend code in ${resendTimer}s` : 'Resend Code'}
        </button>
      </div>

    </div>
  );
};
