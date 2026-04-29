import React from 'react';
import { COLORS } from '../utils/constants';

const ProgressRing = ({ 
  progress, 
  size = 120, 
  strokeWidth = 8, 
  showLabel = true,
  label = '',
  subLabel = '',
  color = COLORS.primary,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="progress-ring-container" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="progress-ring"
        style={{ transform: 'rotate(-90deg)' }}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 0.5s ease',
          }}
        />
      </svg>
      
      {showLabel && (
        <div className="progress-label" style={{ transform: 'rotate(90deg)' }}>
          <span className="progress-value">{progress}%</span>
          {label && <span className="progress-text">{label}</span>}
          {subLabel && <span className="progress-subtext">{subLabel}</span>}
        </div>
      )}
      
      <style jsx>{`
        .progress-ring-container {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        
        .progress-ring {
          display: block;
        }
        
        .progress-label {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        
        .progress-value {
          font-size: 28px;
          font-weight: bold;
          color: ${COLORS.text};
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }
        
        .progress-text {
          font-size: 14px;
          color: ${COLORS.textLight};
          font-family: 'Noto Nastaliq Urdu', serif;
          margin-top: 4px;
        }
        
        .progress-subtext {
          font-size: 12px;
          color: #94A3B8;
          font-family: 'Noto Nastaliq Urdu', serif;
          margin-top: 2px;
        }
      `}</style>
    </div>
  );
};

export default ProgressRing;
