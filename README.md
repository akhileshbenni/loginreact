# ShieldAuth — Ultra-Secure Apple Liquid Glass React Auth Application

ShieldAuth is a modern, ultra-secure React application featuring **Apple Liquid Glass UI design**, ambient animated canvas backdrops, real-time security telemetry logging, multi-factor authentication (2FA/MFA), brute-force rate-limiting lockout protection, and zero-trust session security controls.

---

## 🌟 Key Features

### 🎨 Apple Liquid Glass Aesthetics
- **Glassmorphism & Backdrop Blur**: Built using layered specular highlights, high-entropy blur cards, and ambient glowing liquid orbs.
- **Dynamic Interactive Canvas**: Responsive HTML5 canvas background with ambient orb motion and cursor-following glow.
- **Apple Pill Toast Alerts**: Sleek capsule notifications with entry animations for real-time user feedback.
- **Passkey / Touch ID Biometric Simulation**: Dedicated trigger button for Apple WebAuthn Passkey simulation.

### 🛡️ High Security Engine
1. **Password Strength & Entropy Analyzer**: Real-time evaluation of password complexity, character pools, bit entropy, and requirement badges.
2. **Brute-Force Rate Limiting Lockout**: Account temporarily locks for 30 seconds after 3 consecutive failed login attempts with a live countdown timer.
3. **Multi-Factor Authentication (2FA/MFA)**: 6-digit OTP code verification modal with auto-advancing numeric inputs and confetti celebration.
4. **Input Sanitization**: Built-in client-side XSS protection and string sanitization on all input fields.
5. **Session Timeout Security**: Inactivity detection timer (5-minute countdown) with automatic session termination and JWT token inspector.
6. **Live Security Telemetry Drawer**: Sliding drawer recording real-time cryptographically logged audit events (`CREDENTIALS_VALIDATED`, `2FA_CHALLENGE`, `LOCKOUT_TRIGGERED`, `SESSION_INITIALIZED`).

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 📂 Repository Link
- **GitHub Repository**: [https://github.com/akhileshbenni/loginreact.git](https://github.com/akhileshbenni/loginreact.git)
