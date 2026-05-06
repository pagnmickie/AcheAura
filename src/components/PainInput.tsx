import React, { useState } from 'react';
import { Activity } from 'lucide-react';

interface PainInputProps {
  onLog: (level: number) => void;
  disabled: boolean;
}

export function PainInput({ onLog, disabled }: PainInputProps) {
  const [level, setLevel] = useState(5);

  const handleLog = () => {
    onLog(level);
  };

  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.2s', '--thumb-color': `var(--pain-${level})` } as React.CSSProperties}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>How are you feeling?</h2>
      
      <div className="current-pain-display">
        {level}
      </div>
      
      <div className="pain-slider-container">
        <input 
          type="range" 
          min="1" 
          max="10" 
          value={level}
          onChange={(e) => setLevel(parseInt(e.target.value))}
          className="pain-slider"
          disabled={disabled}
        />
        <div className="pain-labels">
          <span>Mild</span>
          <span>Moderate</span>
          <span>Severe</span>
        </div>
      </div>

      <button className="log-btn" onClick={handleLog} disabled={disabled}>
        <Activity size={20} />
        Log Pain Level
      </button>
    </div>
  );
}
