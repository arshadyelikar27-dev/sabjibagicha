import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose, duration = 4000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '30px',
      left: '30px',
      zIndex: 1001,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px 20px',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-lg)',
      backgroundColor: type === 'success' ? '#065f46' : '#991b1b',
      color: '#fff',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      maxWidth: '380px'
    }}>
      {type === 'success' ? (
        <CheckCircle2 size={20} style={{ color: '#34d399', flexShrink: 0 }} />
      ) : (
        <AlertTriangle size={20} style={{ color: '#f87171', flexShrink: 0 }} />
      )}
      <div style={{ fontSize: '0.9rem', fontWeight: 500, lineHeight: '1.4' }}>
        {message}
      </div>
      <button 
        onClick={onClose}
        style={{
          color: 'rgba(255, 255, 255, 0.6)',
          cursor: 'pointer',
          padding: '2px',
          display: 'flex',
          marginLeft: 'auto',
          transition: 'color 0.2s ease'
        }}
        className="toast-close-hover"
      >
        <X size={16} />
      </button>

      <style>{`
        @keyframes slideUp {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .toast-close-hover:hover {
          color: #fff !important;
        }
      `}</style>
    </div>
  );
}
