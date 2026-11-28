import { StorageData, UserProfile, PeriodRecord, MoodLogEntry } from '../types';

const STORAGE_KEY = 'naricare_app_data_v1';

// Calculate realistic default dates: today is local 2026-11-11
const now = new Date();
const formatDateIso = (d: Date) => d.toISOString().split('T')[0];

const day14Ago = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
const day42Ago = new Date(now.getTime() - 42 * 24 * 60 * 60 * 1000);
const day70Ago = new Date(now.getTime() - 70 * 24 * 60 * 60 * 1000);

export const DEFAULT_DEMO_DATA: StorageData = {
  profile: {
    name: 'Nusrat Jahan',
    age: 24,
    cycleLength: 28,
    periodDuration: 5,
    lastPeriodStart: formatDateIso(day14Ago),
    lastPeriodEnd: formatDateIso(new Date(day14Ago.getTime() + 4 * 24 * 60 * 60 * 1000)),
    isRegular: true,
    typicalSymptoms: ['cramps', 'bloating', 'fatigue'],
    painLevel: 3,
    complications: ['none'],
    dietPreference: 'medium',
    waterIntake: '1-2L',
    wellnessGoals: ['track_cycle', 'reduce_pain', 'budget_diet'],
    language: 'en',
    notificationsEnabled: true,
    reminderDaysBefore: 2,
    hasCompletedOnboarding: false, // will prompt on first visit or allow instant onboarding flow
  },
  periodRecords: [
    {
      id: 'rec_1',
      startDate: formatDateIso(day14Ago),
      endDate: formatDateIso(new Date(day14Ago.getTime() + 4 * 24 * 60 * 60 * 1000)),
      flow: 'medium',
      notes: 'Normal flow, slight cramps on day 1 & 2',
    },
    {
      id: 'rec_2',
      startDate: formatDateIso(day42Ago),
      endDate: formatDateIso(new Date(day42Ago.getTime() + 4 * 24 * 60 * 60 * 1000)),
      flow: 'heavy',
      notes: 'Heavy flow on day 2, drank ginger tea for relief',
    },
    {
      id: 'rec_3',
      startDate: formatDateIso(day70Ago),
      endDate: formatDateIso(new Date(day70Ago.getTime() + 5 * 24 * 60 * 60 * 1000)),
      flow: 'medium',
      notes: 'Regular on time cycle',
    },
  ],
  moodLogs: [
    {
      id: 'mood_1',
      date: formatDateIso(now),
      mood: 'calm',
      symptoms: [
        { type: 'bloating', intensity: 'mild' },
        { type: 'cravings', intensity: 'mild' }
      ],
      notes: 'Feeling energetic today, practiced light stretching.',
      createdAt: now.toISOString(),
    },
    {
      id: 'mood_2',
      date: formatDateIso(new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000)),
      mood: 'happy',
      symptoms: [],
      notes: 'Had a productive day at work.',
      createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'mood_3',
      date: formatDateIso(new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000)),
      mood: 'irritated',
      symptoms: [
        { type: 'cramps', intensity: 'moderate' },
        { type: 'fatigue', intensity: 'moderate' }
      ],
      notes: 'Day 2 of period, used hot water bag.',
      createdAt: new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000).toISOString(),
    }
  ],
  bookmarkedArticles: ['pain_heat_therapy', 'disorder_pcos'],
  favoriteMeals: ['meal_khichuri_egg', 'meal_kachu_shak'],
  completedLessons: ['lesson_basics_1'],
  quizScores: {
    'lesson_basics_1': 100
  },
  habitsCompletedToday: ['habit_water', 'habit_walk']
};

class StorageService {
  private cache: StorageData | null = null;
  private listeners: Set<(data: StorageData) => void> = new Set();

  constructor() {
    this.init();
  }

  private init() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        this.cache = JSON.parse(raw);
      } else {
        this.cache = DEFAULT_DEMO_DATA;
        this.saveToDisk(this.cache);
      }
    } catch (e) {
      console.warn('LocalStorage error or unavailable, falling back to in-memory state:', e);
      this.cache = DEFAULT_DEMO_DATA;
    }
  }

  private saveToDisk(data: StorageData) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      this.notifyListeners(data);
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }

  private notifyListeners(data: StorageData) {
    this.listeners.forEach((listener) => listener(data));
  }

  public subscribe(listener: (data: StorageData) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public getData(): StorageData {
    if (!this.cache) {
      this.init();
    }
    return this.cache || DEFAULT_DEMO_DATA;
  }

  public updateProfile(profile: Partial<UserProfile>): UserProfile {
    const data = this.getData();
    const updated: UserProfile = { ...data.profile, ...profile };
    const newData: StorageData = { ...data, profile: updated };
    this.cache = newData;
    this.saveToDisk(newData);
    return updated;
  }

  public addPeriodRecord(record: Omit<PeriodRecord, 'id'>): PeriodRecord {
    const data = this.getData();
    const newRecord: PeriodRecord = {
      ...record,
      id: `rec_${Date.now()}`
    };
    const records = [newRecord, ...data.periodRecords].sort(
      (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    );
    const newData: StorageData = {
      ...data,
      periodRecords: records,
      profile: {
        ...data.profile,
        lastPeriodStart: records[0].startDate
      }
    };
    this.cache = newData;
    this.saveToDisk(newData);
    return newRecord;
  }

  public deletePeriodRecord(id: string): void {
    const data = this.getData();
    const records = data.periodRecords.filter(r => r.id !== id);
    const newData: StorageData = { ...data, periodRecords: records };
    if (records.length > 0) {
      newData.profile.lastPeriodStart = records[0].startDate;
    }
    this.cache = newData;
    this.saveToDisk(newData);
  }

  public addMoodLog(log: Omit<MoodLogEntry, 'id' | 'createdAt'>): MoodLogEntry {
    const data = this.getData();
    // remove existing log for same date if exists
    const filtered = data.moodLogs.filter(m => m.date !== log.date);
    const newEntry: MoodLogEntry = {
      ...log,
      id: `mood_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    const newData: StorageData = {
      ...data,
      moodLogs: [newEntry, ...filtered].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      )
    };
    this.cache = newData;
    this.saveToDisk(newData);
    return newEntry;
  }

  public updateMoodLog(id: string, updated: Partial<MoodLogEntry>): void {
    const data = this.getData();
    const logs = data.moodLogs.map(m => m.id === id ? { ...m, ...updated } : m);
    logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const newData: StorageData = { ...data, moodLogs: logs };
    this.cache = newData;
    this.saveToDisk(newData);
  }

  public deleteMoodLog(id: string): void {
    const data = this.getData();
    const logs = data.moodLogs.filter(m => m.id !== id);
    const newData: StorageData = { ...data, moodLogs: logs };
    this.cache = newData;
    this.saveToDisk(newData);
  }

  public toggleBookmark(articleId: string): boolean {
    const data = this.getData();
    const exists = data.bookmarkedArticles.includes(articleId);
    const updated = exists
      ? data.bookmarkedArticles.filter(id => id !== articleId)
      : [...data.bookmarkedArticles, articleId];
    const newData: StorageData = { ...data, bookmarkedArticles: updated };
    this.cache = newData;
    this.saveToDisk(newData);
    return !exists;
  }

  public toggleFavoriteMeal(mealId: string): boolean {
    const data = this.getData();
    const exists = data.favoriteMeals.includes(mealId);
    const updated = exists
      ? data.favoriteMeals.filter(id => id !== mealId)
      : [...data.favoriteMeals, mealId];
    const newData: StorageData = { ...data, favoriteMeals: updated };
    this.cache = newData;
    this.saveToDisk(newData);
    return !exists;
  }

  public markLessonComplete(lessonId: string, score?: number): void {
    const data = this.getData();
    const completed = Array.from(new Set([...data.completedLessons, lessonId]));
    const scores = { ...data.quizScores };
    if (score !== undefined) {
      scores[lessonId] = score;
    }
    const newData: StorageData = { ...data, completedLessons: completed, quizScores: scores };
    this.cache = newData;
    this.saveToDisk(newData);
  }

  public toggleHabit(habitId: string): boolean {
    const data = this.getData();
    const currentHabits = data.habitsCompletedToday || [];
    const exists = currentHabits.includes(habitId);
    const updated = exists
      ? currentHabits.filter(id => id !== habitId)
      : [...currentHabits, habitId];
    const newData: StorageData = { ...data, habitsCompletedToday: updated };
    this.cache = newData;
    this.saveToDisk(newData);
    return !exists;
  }

  public resetToDefaultDemo(): void {
    this.cache = { ...DEFAULT_DEMO_DATA };
    this.saveToDisk(this.cache);
  }

  public clearAllData(): void {
    const emptyData: StorageData = {
      profile: {
        name: 'Guest User',
        cycleLength: 28,
        periodDuration: 5,
        lastPeriodStart: formatDateIso(new Date()),
        lastPeriodEnd: formatDateIso(new Date(Date.now() + 4 * 24 * 60 * 60 * 1000)),
        isRegular: true,
        typicalSymptoms: [],
        painLevel: 1,
        complications: ['none'],
        dietPreference: 'low',
        waterIntake: '1-2L',
        wellnessGoals: ['track_cycle'],
        language: 'en',
        notificationsEnabled: true,
        reminderDaysBefore: 2,
        hasCompletedOnboarding: false,
      },
      periodRecords: [],
      moodLogs: [],
      bookmarkedArticles: [],
      favoriteMeals: [],
      completedLessons: [],
      quizScores: {},
      habitsCompletedToday: []
    };
    this.cache = emptyData;
    this.saveToDisk(emptyData);
  }
}

export const storageService = new StorageService();
