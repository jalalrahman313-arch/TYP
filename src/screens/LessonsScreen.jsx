import React, { useState } from 'react';
import { LESSON_DATA, URDI_UI, COLORS } from '../utils/constants';
import { localDB } from '../services/local_db';
import LessonCard from '../widgets/LessonCard';

const LessonsScreen = ({ onSelectLesson }) => {
  const [lessons, setLessons] = useState(LESSON_DATA);
  const [progressData, setProgressData] = useState({});
  const [unlockedLessons, setUnlockedLessons] = useState([1]);

  React.useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const allProgress = await localDB.getAllProgress();
      const progressMap = {};
      const unlocked = [1]; // First lesson always unlocked
      
      allProgress.forEach(p => {
        progressMap[p.lessonId] = p;
        if (p.unlocked && p.lessonId > 1) {
          unlocked.push(p.lessonId);
        }
      });
      
      setProgressData(progressMap);
      setUnlockedLessons(unlocked);
    } catch (error) {
      console.error('Error loading progress:', error);
    }
  };

  const handleLessonClick = (lesson) => {
    if (unlockedLessons.includes(lesson.id)) {
      onSelectLesson(lesson);
    }
  };

  return (
    <div className="lessons-screen">
      <div className="screen-header">
        <h1 className="screen-title">{URDI_UI.lessons}</h1>
        <p className="screen-subtitle">مرحلہ وار انگلش ٹائپنگ سیکھیں</p>
      </div>
      
      <div className="lessons-list">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            isUnlocked={unlockedLessons.includes(lesson.id)}
            progress={progressData[lesson.id]}
            onClick={() => handleLessonClick(lesson)}
          />
        ))}
      </div>
      
      <style jsx>{`
        .lessons-screen {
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
        
        .lessons-list {
          max-width: 600px;
          margin: 0 auto;
        }
      `}</style>
    </div>
  );
};

export default LessonsScreen;
