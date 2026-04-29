import React, { useEffect } from 'react';
import { COLORS } from '../utils/constants';

const KeyValidationOverlay = ({ 
  isValid, 
  showFeedback, 
  expectedKey, 
  pressedKey,
  onDismiss 
}) => {
  useEffect(() => {
    if (showFeedback) {
      const timer = setTimeout(() => {
        onDismiss?.();
      }, 800);
      
      return () => clearTimeout(timer);
    }
  }, [showFeedback, onDismiss]);

  if (!showFeedback) return null;

  return (
    <div className={`key-validation-overlay ${isValid ? 'valid' : 'invalid'}`}>
      <div className="feedback-content">
        {isValid ? (
          <>
            <div className="feedback-icon success">✓</div>
            <span className="feedback-text">درست!</span>
          </>
        ) : (
          <>
            <div className="feedback-icon error">✗</div>
            <div className="feedback-details">
              <span className="expected">متوقع: {expectedKey?.toUpperCase()}</span>
              <span className="pressed">دبایا: {pressedKey?.toUpperCase() || '---'}</span>
            </div>
          </>
        )}
      </div>
      
      <style jsx>{`
        .key-validation-overlay {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 1000;
          animation: fadeIn 0.2s ease;
        }
        
        .key-validation-overlay.valid .feedback-content {
          background: ${COLORS.success};
          border: 3px solid #059669;
        }
        
        .key-validation-overlay.invalid .feedback-content {
          background: ${COLORS.error};
          border: 3px solid #DC2626;
          animation: shake 0.4s ease;
        }
        
        .feedback-content {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px 32px;
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          color: white;
        }
        
        .feedback-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: bold;
          background: rgba(255, 255, 255, 0.2);
        }
        
        .feedback-icon.success {
          background: rgba(255, 255, 255, 0.3);
        }
        
        .feedback-icon.error {
          background: rgba(255, 255, 255, 0.3);
        }
        
        .feedback-text {
          font-size: 28px;
          font-weight: bold;
          font-family: 'Noto Nastaliq Urdu', serif;
        }
        
        .feedback-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .expected {
          font-size: 18px;
          font-weight: bold;
        }
        
        .pressed {
          font-size: 14px;
          opacity: 0.9;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translate(-50%, -60%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          50% { transform: translateX(8px); }
          75% { transform: translateX(-8px); }
        }
      `}</style>
    </div>
  );
};

export default KeyValidationOverlay;
