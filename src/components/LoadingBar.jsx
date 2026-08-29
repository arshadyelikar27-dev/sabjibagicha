import React, { useEffect, useState } from 'react';

export default function LoadingBar({ isLoading }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer1, timer2, timer3, hideTimer;

    if (isLoading) {
      setVisible(true);
      setProgress(25);

      timer1 = setTimeout(() => setProgress(65), 80);
      timer2 = setTimeout(() => setProgress(88), 160);
      timer3 = setTimeout(() => setProgress(98), 240);
    } else if (visible) {
      setProgress(100);
      hideTimer = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 250);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(hideTimer);
    };
  }, [isLoading]);

  if (!visible && progress === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '3px',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, var(--emerald-400, #34d399), var(--emerald-500, #10b981), var(--accent-gold, #eab308))',
          boxShadow: '0 0 10px rgba(16, 185, 129, 0.7), 0 0 5px rgba(234, 179, 8, 0.6)',
          transition: progress === 100 ? 'width 0.2s ease-out, opacity 0.25s ease' : 'width 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: progress === 100 ? 0 : 1,
        }}
      />
    </div>
  );
}
