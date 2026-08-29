import React from 'react';
import { Leaf } from 'lucide-react';

export default function PageLoader() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        gap: '16px',
        padding: '40px 20px',
      }}
      aria-label="Loading page content"
    >
      <div
        style={{
          position: 'relative',
          width: '56px',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.25))',
          border: '2px solid rgba(52,211,153,0.4)',
          boxShadow: '0 0 20px rgba(16,185,129,0.25)',
          animation: 'pulse 1.5s ease-in-out infinite',
        }}
      >
        <Leaf
          size={28}
          color="#10b981"
          style={{
            animation: 'spin-slow 6s linear infinite',
          }}
        />
      </div>

      <div style={{ textAlign: 'center' }}>
        <p
          style={{
            fontSize: '0.95rem',
            fontWeight: 600,
            color: 'var(--emerald-800, #064e3b)',
            letterSpacing: '0.5px',
          }}
        >
          Growing Fresh Content...
        </p>
      </div>
    </div>
  );
}
