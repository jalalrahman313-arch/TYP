import React, { useState } from 'react';
import { URDI_UI, LESSON_DATA } from './utils/constants';
import HomeScreen from './screens/HomeScreen';
import LessonsScreen from './screens/LessonsScreen';
import PracticeScreen from './screens/PracticeScreen';
import ReportScreen from './screens/ReportScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [activeBlock, setActiveBlock] = useState(0);

  const handleStartLesson = (lessonId) => {
    // Find lesson by ID
    const lesson = LESSON_DATA.find(l => l.id === lessonId);
    if (lesson) {
      setSelectedLesson(lesson);
      setActiveBlock(0);
      setCurrentScreen('practice');
    }
  };

  const handleLessonClick = (lesson) => {
    setSelectedLesson(lesson);
    setActiveBlock(0);
    setCurrentScreen('practice');
  };

  const handlePracticeComplete = () => {
    setCurrentScreen('home');
    setSelectedLesson(null);
    setActiveBlock(0);
  };

  const handleExitPractice = () => {
    setCurrentScreen('lessons');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            onStartLesson={handleStartLesson}
            onViewLessons={() => setCurrentScreen('lessons')}
            onViewReport={() => setCurrentScreen('report')}
          />
        );
      case 'lessons':
        return (
          <LessonsScreen
            onSelectLesson={handleLessonClick}
          />
        );
      case 'practice':
        return (
          <PracticeScreen
            lesson={selectedLesson}
            blockIndex={activeBlock}
            onComplete={handlePracticeComplete}
            onExit={handleExitPractice}
          />
        );
      case 'report':
        return (
          <ReportScreen
            onResetProgress={() => setCurrentScreen('home')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app">
      {renderScreen()}
      
      {currentScreen !== 'practice' && (
        <nav className="bottom-nav">
          <button 
            className={`nav-item ${currentScreen === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentScreen('home')}
          >
            <span className="nav-icon">🏠</span>
            <span className="nav-label">{URDI_UI.home}</span>
          </button>
          
          <button 
            className={`nav-item ${currentScreen === 'lessons' ? 'active' : ''}`}
            onClick={() => setCurrentScreen('lessons')}
          >
            <span className="nav-icon">📖</span>
            <span className="nav-label">{URDI_UI.lessons}</span>
          </button>
          
          <button 
            className={`nav-item ${currentScreen === 'report' ? 'active' : ''}`}
            onClick={() => setCurrentScreen('report')}
          >
            <span className="nav-icon">📊</span>
            <span className="nav-label">{URDI_UI.report}</span>
          </button>
        </nav>
      )}
      
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Noto Nastaliq Urdu', serif;
          background: #F8FAFC;
          direction: rtl;
        }
        
        .app {
          min-height: 100vh;
          position: relative;
        }
        
        .bottom-nav {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: #FFFFFF;
          display: flex;
          justify-content: space-around;
          padding: 8px 0;
          box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.1);
          z-index: 100;
        }
        
        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 8px 16px;
          background: none;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 80px;
        }
        
        .nav-item.active {
          color: #2563EB;
        }
        
        .nav-item:hover:not(.active) {
          background: #F1F5F9;
          border-radius: 8px;
        }
        
        .nav-icon {
          font-size: 24px;
        }
        
        .nav-label {
          font-size: 12px;
          font-family: 'Noto Nastaliq Urdu', serif;
        }
      `}</style>
    </div>
  );
}

// Import LESSON_DATA for navigation

export default App;
