import React, { useState, useEffect } from 'react';
import { LESSON_DATA, URDI_UI, COLORS } from '../utils/constants';
import { localDB } from '../services/local_db';
import ProgressRing from '../widgets/ProgressRing';

const ReportScreen = ({ onResetProgress }) => {
  const [stats, setStats] = useState({
    totalSessions: 0,
    completedLessons: 0,
    avgAccuracy: 0,
    totalPracticeTime: 0,
  });
  const [lessonProgress, setLessonProgress] = useState([]);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const statistics = await localDB.getStatistics();
      setStats(statistics);
      
      const allProgress = await localDB.getAllProgress();
      const progressWithLessons = allProgress.map(p => {
        const lesson = LESSON_DATA.find(l => l.id === p.lessonId);
        return {
          ...p,
          lessonTitle: lesson?.title || `سبق ${p.lessonId}`,
        };
      });
      setLessonProgress(progressWithLessons);
    } catch (error) {
      console.error('Error loading statistics:', error);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours} گھنٹے ${mins} منٹ`;
    }
    return `${mins} منٹ`;
  };

  const handleReset = async () => {
    if (window.confirm('کیا آپ واقعی تمام کارکردگی کو ری سیٹ کرنا چاہتے ہیں؟')) {
      await localDB.resetProgress();
      loadStatistics();
      onResetProgress?.();
    }
  };

  return (
    <div className="report-screen">
      <div className="screen-header">
        <h1 className="screen-title">{URDI_UI.report}</h1>
        <p className="screen-subtitle">آپ کی ٹائپنگ کارکردگی کا جائزہ</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <ProgressRing 
            progress={stats.avgAccuracy} 
            size={100} 
            strokeWidth={6}
            showLabel={true}
            color={COLORS.success}
          />
          <span className="stat-label">{URDI_UI.accuracy}</span>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.completedLessons}</div>
          <span className="stat-label">مکمل سبق</span>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats.totalSessions}</div>
          <span className="stat-label">کل سیشن</span>
        </div>

        <div className="stat-card">
          <div className="stat-value">{formatTime(stats.totalPracticeTime)}</div>
          <span className="stat-label">کل مشق کا وقت</span>
        </div>
      </div>

      {lessonProgress.length > 0 && (
        <div className="progress-section">
          <h2 className="section-title">سبق کی کارکردگی</h2>
          <div className="progress-list">
            {lessonProgress.map((p) => (
              <div key={p.lessonId} className="progress-item">
                <span className="lesson-name">{p.lessonTitle}</span>
                <div className="item-stats">
                  <span className={`status ${p.completed ? 'complete' : 'incomplete'}`}>
                    {p.completed ? '✓ مکمل' : '◐ جاری'}
                  </span>
                  {p.accuracy !== undefined && (
                    <span className="accuracy">{p.accuracy}% درستگی</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="actions-section">
        <button className="reset-button" onClick={handleReset}>
          {URDI_UI.retry} - ری سیٹ کریں
        </button>
      </div>

      <style jsx>{`
        .report-screen {
          min-height: 100vh;
          background: #F8FAFC;
          padding: 20px 16px 100px;
        }

        .screen-header {
          text-align: center;
          margin-bottom: 24px;
        }

        .screen-title {
          font-size: 28px;
          font-weight: bold;
          color: #1E293B;
          margin: 0 0 8px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .screen-subtitle {
          font-size: 16px;
          color: #64748B;
          margin: 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        .stat-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .stat-value {
          font-size: 36px;
          font-weight: bold;
          color: #2563EB;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }

        .stat-label {
          font-size: 14px;
          color: #64748B;
          font-family: 'Noto Nastaliq Urdu', serif;
          text-align: center;
        }

        .progress-section {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .section-title {
          font-size: 20px;
          font-weight: bold;
          color: #1E293B;
          margin: 0 0 16px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .progress-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .progress-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: #F1F5F9;
          border-radius: 8px;
        }

        .lesson-name {
          font-size: 16px;
          color: #1E293B;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .item-stats {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
        }

        .status {
          font-size: 14px;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .status.complete {
          color: #10B981;
        }

        .status.incomplete {
          color: #64748B;
        }

        .accuracy {
          font-size: 12px;
          color: #64748B;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }

        .actions-section {
          text-align: center;
        }

        .reset-button {
          background: #EF4444;
          color: white;
          border: none;
          padding: 14px 32px;
          border-radius: 12px;
          font-size: 16px;
          font-family: 'Noto Nastaliq Urdu', serif;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .reset-button:hover {
          background: #DC2626;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

export default ReportScreen;
