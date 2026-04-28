import React from 'react';
import { CheckCircle, ShieldCheck, Lightbulb } from 'lucide-react';

const Recommendation = ({ recommendation }) => {
  if (!recommendation) return null;

  const { topPickName, reasoning, proTip, confidenceScore } = recommendation;
  const confidenceLevel = confidenceScore > 0.8 ? "High" : confidenceScore > 0.5 ? "Medium" : "Low";

  return (
    <div className="glass-card recommendation-section">
      <div className="rec-header">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle color="var(--success)" />
          MumzMatch Verdict
        </h2>
        <span className={`confidence-badge confidence-${confidenceLevel}`}>
          Confidence: {Math.round(confidenceScore * 100)}%
        </span>
      </div>

      <div className="winner-box">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>
          <ShieldCheck size={16} />
          YOUR PERFECT MATCH
        </div>
        <h3>{topPickName}</h3>
        <p style={{ marginTop: '1rem', lineHeight: '1.7' }}>{reasoning}</p>
      </div>

      {proTip && (
        <div className="not-for-box" style={{ background: '#e0f2f1', borderLeftColor: 'var(--success)' }}>
          <h4 style={{ color: '#00695c' }}>
            <Lightbulb size={18} />
            Expert Pro-Tip
          </h4>
          <p style={{ color: '#004d40' }}>{proTip}</p>
        </div>
      )}
    </div>
  );
};

export default Recommendation;
