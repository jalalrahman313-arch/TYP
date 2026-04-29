import React, { useState } from 'react';
import { URDI_UI, COLORS } from '../utils/constants';

const HomeScreen = ({ onStartLesson, onViewLessons, onViewReport }) => {
  const [greeting, setGreeting] = useState('');

  React.useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('صبح بخیر');
    } else if (hour < 17) {
      setGreeting('دوپہر بخیر');
    } else {
      setGreeting('شام بخیر');
    }
  }, []);

  return (
    <div className="home-screen">
      <div className="welcome-section">
        <h1 className="app-title">اردو ٹائپنگ ٹرینر</h1>
        <p className="greeting">{greeting}! آئیے ٹائپنگ سیکھیں</p>
      </div>

      <div className="quick-start-card">
        <h2 className="card-title">آج کی مشق</h2>
        <p className="card-description">سبق 1: بائیں جانب ہوم رو</p>
        <button className="start-button" onClick={() => onStartLesson(1)}>
          {URDI_UI.start} →
        </button>
      </div>

      <div className="features-grid">
        <div className="feature-card" onClick={onViewLessons}>
          <div className="feature-icon">📚</div>
          <h3 className="feature-title">{URDI_UI.lessons}</h3>
          <p className="feature-desc">9 مرحلہ وار سبق</p>
        </div>

        <div className="feature-card" onClick={onViewReport}>
          <div className="feature-icon">📊</div>
          <h3 className="feature-title">{URDI_UI.report}</h3>
          <p className="feature-desc">اپنی کارکردگی دیکھیں</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⌨️</div>
          <h3 className="feature-title">انگلیوں کی رہنمائی</h3>
          <p className="feature-desc">رنگین انگلی نشانیاں</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🏆</div>
          <h3 className="feature-title">سرٹیفکیٹ</h3>
          <p className="feature-desc">مکمل کرنے پر ایوارڈ</p>
        </div>
      </div>

      <div className="info-section">
        <h3 className="info-title">کیسے سیکھیں؟</h3>
        <ol className="info-steps">
          <li>ہر سبق میں تین 5 منٹ کے بلاک ہیں</li>
          <li>پہلے بلاک میں حروف کو پہچانیں</li>
          <li>دوسرے بلاک میں ترتیب کی مشق کریں</li>
          <li>تیسرے بلاک میں الفاظ اور جملے ٹائپ کریں</li>
          <li>اگلے سبق کے لیے 85% درستگی حاصل کریں</li>
        </ol>
      </div>

      <style jsx>{`
        .home-screen {
          min-height: 100vh;
          background: linear-gradient(180deg, #2563EB 0%, #1E40AF 100%);
          padding: 24px 16px 100px;
          color: white;
        }

        .welcome-section {
          text-align: center;
          margin-bottom: 24px;
        }

        .app-title {
          font-size: 32px;
          font-weight: bold;
          margin: 0 0 8px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .greeting {
          font-size: 18px;
          opacity: 0.9;
          margin: 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .quick-start-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 24px;
          margin-bottom: 24px;
          color: #1E293B;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .card-title {
          font-size: 20px;
          font-weight: bold;
          margin: 0 0 8px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .card-description {
          font-size: 16px;
          color: #64748B;
          margin: 0 0 16px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .start-button {
          width: 100%;
          background: #2563EB;
          color: white;
          border: none;
          padding: 16px;
          border-radius: 12px;
          font-size: 18px;
          font-family: 'Noto Nastaliq Urdu', serif;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .start-button:hover {
          background: #1D4ED8;
          transform: translateY(-2px);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .feature-card:hover {
          background: rgba(255, 255, 255, 0.25);
          transform: translateY(-2px);
        }

        .feature-icon {
          font-size: 36px;
          margin-bottom: 8px;
        }

        .feature-title {
          font-size: 16px;
          font-weight: bold;
          margin: 0 0 4px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .feature-desc {
          font-size: 12px;
          opacity: 0.8;
          margin: 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .info-section {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 20px;
        }

        .info-title {
          font-size: 18px;
          font-weight: bold;
          margin: 0 0 12px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .info-steps {
          margin: 0;
          padding-right: 20px;
          font-size: 14px;
          line-height: 1.8;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .info-steps li {
          margin-bottom: 8px;
        }
      `}</style>
    </div>
  );
};

export default HomeScreen;
