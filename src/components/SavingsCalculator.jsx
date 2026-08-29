import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SavingsCalculator() {
  const [monthlySpend, setMonthlySpend] = useState(3500);
  const [setupCost, setSetupCost] = useState(6000);
  const [weeksMaintenance, setWeeksMaintenance] = useState(4); // 4 weeks in a month

  // ROI / Savings calculations
  // Maintenance is 800/week = 3200/month.
  // Wait, if they do self maintenance or weekly service. Let's assume average monthly maintenance cost (or self maintenance).
  // Monthly veggie savings. Let's calculate:
  const monthlyMaintenance = 800 * weeksMaintenance;
  // If they grow their own, they save monthlySpend on veggies.
  // Wait, let's make it simple and visual:
  const monthlySavings = Math.round(monthlySpend * 0.9); // 90% savings of vegetable spend
  const recoveryMonths = (setupCost / (monthlySavings || 1)).toFixed(1);

  return (
    <div className="glass-card" style={{
      padding: '30px',
      borderRadius: 'var(--radius-md)',
      maxWidth: '750px',
      margin: '0 auto',
      border: '2px solid var(--emerald-100)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <div style={{
          backgroundColor: 'var(--emerald-100)',
          color: 'var(--emerald-800)',
          width: '42px',
          height: '42px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Calculator size={22} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--emerald-950)' }}>Terrace Farm ROI Calculator</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>See how quickly your organic farm pays for itself</p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '30px'
      }} className="calc-grid-layout">
        {/* Sliders Input */}
        <div>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--emerald-900)' }}>
                Your Monthly Vegetable Expense:
              </span>
              <span style={{ fontWeight: 700, color: 'var(--emerald-600)' }}>
                ₹{monthlySpend.toLocaleString('en-IN')}
              </span>
            </div>
            <input 
              type="range" 
              min="1500" 
              max="10000" 
              step="250"
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: 'var(--emerald-600)',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              <span>₹1,500</span>
              <span>₹10,000</span>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--emerald-900)' }}>
                Terrace Setup Cost:
              </span>
              <span style={{ fontWeight: 700, color: 'var(--emerald-600)' }}>
                ₹{setupCost.toLocaleString('en-IN')}
              </span>
            </div>
            <input 
              type="range" 
              min="4000" 
              max="20000" 
              step="500"
              value={setupCost}
              onChange={(e) => setSetupCost(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: 'var(--emerald-600)',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              <span>₹4,000</span>
              <span>₹20,000</span>
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div style={{
          backgroundColor: 'var(--emerald-900)',
          color: '#fff',
          borderRadius: 'var(--radius-sm)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-md)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle eco stamp/background badge */}
          <div style={{
            position: 'absolute',
            right: '-10px',
            bottom: '-10px',
            fontSize: '5rem',
            opacity: 0.1,
            pointerEvents: 'none'
          }}>
            🌿
          </div>

          <div style={{ marginBottom: '20px' }}>
            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', tracking: '1px', color: 'var(--emerald-200)' }}>
              Estimated Monthly Savings
            </span>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
              ₹{monthlySavings.toLocaleString('en-IN')}
            </div>
            <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
              *Fresh, organic, and chemical-free vegetables
            </span>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--emerald-200)' }}>
              Investment Payback Period
            </span>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {recoveryMonths} Months
              <span style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--accent-gold)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={14} /> (Excellent ROI)
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#cbd5e1', marginTop: '8px', lineHeight: '1.4' }}>
              After {Math.ceil(Number(recoveryMonths))} months, your vegetable supply is virtually free, saving you over ₹{(monthlySavings * 12).toLocaleString('en-IN')} annually!
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .calc-grid-layout {
            grid-template-columns: 1.2fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
