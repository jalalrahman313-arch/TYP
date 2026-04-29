import React, { useState, useEffect, useCallback } from 'react';
import { URDI_UI, COLORS, FINGER_KEY_MAP } from '../utils/constants';
import { localDB } from '../services/local_db';
import TimerBar from '../widgets/TimerBar';
import HandKeyboardGuide from '../widgets/HandKeyboardGuide';
import KeyValidationOverlay from '../widgets/KeyValidationOverlay';

const PracticeScreen = ({ lesson, blockIndex = 0, onComplete, onExit }) => {
  const [currentText, setCurrentText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [feedback, setFeedback] = useState({ show: false, valid: false, expected: '', pressed: '' });
  const [blockComplete, setBlockComplete] = useState(false);
  const [settings, setSettings] = useState({ sound: true, vibration: true });

  const block = lesson.blocks[blockIndex];

  useEffect(() => {
    loadSettings();
    generateText();
  }, [lesson, blockIndex]);

  const loadSettings = async () => {
    try {
      const allSettings = await localDB.getAllSettings();
      setSettings({
        sound: allSettings.sound !== false,
        vibration: allSettings.vibration !== false,
      });
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const generateText = () => {
    let text = '';
    
    if (lesson.focusKeys && lesson.focusKeys.length > 0) {
      // Generate random sequences from focus keys
      for (let i = 0; i < 30; i++) {
        const randomKey = lesson.focusKeys[Math.floor(Math.random() * lesson.focusKeys.length)];
        text += randomKey;
        
        // Add spaces periodically
        if (i > 0 && i % 5 === 0) {
          text += ' ';
        }
      }
    } else if (lesson.words) {
      // Generate sentences from words
      const words = [];
      for (let i = 0; i < 15; i++) {
        words.push(lesson.words[Math.floor(Math.random() * lesson.words.length)]);
      }
      text = words.join(' ');
    } else {
      text = 'asdf jkl; asdf jkl;';
    }
    
    setCurrentText(text);
    setUserInput('');
    setCurrentIndex(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setBlockComplete(false);
  };

  const handleKeyPress = useCallback((event) => {
    if (blockComplete || currentIndex >= currentText.length) return;

    const expectedChar = currentText[currentIndex];
    const pressedChar = event.key;

    // Handle spacebar
    if (pressedChar === ' ' && expectedChar === ' ') {
      handleCorrectInput(' ');
      return;
    }

    // Handle Enter key
    if (pressedChar === 'Enter') {
      if (expectedChar === '\n' || currentIndex === currentText.length - 1) {
        handleCorrectInput('\n');
      } else {
        handleIncorrectInput(pressedChar, expectedChar);
      }
      return;
    }

    // Ignore non-character keys
    if (pressedChar.length > 1 && pressedChar !== 'Backspace') return;

    // Handle backspace (optional - can be disabled for strict mode)
    if (pressedChar === 'Backspace') {
      return;
    }

    // Validate input
    if (pressedChar.toLowerCase() === expectedChar.toLowerCase()) {
      handleCorrectInput(pressedChar);
    } else {
      handleIncorrectInput(pressedChar, expectedChar);
    }
  }, [currentText, currentIndex, blockComplete]);

  const handleCorrectInput = (char) => {
    setUserInput(prev => prev + char);
    setCurrentIndex(prev => prev + 1);
    setCorrectCount(prev => prev + 1);
    
    setFeedback({ show: true, valid: true, expected: char, pressed: char });
    
    if (settings.vibration && navigator.vibrate) {
      navigator.vibrate(30);
    }
  };

  const handleIncorrectInput = (pressed, expected) => {
    setIncorrectCount(prev => prev + 1);
    setFeedback({ show: true, valid: false, expected, pressed });
    
    if (settings.vibration && navigator.vibrate) {
      navigator.vibrate([50, 30, 50]);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    if (currentIndex >= currentText.length && currentText.length > 0) {
      setBlockComplete(true);
      saveProgress();
    }
  }, [currentIndex, currentText]);

  const saveProgress = async () => {
    const total = correctCount + incorrectCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    
    await localDB.savePracticeHistory({
      lessonId: lesson.id,
      blockIndex,
      correctCount,
      incorrectCount,
      accuracy,
      duration: block.duration,
    });

    if (accuracy >= 85) {
      await localDB.saveProgress(lesson.id, {
        completed: blockIndex >= lesson.blocks.length - 1,
        accuracy,
        unlocked: true,
      });
      
      // Unlock next lesson if this is the last block
      if (blockIndex >= lesson.blocks.length - 1 && lesson.id < LESSON_DATA.length) {
        await localDB.unlockLesson(lesson.id + 1);
      }
    }
  };

  const handleNextBlock = () => {
    if (blockIndex < lesson.blocks.length - 1) {
      // Move to next block
    } else {
      onComplete?.();
    }
  };

  const accuracy = () => {
    const total = correctCount + incorrectCount;
    if (total === 0) return 0;
    return Math.round((correctCount / total) * 100);
  };

  const getActiveKey = () => {
    if (currentIndex < currentText.length) {
      return currentText[currentIndex];
    }
    return null;
  };

  return (
    <div className="practice-screen">
      <div className="practice-header">
        <button className="back-button" onClick={onExit}>← واپس</button>
        <h2 className="lesson-title">{lesson.title}</h2>
        <div className="block-indicator">
          بلاک {blockIndex + 1} / {lesson.blocks.length}
        </div>
      </div>

      <TimerBar 
        duration={block.duration} 
        onComplete={() => {
          if (!blockComplete) {
            setBlockComplete(true);
            saveProgress();
          }
        }}
      />

      <div className="text-display">
        <div className="text-content">
          {currentText.split('').map((char, index) => {
            let className = 'char';
            if (index < currentIndex) {
              className += ' typed';
            }
            if (index === currentIndex) {
              className += ' current';
            }
            return (
              <span key={index} className={className}>
                {char === ' ' ? '␣' : char}
              </span>
            );
          })}
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">درستگی</span>
          <span className={`stat-value ${accuracy() >= 85 ? 'good' : 'bad'}`}>
            {accuracy()}%
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">درست</span>
          <span className="stat-value correct">{correctCount}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">غلط</span>
          <span className="stat-value incorrect">{incorrectCount}</span>
        </div>
      </div>

      <HandKeyboardGuide activeKey={getActiveKey()} />

      {blockComplete && (
        <div className="block-complete-overlay">
          <div className="complete-content">
            <h3>{accuracy() >= 85 ? '🎉 بہت خوب!' : '💪 مشق جاری رکھیں'}</h3>
            <p>درستگی: {accuracy()}%</p>
            <p>کل کی اسٹروک: {correctCount + incorrectCount}</p>
            
            {accuracy() >= 85 ? (
              blockIndex < lesson.blocks.length - 1 ? (
                <button className="next-button" onClick={handleNextBlock}>
                  اگلا بلاک →
                </button>
              ) : (
                <button className="complete-button" onClick={onComplete}>
                  سبق مکمل کریں ✓
                </button>
              )
            ) : (
              <button className="retry-button" onClick={generateText}>
                دوبارہ کوشش کریں ↻
              </button>
            )}
          </div>
        </div>
      )}

      <KeyValidationOverlay
        showFeedback={feedback.show}
        isValid={feedback.valid}
        expectedKey={feedback.expected}
        pressedKey={feedback.pressed}
        onDismiss={() => setFeedback({ ...feedback, show: false })}
      />

      <style jsx>{`
        .practice-screen {
          min-height: 100vh;
          background: #F8FAFC;
          padding: 16px;
          padding-bottom: 100px;
        }

        .practice-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .back-button {
          background: #FFFFFF;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 14px;
          font-family: 'Noto Nastaliq Urdu', serif;
          color: #64748B;
          cursor: pointer;
        }

        .lesson-title {
          font-size: 18px;
          font-weight: bold;
          color: #1E293B;
          margin: 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .block-indicator {
          font-size: 14px;
          color: #64748B;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }

        .text-display {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          min-height: 120px;
        }

        .text-content {
          font-size: 28px;
          line-height: 2;
          font-family: 'Courier New', monospace;
          direction: ltr;
          text-align: left;
        }

        .char {
          color: #CBD5E1;
        }

        .char.typed {
          color: #1E293B;
        }

        .char.current {
          background: #2563EB;
          color: white;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .stats-bar {
          display: flex;
          justify-content: space-around;
          background: #FFFFFF;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .stat-label {
          font-size: 12px;
          color: #64748B;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .stat-value {
          font-size: 24px;
          font-weight: bold;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }

        .stat-value.good {
          color: #10B981;
        }

        .stat-value.bad {
          color: #EF4444;
        }

        .stat-value.correct {
          color: #10B981;
        }

        .stat-value.incorrect {
          color: #EF4444;
        }

        .block-complete-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .complete-content {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 32px;
          text-align: center;
          max-width: 90%;
          width: 400px;
        }

        .complete-content h3 {
          font-size: 24px;
          color: #1E293B;
          margin: 0 0 16px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
        }

        .complete-content p {
          font-size: 16px;
          color: #64748B;
          margin: 8px 0;
          font-family: 'Noto Nastaliq Urdu', serif;
          direction: ltr;
        }

        .next-button,
        .complete-button,
        .retry-button {
          margin-top: 24px;
          padding: 14px 32px;
          border-radius: 12px;
          font-size: 16px;
          font-family: 'Noto Nastaliq Urdu', serif;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .next-button,
        .complete-button {
          background: #2563EB;
          color: white;
        }

        .retry-button {
          background: #F59E0B;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default PracticeScreen;
