import React from 'react';
import { X } from 'lucide-react';

export default function ImageModal({ isOpen, imageSrc, altText, onClose }) {
  if (!isOpen) return null;

  return (
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        backdropFilter: 'blur(8px)',
        animation: 'fadeIn 0.25s ease-out'
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: '900px',
          maxHeight: '90vh',
          backgroundColor: '#fff',
          padding: '8px',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-xl)',
          overflow: 'hidden'
        }}
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            backgroundColor: 'rgba(15, 23, 42, 0.7)',
            color: '#fff',
            border: 'none',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            zIndex: 10
          }}
          hover-style={{ backgroundColor: 'rgba(15, 23, 42, 0.9)' }}
        >
          <X size={20} />
        </button>
        <img 
          src={imageSrc} 
          alt={altText || "Popup Visual"} 
          style={{
            maxWidth: '100%',
            maxHeight: '80vh',
            objectFit: 'contain',
            borderRadius: 'var(--radius-sm)'
          }}
        />
        {altText && (
          <div style={{
            padding: '12px 16px 8px 16px',
            textAlign: 'center',
            fontWeight: 600,
            color: 'var(--emerald-950)',
            fontFamily: 'var(--font-secondary)'
          }}>
            {altText}
          </div>
        )}
      </div>
    </div>
  );
}
