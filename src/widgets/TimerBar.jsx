import React, { useState, useEffect } from 'react';
import { COLORS } from '../utils/constants';

const TimerBar = ({ duration, onComplete, isPaused = false }) => {
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [isRunning, setIsRunning] = useState(!isPaused);

  useEffect(() => {
    if (isPaused) {
      setIsRunning(false);
      return;
    }
    
    setIsRunning(true);
  }, [isPaused]);

  useEffect(() => {
    if (!isRunning || timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timeRemaining, onComplete]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((duration - timeRemaining) / duration) * 100;

  return (
    <div className="timer-bar">
      <div className="timer-info">
        <span className="time-display">{formatTime(timeRemaining)}</span>
        <span className="timer-label">باقی وقت</span>
      </div>
      <div className="timer-progress">
        <div 
          className="timer-progress-fill"
          style={{ 
            width: `${progress}%`,
            backgroundColor: progress < 20 ? COLORS.error : progress < 50 ? COLORS.leftIndex : COLORS.success,
          }}
        />
      </div>
      
      <style jsx>{`
        .timer-bar {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 12px 16px;
          background: #FFFFFF;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          margin-bottom: 16px;
        }
        
        .timer-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 60px;
        }
        
        .time-display {
          font-size: 24px;
          font-weight: bold;
          color: ${COLORS.text};
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }
        
        .timer-label {
          font-size: 12px;
          color: ${COLORS.textLight};
          font-family: 'Noto Nastaliq Urdu', serif;
        }
        
        .timer-progress {
          flex: 1;
          height: 8px;
          background: #E2E8F0;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .timer-progress-fill {
          height: 100%;
          transition: width 0.3s ease, background-color 0.3s ease;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default TimerBar;
