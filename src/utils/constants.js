// Color Palette
export const COLORS = {
  primary: '#2563EB',      // Calm Blue
  success: '#10B981',      // Green
  error: '#EF4444',        // Red
  background: '#F8FAFC',   // Light Gray
  card: '#FFFFFF',         // White
  text: '#1E293B',         // Dark Gray
  textLight: '#64748B',    // Medium Gray
  
  // Finger colors for hand guide
  leftPinky: '#8B5CF6',
  leftRing: '#3B82F6',
  leftMiddle: '#10B981',
  leftIndex: '#F59E0B',
  rightIndex: '#EF4444',
  rightMiddle: '#EC4899',
  rightRing: '#8B5CF6',
  rightPinky: '#6366F1',
  thumb: '#14B8A6',
};

// Lesson data structure
export const LESSON_DATA = [
  {
    id: 1,
    title: 'بائیں جانب ہوم رو',
    subtitle: 'A, S, D, F',
    description: 'بائیں ہاتھ کی انگلیوں کو ہوم رو پر رکھیں',
    focusKeys: ['a', 's', 'd', 'f'],
    fingerMap: {
      'a': 'leftPinky',
      's': 'leftRing',
      'd': 'leftMiddle',
      'f': 'leftIndex',
    },
    blocks: [
      { type: 'observation', duration: 300 },
      { type: 'sequence', duration: 300 },
      { type: 'sentence', duration: 300 },
    ],
    unlockRequirement: null,
  },
  {
    id: 2,
    title: 'دائیں جانب ہوم رو',
    subtitle: 'J, K, L, ;',
    description: 'دائیں ہاتھ کی انگلیوں کو ہوم رو پر رکھیں',
    focusKeys: ['j', 'k', 'l', ';'],
    fingerMap: {
      'j': 'rightIndex',
      'k': 'rightMiddle',
      'l': 'rightRing',
      ';': 'rightPinky',
    },
    blocks: [
      { type: 'observation', duration: 300 },
      { type: 'sequence', duration: 300 },
      { type: 'sentence', duration: 300 },
    ],
    unlockRequirement: 85,
  },
  {
    id: 3,
    title: 'مکمل ہوم رو',
    subtitle: 'A S D F J K L ;',
    description: 'دونوں ہاتھوں سے ہوم رو کی مشق',
    focusKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';'],
    fingerMap: {
      'a': 'leftPinky',
      's': 'leftRing',
      'd': 'leftMiddle',
      'f': 'leftIndex',
      'j': 'rightIndex',
      'k': 'rightMiddle',
      'l': 'rightRing',
      ';': 'rightPinky',
    },
    blocks: [
      { type: 'observation', duration: 300 },
      { type: 'sequence', duration: 300 },
      { type: 'sentence', duration: 300 },
    ],
    unlockRequirement: 85,
  },
  {
    id: 4,
    title: 'اوپری قطار',
    subtitle: 'Q W E R T Y U I O P',
    description: 'اوپری قطار کے حروف کی مشق',
    focusKeys: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    fingerMap: {
      'q': 'leftPinky',
      'w': 'leftRing',
      'e': 'leftMiddle',
      'r': 'leftIndex',
      't': 'leftIndex',
      'y': 'rightIndex',
      'u': 'rightIndex',
      'i': 'rightMiddle',
      'o': 'rightRing',
      'p': 'rightPinky',
    },
    blocks: [
      { type: 'observation', duration: 300 },
      { type: 'sequence', duration: 300 },
      { type: 'sentence', duration: 300 },
    ],
    unlockRequirement: 85,
  },
  {
    id: 5,
    title: 'نیچے کی قطار',
    subtitle: 'Z X C V B N M , . /',
    description: 'نیچے کی قطار کے حروف کی مشق',
    focusKeys: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
    fingerMap: {
      'z': 'leftPinky',
      'x': 'leftRing',
      'c': 'leftMiddle',
      'v': 'leftIndex',
      'b': 'leftIndex',
      'n': 'rightIndex',
      'm': 'rightIndex',
      ',': 'rightMiddle',
      '.': 'rightRing',
      '/': 'rightPinky',
    },
    blocks: [
      { type: 'observation', duration: 300 },
      { type: 'sequence', duration: 300 },
      { type: 'sentence', duration: 300 },
    ],
    unlockRequirement: 85,
  },
  {
    id: 6,
    title: 'نمبرز اور علامات',
    subtitle: '1 2 3 4 5 6 7 8 9 0',
    description: 'نمبرز اور عام علامات کی مشق',
    focusKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '!', '@', '#', '$', '%', '&', '*', '(', ')'],
    fingerMap: {},
    blocks: [
      { type: 'observation', duration: 300 },
      { type: 'sequence', duration: 300 },
      { type: 'sentence', duration: 300 },
    ],
    unlockRequirement: 85,
  },
  {
    id: 7,
    title: 'عام الفاظ',
    subtitle: 'English Words',
    description: 'عام انگلش الفاظ اور جملے',
    focusKeys: [],
    words: ['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his', 'how', 'man', 'new', 'now', 'old', 'see', 'two', 'way', 'who', 'boy', 'did', 'its', 'let', 'put', 'say', 'she', 'too', 'use'],
    blocks: [
      { type: 'observation', duration: 300 },
      { type: 'sequence', duration: 300 },
      { type: 'sentence', duration: 300 },
    ],
    unlockRequirement: 85,
  },
  {
    id: 8,
    title: 'رفتار اور درستگی',
    subtitle: 'Speed & Accuracy',
    description: 'ٹائمڈ مشقیں اور غلطیوں کی اصلاح',
    focusKeys: [],
    timed: true,
    blocks: [
      { type: 'timed', duration: 300 },
      { type: 'timed', duration: 300 },
      { type: 'timed', duration: 300 },
    ],
    unlockRequirement: 85,
  },
  {
    id: 9,
    title: 'حتمی تشخیص',
    subtitle: 'Final Assessment',
    description: 'مکمل کی بورڈ ٹیسٹ اور سرٹیفکیٹ',
    focusKeys: [],
    finalTest: true,
    blocks: [
      { type: 'test', duration: 300 },
    ],
    unlockRequirement: 85,
  },
];

// Urdu translations for UI
export const URDI_UI = {
  home: 'ہوم',
  lessons: 'سبق',
  report: 'رپورٹ',
  start: 'شروع کریں',
  next: 'اگلا',
  previous: 'پچھلا',
  correct: 'درست',
  incorrect: 'غلط',
  accuracy: 'درستگی',
  speed: 'رفتار',
  time: 'وقت',
  score: 'اسکور',
  completed: 'مکمل',
  locked: 'لاک',
  retry: 'دوبارہ کوشش کریں',
  continue: 'جاری رکھیں',
  congratulations: 'مبارک ہو!',
  keepPracticing: 'مشق جاری رکھیں',
  lessonComplete: 'سبق مکمل!',
  accuracyRequired: 'اگلے سبق کے لیے %85 درستگی ضروری ہے',
  fingers: 'انگلیاں',
  keys: 'کلیدیں',
  practice: 'مشق',
  settings: 'ترتیبات',
  sound: 'آواز',
  vibration: 'کمپن',
  language: 'زبان',
  about: 'کے بارے میں',
};

// Keyboard layout for visual guide
export const KEYBOARD_LAYOUT = {
  row1: ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  row2: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']'],
  row3: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  row4: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/',],
  space: ' ',
};

// Finger to key mapping for touch typing
export const FINGER_KEY_MAP = {
  leftPinky: ['`', '1', 'q', 'a', 'z'],
  leftRing: ['2', 'w', 's', 'x'],
  leftMiddle: ['3', 'e', 'd', 'c'],
  leftIndex: ['4', '5', 'r', 't', 'f', 'g', 'v', 'b'],
  rightIndex: ['6', '7', 'y', 'u', 'h', 'j', 'n', 'm'],
  rightMiddle: ['8', 'i', 'k', ','],
  rightRing: ['9', 'o', 'l', '.'],
  rightPinky: ['0', '-', '=', 'p', '[', ']', ';', "'", 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
  leftThumb: [' '],
  rightThumb: [' '],
};
