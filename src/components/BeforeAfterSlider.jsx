import React, { useState, useRef, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function BeforeAfterSlider({ beforeImg, afterImg, beforeLabel = "Before Setup", afterLabel = "After SabjiBagicha" }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      padding: '10px'
    }}>
      <div 
        ref={containerRef}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        style={{
          position: 'relative',
          width: '100%',
          height: '400px',
          overflow: 'hidden',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          cursor: 'ew-resize',
          userSelect: 'none'
        }}
      >
        {/* After Image (Full width background) */}
        <img 
          src={afterImg} 
          alt={afterLabel}
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none'
          }}
        />
        <div style={{
          position: 'absolute',
          bottom: '15px',
          right: '15px',
          backgroundColor: 'rgba(6, 78, 59, 0.85)',
          color: '#fff',
          padding: '6px 12px',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.8rem',
          fontWeight: 600,
          WebkitBackdropFilter: 'blur(4px)',
          backdropFilter: 'blur(4px)',
          zIndex: 5,
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}>
          <Sparkles size={14} style={{ color: 'var(--accent-gold)' }} />
          {afterLabel}
        </div>

        {/* Before Image (Width controlled by slider) */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${sliderPosition}%`,
          height: '100%',
          overflow: 'hidden',
          transition: isDragging ? 'none' : 'width 0.1s ease'
        }}>
          <img 
            src={beforeImg} 
            alt={beforeLabel}
            loading="lazy"
            decoding="async"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: containerRef.current ? containerRef.current.offsetWidth : '100%',
              height: '400px',
              objectFit: 'cover',
              maxWidth: 'none',
              pointerEvents: 'none'
            }}
          />
          <div style={{
            position: 'absolute',
            bottom: '15px',
            left: '15px',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            color: '#fff',
            padding: '6px 12px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem',
            fontWeight: 600,
            backdropFilter: 'blur(4px)',
            zIndex: 5,
            width: 'max-content'
          }}>
            {beforeLabel}
          </div>
        </div>

        {/* Slider Handle Line */}
        <div style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sliderPosition}%`,
          width: '3px',
          backgroundColor: '#fff',
          boxShadow: '0 0 10px rgba(0,0,0,0.5)',
          zIndex: 10,
          pointerEvents: 'none',
          transition: isDragging ? 'none' : 'left 0.1s ease'
        }} />

        {/* Slider Handle Circle button */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: `${sliderPosition}%`,
          transform: 'translate(-50%, -50%)',
          width: '44px',
          height: '44px',
          backgroundColor: '#fff',
          border: '3px solid var(--emerald-600)',
          borderRadius: '50%',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 11,
          pointerEvents: 'none',
          transition: isDragging ? 'none' : 'left 0.1s ease',
          color: 'var(--emerald-700)',
          fontWeight: 800
        }}>
          ↔
        </div>
      </div>
      <p style={{
        textAlign: 'center',
        fontSize: '0.85rem',
        color: 'var(--text-light)',
        marginTop: '10px',
        fontStyle: 'italic'
      }}>
        Drag the slider horizontally to view the before & after transformation
      </p>
    </div>
  );
}
