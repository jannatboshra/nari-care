export type Language = 'en' | 'bn';

export type AppModule = 
  | 'dashboard'
  | 'tracker'
  | 'mood'
  | 'pain'
  | 'diet'
  | 'disorders'
  | 'education'
  | 'settings';

export type CyclePhase = 'menstrual' | 'follicular' | 'ovulation' | 'luteal';

export interface UserProfile {
  name: string;
  age?: number;
  cycleLength: number; // in days (typically 28)
  periodDuration: number; // in days (typically 5)
  lastPeriodStart: string; // ISO date string YYYY-MM-DD
  lastPeriodEnd?: string; // ISO date string YYYY-MM-DD
  isRegular: boolean;
  typicalSymptoms: SymptomType[];
  painLevel: number; // 1 (Mild) to 5 (Severe)
  complications: string[]; // e.g. 'none', 'pcos', 'endometriosis', 'heavy_bleeding', 'irregular'
  dietPreference: BudgetTier; // 'low', 'medium', 'flexible'
  waterIntake: string; // '<1L', '1-2L', '2-3L'
  wellnessGoals: string[]; // 'track_cycle', 'reduce_pain', 'budget_diet', 'learn_disorders'
  language: Language;
  notificationsEnabled: boolean;
  reminderDaysBefore: number; // e.g. 2 days before
  hasCompletedOnboarding: boolean;
}

export interface PeriodRecord {
  id: string;
  startDate: string;
  endDate?: string;
  flow: 'light' | 'medium' | 'heavy' | 'spotting';
  notes?: string;
}

export type MoodType = 'happy' | 'calm' | 'sad' | 'irritated' | 'anxious' | 'tired' | 'stressed';

export type SymptomType = 
  | 'cramps'
  | 'headache'
  | 'bloating'
  | 'breast_tenderness'
  | 'fatigue'
  | 'acne'
  | 'back_pain'
  | 'cravings'
  | 'insomnia';

export type Intensity = 'mild' | 'moderate' | 'severe';

export interface MoodLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  mood: MoodType;
  symptoms: {
    type: SymptomType;
    intensity: Intensity;
  }[];
  notes?: string;
  createdAt: string;
}

export type BudgetTier = 'low' | 'medium' | 'flexible';

export interface FoodItem {
  id: string;
  nameEn: string;
  nameBn: string;
  category: 'breakfast' | 'lunch' | 'snacks' | 'dinner';
  cyclePhases: CyclePhase[];
  budgetTier: BudgetTier;
  nutritionHighlights: {
    en: string;
    bn: string;
  };
  estimatedPriceBdt: number;
  emoji?: string;
  caloriesApprox?: number;
  preparationTip: {
    en: string;
    bn: string;
  };
  benefits: {
    en: string;
    bn: string;
  };
}

export interface PainCareArticle {
  id: string;
  titleEn: string;
  titleBn: string;
  category: 'understanding' | 'self_care' | 'heat_therapy' | 'movement' | 'nutrition' | 'doctor_consultation';
  readTimeMinutes: number;
  summaryEn: string;
  summaryBn: string;
  contentEn: string[];
  contentBn: string[];
  warningSigns?: {
    en: string[];
    bn: string[];
  };
}

export interface MenstrualDisorder {
  id: string;
  nameEn: string;
  nameBn: string;
  subtitleEn: string;
  subtitleBn: string;
  emoji?: string;
  badgeColor?: string;
  overviewEn: string;
  overviewBn: string;
  symptomsEn: string[];
  symptomsBn: string[];
  possibleCausesEn: string[];
  possibleCausesBn: string[];
  whenToSeeDoctorEn: string[];
  whenToSeeDoctorBn: string[];
  lifestyleTipsEn: string[];
  lifestyleTipsBn: string[];
  mythsVsFacts: {
    mythEn: string;
    mythBn: string;
    factEn: string;
    factBn: string;
  }[];
}

export interface LessonQuizQuestion {
  id: string;
  questionEn: string;
  questionBn: string;
  optionsEn: string[];
  optionsBn: string[];
  correctAnswerIndex: number;
  explanationEn: string;
  explanationBn: string;
}

export interface EducationalLesson {
  id: string;
  titleEn: string;
  titleBn: string;
  subtitleEn?: string;
  subtitleBn?: string;
  emoji?: string;
  category: 'basics' | 'cycle' | 'hygiene' | 'cramps' | 'hormones' | 'myths';
  readTimeMinutes: number;
  contentEn: string;
  contentBn: string;
  keyTakeawaysEn: string[];
  keyTakeawaysBn: string[];
  quiz: LessonQuizQuestion[];
}

export interface StorageData {
  profile: UserProfile;
  periodRecords: PeriodRecord[];
  moodLogs: MoodLogEntry[];
  bookmarkedArticles: string[];
  favoriteMeals: string[];
  completedLessons: string[];
  quizScores: Record<string, number>;
  habitsCompletedToday: string[];
}
