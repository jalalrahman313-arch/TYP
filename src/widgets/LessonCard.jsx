import React from 'react';

const LessonCard = ({ lesson, isUnlocked, progress, onClick }) => {
  const completionPercentage = progress?.accuracy || 0;
  const isCompleted = progress?.completed || false;

  return (
    <div 
      className={`lesson-card ${!isUnlocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`}
      onClick={isUnlocked ? onClick : undefined}
    >
      <div className="lesson-header">
        <div className="lesson-number">{lesson.id}</div>
        <div className="lesson-status">
          {isCompleted && <span className="status-badge complete">مکمل</span>}
          {!isUnlocked && <span className="status-badge locked">لاک</span>}
          {isUnlocked && !isCompleted && <span className="status-badge in-progress">جاری</span>}
        </div>
      </div>
      
      <h3 className="lesson-title">{lesson.title}</h3>
      <p className="lesson-subtitle">{lesson.subtitle}</p>
      <p className="lesson-description">{lesson.description}</p>
      
      {isUnlocked && (
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${completionPercentage}%` }}
          />
          <span className="progress-text">{completionPercentage}%</span>
        </div>
      )}
      
      {!isUnlocked && (
        <div className="lock-overlay">
          <span className="lock-icon">🔒</span>
          <span className="lock-text">85% درستگی ضروری</span>
        </div>
      )}
      
      <style jsx>{`
        .lesson-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .lesson-card:hover:not(.locked) {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        }
        
        .lesson-card.locked {
          opacity: 0.7;
          cursor: not-allowed;
          background: #F1F5F9;
        }
        
        .lesson-card.completed {
          border: 2px solid #10B981;
        }
        
        .lesson-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        
        .lesson-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #2563EB;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          font-weight: bold;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }
        
        .lesson-card.completed .lesson-number {
          background: #10B981;
        }
        
        .lesson-card.locked .lesson-number {
          background: #94A3B8;
        }
        
        .status-badge {
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-family: 'Noto Nastaliq Urdu', serif;
        }
        
        .status-badge.complete {
          background: #D1FAE5;
          color: #059669;
        }
        
        .status-badge.locked {
          background: #E2E8F0;
          color: #64748B;
        }
        
        .status-badge.in-progress {
          background: #DBEAFE;
          color: #2563EB;
        }
        
        .lesson-title {
          font-size: 20px;
          font-weight: bold;
          color: #1E293B;
          margin: 0 0 8px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }
        
        .lesson-subtitle {
          font-size: 16px;
          color: #64748B;
          margin: 0 0 8px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }
        
        .lesson-description {
          font-size: 14px;
          color: #64748B;
          margin: 0 0 16px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }
        
        .progress-bar {
          height: 8px;
          background: #E2E8F0;
          border-radius: 4px;
          position: relative;
          overflow: visible;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2563EB, #10B981);
          border-radius: 4px;
          transition: width 0.5s ease;
        }
        
        .progress-text {
          position: absolute;
          left: 50%;
          top: -20px;
          transform: translateX(-50%);
          font-size: 12px;
          color: #64748B;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }
        
        .lock-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.8);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .lock-icon {
          font-size: 32px;
        }
        
        .lock-text {
          font-size: 14px;
          color: #64748B;
          font-family: 'Noto Nastaliq Urdu', serif;
        }
      `}</style>
    </div>
  );
};

export default LessonCard;
