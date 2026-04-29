import React, { useState, useEffect } from 'react';
import { COLORS, FINGER_KEY_MAP } from '../utils/constants';

const HandKeyboardGuide = ({ activeKey, showLabels = true }) => {
  const [activeFinger, setActiveFinger] = useState(null);

  useEffect(() => {
    if (activeKey) {
      // Find which finger is responsible for this key
      const keyLower = activeKey.toLowerCase();
      for (const [finger, keys] of Object.entries(FINGER_KEY_MAP)) {
        if (keys.includes(keyLower)) {
          setActiveFinger(finger);
          break;
        }
      }
    } else {
      setActiveFinger(null);
    }
  }, [activeKey]);

  const getFingerColor = (fingerName) => {
    if (activeFinger === fingerName) {
      return COLORS[fingerName] || '#FFD700';
    }
    return '#E2E8F0';
  };

  const Finger = ({ name, label, width = 40, height = 60, x, y }) => (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        width={width}
        height={height}
        rx="8"
        fill={getFingerColor(name)}
        stroke={activeFinger === name ? '#000' : '#94A3B8'}
        strokeWidth="2"
        style={{
          transition: 'all 0.2s ease',
          filter: activeFinger === name ? 'drop-shadow(0 0 8px currentColor)' : 'none',
        }}
      />
      {showLabels && (
        <text
          x={width / 2}
          y={height + 15}
          textAnchor="middle"
          fontSize="10"
          fill="#475569"
          fontFamily="'Noto Nastaliq Urdu', serif"
        >
          {label}
        </text>
      )}
    </g>
  );

  return (
    <div className="hand-keyboard-guide">
      <svg viewBox="0 0 400 200" className="hand-svg">
        {/* Left Hand */}
        <g transform="translate(20, 50)">
          <Finger name="leftPinky" label="چھوٹی" x={0} y={0} />
          <Finger name="leftRing" label="انگشٹھی" x={45} y={-5} />
          <Finger name="leftMiddle" label="درمیانی" x={90} y={-8} />
          <Finger name="leftIndex" label="شہادت" x={135} y={-5} />
          <Finger name="leftThumb" label="انگوٹھا" x={160} y={40} width={50} height={30} />
        </g>

        {/* Right Hand */}
        <g transform="translate(220, 50)">
          <Finger name="rightThumb" label="انگوٹھا" x={0} y={40} width={50} height={30} />
          <Finger name="rightIndex" label="شہادت" x={55} y={-5} />
          <Finger name="rightMiddle" label="درمیانی" x={100} y={-8} />
          <Finger name="rightRing" label="انگشٹھی" x={145} y={-5} />
          <Finger name="rightPinky" label="چھوٹی" x={190} y={0} />
        </g>

        {/* Keyboard outline */}
        <rect
          x="10"
          y="140"
          width="380"
          height="50"
          rx="5"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeDasharray="5,5"
        />
        
        {/* Home row indicator */}
        <text
          x="200"
          y="165"
          textAnchor="middle"
          fontSize="12"
          fill="#64748B"
          fontFamily="'Noto Nastaliq Urdu', serif"
        >
          ہوم رو
        </text>
      </svg>
      
      {activeKey && (
        <div className="active-key-indicator">
          <span className="key-label">موجودہ کلید:</span>
          <span className="key-value">{activeKey.toUpperCase()}</span>
        </div>
      )}
      
      <style jsx>{`
        .hand-keyboard-guide {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: #FFFFFF;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        
        .hand-svg {
          max-width: 100%;
          height: auto;
        }
        
        .active-key-indicator {
          margin-top: 12px;
          display: flex;
          gap: 8px;
          align-items: center;
          font-family: 'Noto Nastaliq Urdu', serif;
          font-size: 16px;
        }
        
        .key-label {
          color: #64748B;
        }
        
        .key-value {
          font-size: 24px;
          font-weight: bold;
          color: #2563EB;
          padding: 4px 12px;
          background: #EFF6FF;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
};

export default HandKeyboardGuide;
