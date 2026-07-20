import React, { useEffect } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2, Info, Lock } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, toast.duration || 4000);

    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle2 size={18} color="#10b981" />;
      case 'error':
        return <AlertCircle size={18} color="#f43f5e" />;
      case 'warning':
        return <Lock size={18} color="#f59e0b" />;
      case 'security':
        return <ShieldCheck size={18} color="#6366f1" />;
      default:
        return <Info size={18} color="#3b82f6" />;
    }
  };

  return (
    <div className="apple-toast">
      {getIcon()}
      <span>{toast.message}</span>
    </div>
  );
};
