import { openDB } from 'idb';

const DB_NAME = 'typing_tutor_db';
const DB_VERSION = 1;

export class LocalDB {
  constructor() {
    this.db = null;
  }

  async init() {
    if (!this.db) {
      this.db = await openDB(DB_NAME, DB_VERSION, {
        upgrade(db) {
          // User progress store
          if (!db.objectStoreNames.contains('progress')) {
            db.createObjectStore('progress', { keyPath: 'lessonId' });
          }
          // Settings store
          if (!db.objectStoreNames.contains('settings')) {
            db.createObjectStore('settings', { keyPath: 'key' });
          }
          // Practice history store
          if (!db.objectStoreNames.contains('history')) {
            const historyStore = db.createObjectStore('history', { 
              keyPath: 'id', 
              autoIncrement: true 
            });
            historyStore.createIndex('lessonId', 'lessonId');
            historyStore.createIndex('timestamp', 'timestamp');
          }
        },
      });
    }
    return this.db;
  }

  // Progress operations
  async saveProgress(lessonId, data) {
    const db = await this.init();
    const tx = db.transaction('progress', 'readwrite');
    await tx.store.put({ lessonId, ...data, updatedAt: new Date().toISOString() });
    await tx.done;
  }

  async getProgress(lessonId) {
    const db = await this.init();
    return await db.get('progress', lessonId);
  }

  async getAllProgress() {
    const db = await this.init();
    return await db.getAll('progress');
  }

  async unlockLesson(lessonId) {
    const db = await this.init();
    const progress = await db.get('progress', lessonId);
    if (progress) {
      await db.put('progress', { ...progress, unlocked: true });
    } else {
      await db.put('progress', { lessonId, unlocked: true, completed: false });
    }
  }

  async isLessonUnlocked(lessonId) {
    if (lessonId === 1) return true;
    const progress = await this.getProgress(lessonId);
    return progress?.unlocked || false;
  }

  // Settings operations
  async saveSetting(key, value) {
    const db = await this.init();
    await db.put('settings', { key, value });
  }

  async getSetting(key) {
    const db = await this.init();
    const result = await db.get('settings', key);
    return result?.value;
  }

  async getAllSettings() {
    const db = await this.init();
    const settings = await db.getAll('settings');
    return settings.reduce((acc, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
  }

  // History operations
  async savePracticeHistory(data) {
    const db = await this.init();
    await db.add('history', {
      ...data,
      timestamp: new Date().toISOString(),
    });
  }

  async getPracticeHistory(lessonId) {
    const db = await this.init();
    const index = db.transaction('history').store.index('lessonId');
    return await index.getAll(lessonId);
  }

  async getAllPracticeHistory() {
    const db = await this.init();
    return await db.getAll('history');
  }

  // Statistics
  async getStatistics() {
    const db = await this.init();
    const allHistory = await db.getAll('history');
    const allProgress = await db.getAll('progress');
    
    const totalSessions = allHistory.length;
    const completedLessons = allProgress.filter(p => p.completed).length;
    const totalAccuracy = allHistory.reduce((sum, h) => sum + (h.accuracy || 0), 0);
    const avgAccuracy = totalSessions > 0 ? totalAccuracy / totalSessions : 0;
    
    return {
      totalSessions,
      completedLessons,
      avgAccuracy: Math.round(avgAccuracy),
      totalPracticeTime: allHistory.reduce((sum, h) => sum + (h.duration || 0), 0),
    };
  }

  // Reset progress
  async resetProgress() {
    const db = await this.init();
    const tx = db.transaction(['progress', 'history'], 'readwrite');
    await tx.objectStore('progress').clear();
    await tx.objectStore('history').clear();
    await tx.done;
  }
}

export const localDB = new LocalDB();
