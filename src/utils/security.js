/**
 * Client-Side Security Utilities for ShieldAuth
 */

// XSS Prevention & String Sanitization
export const sanitizeInput = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// Comprehensive Password Strength & Entropy Analyzer
export const evaluatePasswordStrength = (password) => {
  if (!password) {
    return { score: 0, label: 'Empty', color: '#64748b', percent: 0, checks: {} };
  }

  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /[0-9]/.test(password),
    symbols: /[^A-Za-z0-9]/.test(password),
    strongLength: password.length >= 12,
  };

  const entropy = password.length * 4.2;
  
  let score = 0;
  let label = 'Very Weak';
  let color = '#ef4444'; // Red

  const checkCount = Object.values(checks).filter(Boolean).length;

  if (checkCount <= 2 || password.length < 6) {
    score = 1;
    label = 'Weak';
    color = '#f97316';
  } else if (checkCount === 3 || checkCount === 4) {
    score = 2;
    label = 'Fair';
    color = '#eab308';
  } else if (checkCount === 5) {
    score = 3;
    label = 'Good';
    color = '#3b82f6';
  } else if (checkCount >= 6) {
    score = 4;
    label = 'Ultra Secure';
    color = '#10b981';
  }

  const percent = Math.min(100, Math.round((checkCount / 6) * 100));

  return {
    score,
    label,
    color,
    percent,
    entropy: Math.round(entropy * 10),
    checks,
  };
};

// Simulates secure SHA-256 hash generation for audit trails
export const mockHash = async (text) => {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return '0x' + Math.random().toString(16).substring(2, 16);
  }
};

// Simulated JWT token creation
export const createMockToken = (user) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(JSON.stringify({
    sub: user.email,
    name: user.name || "Authorized User",
    role: "SecuredUser",
    mfaVerified: true,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600,
    fingerprint: Math.random().toString(36).substring(2, 12),
  }));
  const mockSignature = Math.random().toString(36).substring(2, 18);
  return `${header}.${payload}.${mockSignature}`;
};

// Generates a mock 6-digit MFA OTP code for demo purposes
export const generateMfaCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};
