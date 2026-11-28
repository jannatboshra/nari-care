import React, { useState } from 'react';
import {
  Calendar,
  Smile,
  HeartHandshake,
  UtensilsCrossed,
  Stethoscope,
  BookOpenCheck,
  Sparkles,
  Bell,
  Clock,
  Droplets,
  Heart,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ArrowRight,
  Flower2,
  Sun,
  Coffee,
  Plus,
  Compass,
} from 'lucide-react';
import { Card } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { AppModule, StorageData, MoodType, SymptomType } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';
import { calculateCycleMetrics } from '../../../services/cycleCalculator';
import { storageService } from '../../../services/storageService';
import { NativeAdCard } from '../../common/NativeAdCard';

interface DashboardViewProps {
  data: StorageData;
  setActiveModule: (module: AppModule) => void;
  onOpenProfile: () => void;
  onOpenOnboarding: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  data,
  setActiveModule,
  onOpenProfile,
  onOpenOnboarding,
}) => {
  const { t, formatNumber, language } = useLanguage();
  const profile = data.profile;
  const cycleMetrics = calculateCycleMetrics(
    profile.lastPeriodStart,
    profile.cycleLength,
    profile.periodDuration
  );

  const todayIso = new Date().toISOString().split('T')[0];
  const todayMoodLog = data.moodLogs.find((m) => m.date === todayIso);
  const [selectedMood, setSelectedMood] = useState<MoodType>(todayMoodLog?.mood || 'calm');
  const [selectedSymptoms, setSelectedSymptoms] = useState<SymptomType[]>(
    todayMoodLog?.symptoms.map((s) => s.type) || ['cramps']
  );
  const [quickSavedToast, setQuickSavedToast] = useState(false);

  // Generate 7-day horizontal calendar week strip centered on today
  const generateWeekDays = () => {
    const today = new Date();
    const days = [];
    for (let i = -3; i <= 3; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const isToday = i === 0;
      days.push({
        date: d.getDate(),
        dayName: d.toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US', { weekday: 'short' }),
        fullDateIso: d.toISOString().split('T')[0],
        isToday,
      });
    }
    return days;
  };

  const weekDays = generateWeekDays();

  const moodsList: { id: MoodType; labelEn: string; labelBn: string; emoji: string }[] = [
    { id: 'happy', labelEn: 'Happy', labelBn: 'আনন্দিত', emoji: '😊' },
    { id: 'calm', labelEn: 'Calm', labelBn: 'শান্ত', emoji: '😌' },
    { id: 'tired', labelEn: 'Tired', labelBn: 'ক্লান্ত', emoji: '😴' },
    { id: 'irritated', labelEn: 'Irritated', labelBn: 'বিরক্ত', emoji: '😤' },
    { id: 'anxious', labelEn: 'Anxious', labelBn: 'উদ্বিগ্ন', emoji: '😰' },
    { id: 'sad', labelEn: 'Sad', labelBn: 'বিষণ্ণ', emoji: '😢' },
    { id: 'stressed', labelEn: 'Stressed', labelBn: 'চাপগ্রস্ত', emoji: '😫' },
  ];

  const quickSymptoms: { id: SymptomType; labelEn: string; labelBn: string; emoji: string }[] = [
    { id: 'cramps', labelEn: 'Cramps', labelBn: 'ক্র্যাম্প', emoji: '⚡' },
    { id: 'headache', labelEn: 'Headache', labelBn: 'মাথাব্যথা', emoji: '🤕' },
    { id: 'bloating', labelEn: 'Bloating', labelBn: 'পেট ফাঁপা', emoji: '🎈' },
    { id: 'fatigue', labelEn: 'Fatigue', labelBn: 'ক্লান্তি', emoji: '😴' },
    { id: 'back_pain', labelEn: 'Back Pain', labelBn: 'কোমরে ব্যথা', emoji: '🦴' },
    { id: 'acne', labelEn: 'Acne', labelBn: 'ব্রণ', emoji: '✨' },
  ];

  const handleSaveQuickMood = (newMood: MoodType) => {
    setSelectedMood(newMood);
    storageService.addMoodLog({
      date: todayIso,
      mood: newMood,
      symptoms: selectedSymptoms.map((sym) => ({ type: sym, intensity: 'mild' })),
      notes: 'Logged directly from cute dashboard widget',
    });
    setQuickSavedToast(true);
    setTimeout(() => setQuickSavedToast(false), 1500);
  };

  const toggleQuickSymptom = (sym: SymptomType) => {
    const updated = selectedSymptoms.includes(sym)
      ? selectedSymptoms.filter((s) => s !== sym)
      : [...selectedSymptoms, sym];
    setSelectedSymptoms(updated);
    storageService.addMoodLog({
      date: todayIso,
      mood: selectedMood,
      symptoms: updated.map((s) => ({ type: s, intensity: 'mild' })),
      notes: 'Logged directly from cute dashboard widget',
    });
    setQuickSavedToast(true);
    setTimeout(() => setQuickSavedToast(false), 1500);
  };

  const phaseEncouragements: Record<string, { en: string; bn: string; mottoEn: string; mottoBn: string }> = {
    menstrual: {
      en: 'Rest, hydrate, and nourish yourself with warm soup.',
      bn: 'পর্যাপ্ত বিশ্রাম নিন এবং কুসুম গরম খাবার ও পানি গ্রহণ করুন।',
      mottoEn: 'Be Gentle With Yourself',
      mottoBn: 'নিজের প্রতি যত্নশীল হোন',
    },
    follicular: {
      en: 'Your energy and glow are naturally rising today!',
      bn: 'আপনার শক্তি ও সতেজতা ক্রমশ বৃদ্ধি পাচ্ছে!',
      mottoEn: 'Embrace Your Natural Energy',
      mottoBn: 'নবশক্তির সাথে এগিয়ে চলুন',
    },
    ovulation: {
      en: 'Peak vitality window. You are glowing & vibrant!',
      bn: 'সর্বোচ্চ জীবনীশক্তি ও উর্বরতার সুন্দর সময়!',
      mottoEn: 'Radiant & Thriving',
      mottoBn: 'উজ্জ্বল ও সতেজ মন',
    },
    luteal: {
      en: 'Sip comforting herbal tea and take relaxing pauses.',
      bn: 'ভেষজ চা পান করুন এবং হালকা বিশ্রাম উপভোগ করুন।',
      mottoEn: 'Slow Down & Breathe',
      mottoBn: 'একটু ধীর ও শান্ত হোন',
    },
  };

  const encouragement = phaseEncouragements[cycleMetrics.currentPhase] || phaseEncouragements.ovulation;

  // Format nice dates
  const nextPeriodFormatted = new Date(cycleMetrics.nextPeriodDate).toLocaleDateString(
    language === 'bn' ? 'bn-BD' : 'en-US',
    { month: 'short', day: 'numeric' }
  );

  const fertileWindowFormatted = `${new Date(cycleMetrics.fertileWindowStart).toLocaleDateString(
    language === 'bn' ? 'bn-BD' : 'en-US',
    { day: 'numeric', month: 'short' }
  )} – ${new Date(cycleMetrics.fertileWindowEnd).toLocaleDateString(
    language === 'bn' ? 'bn-BD' : 'en-US',
    { day: 'numeric', month: 'short' }
  )}`;

  const ovulationFormatted = new Date(cycleMetrics.ovulationDate).toLocaleDateString(
    language === 'bn' ? 'bn-BD' : 'en-US',
    { month: 'short', day: 'numeric' }
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 1. TOP HEADER & WEEK DATE STRIP */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 border border-white/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* User Welcome Lockup */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-pink-400 via-rose-300 to-purple-400 p-0.5 shadow-sm">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-xl font-extrabold text-rose-500 overflow-hidden">
                🌸
              </div>
            </div>
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-400 border-2 border-white rounded-full" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {language === 'bn' ? `হ্যালো, ${profile.name}` : `Hello, ${profile.name}`}
              </h1>
              <span className="text-base">✨</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              {language === 'bn' ? encouragement.mottoBn : encouragement.mottoEn}
            </p>
          </div>
        </div>

        {/* Cute Horizontal 7-Day Date Scroller (Inspired by reference) */}
        <div className="flex items-center justify-between sm:justify-end gap-2 overflow-x-auto no-scrollbar py-1">
          {weekDays.map((d, i) => (
            <div
              key={i}
              className={`flex flex-col items-center justify-center min-w-[48px] py-2 px-1.5 rounded-2xl transition-all ${
                d.isToday
                  ? 'bg-gradient-to-b from-pink-400 to-rose-500 text-white shadow-sm ring-4 ring-pink-100 scale-105'
                  : 'bg-white/70 hover:bg-white text-slate-600 border border-white/80'
              }`}
            >
              <span
                className={`text-[10px] font-semibold mb-0.5 ${
                  d.isToday ? 'text-pink-100' : 'text-slate-400'
                }`}
              >
                {d.isToday ? (language === 'bn' ? 'আজ' : 'Today') : d.dayName}
              </span>
              <span className="text-sm font-bold font-mono">
                {formatNumber(d.date)}
              </span>
              {d.isToday && (
                <span className="w-1 h-1 rounded-full bg-white mt-0.5 shadow-2xs" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. MAIN BENTO GRID: CUTE CIRCULAR DIAL HERO + 4 CANDY METRIC CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: THE CUTE CIRCULAR CYCLE DIAL (Inspired by reference dial) */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-white/80 shadow-xs flex flex-col items-center justify-center relative overflow-hidden">
          {/* Subtle floral background highlight */}
          <div className="absolute top-2 right-4 text-6xl opacity-10 select-none pointer-events-none">
            🌺
          </div>

          <div className="w-full flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-rose-500 bg-rose-50 px-3 py-1 rounded-full border border-rose-100 flex items-center gap-1.5 shadow-2xs">
              <Flower2 className="w-3.5 h-3.5 text-rose-500" />
              <span>{language === 'bn' ? 'বর্তমান সাইকেল' : 'Cycle Progression'}</span>
            </span>

            <button
              onClick={() => setActiveModule('tracker')}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer hover:underline"
            >
              <span>{language === 'bn' ? 'সম্পূর্ণ ক্যালেন্ডার' : 'Show Calendar'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* SVG Circular Period Dial Gauge */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center my-3">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
              {/* Outer Subtle Dial Ring */}
              <circle
                cx="100"
                cy="100"
                r="86"
                stroke="rgba(244, 114, 182, 0.12)"
                strokeWidth="10"
                fill="none"
              />

              {/* Fertile Window Arc Highlight (Lavender/Purple) */}
              <circle
                cx="100"
                cy="100"
                r="86"
                stroke="url(#fertileGrad)"
                strokeWidth="10"
                strokeDasharray="90 450"
                strokeDashoffset="-160"
                strokeLinecap="round"
                fill="none"
              />

              {/* Period Phase Arc Highlight (Vibrant Soft Pink) */}
              <circle
                cx="100"
                cy="100"
                r="86"
                stroke="url(#periodGrad)"
                strokeWidth="10"
                strokeDasharray="75 465"
                strokeDashoffset="0"
                strokeLinecap="round"
                fill="none"
              />

              {/* Tick Marks around the dial (Inspired by reference dial) */}
              {Array.from({ length: 48 }).map((_, idx) => {
                const angle = (idx * 360) / 48;
                const isMajor = idx % 4 === 0;
                return (
                  <line
                    key={idx}
                    x1="100"
                    y1={isMajor ? "20" : "24"}
                    x2="100"
                    y2="30"
                    stroke={isMajor ? "rgba(100, 116, 139, 0.45)" : "rgba(148, 163, 184, 0.22)"}
                    strokeWidth={isMajor ? "2" : "1"}
                    strokeLinecap="round"
                    transform={`rotate(${angle} 100 100)`}
                  />
                );
              })}

              {/* Gradients */}
              <defs>
                <linearGradient id="periodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FB7185" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
                <linearGradient id="fertileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818CF8" />
                  <stop offset="100%" stopColor="#C084FC" />
                </linearGradient>
              </defs>
            </svg>

            {/* Dial Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500 mb-0.5">
                {language === 'bn' ? 'সাইকেল পর্ব' : 'Cycle Phase'}
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight font-sans">
                {language === 'bn'
                  ? `দিন ${formatNumber(cycleMetrics.currentCycleDay)}`
                  : `Day ${cycleMetrics.currentCycleDay}`}
              </h2>

              <p className="text-xs text-slate-500 max-w-[160px] leading-snug my-2 italic">
                "{language === 'bn' ? encouragement.mottoBn : encouragement.mottoEn}"
              </p>

              {/* Interactive Period Log Pill (From reference) */}
              <button
                onClick={() => onOpenProfile()}
                className="mt-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all flex items-center gap-1 cursor-pointer active:scale-95"
              >
                <span>{language === 'bn' ? 'পিরিয়ড লগ করুন' : 'Period Log'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Dial Arc Legend (Period vs Fertile Window labels) */}
          <div className="flex items-center gap-6 text-xs font-medium text-slate-500 mt-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 shadow-2xs" />
              <span>{language === 'bn' ? 'মাসিক পর্ব' : 'Period'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 shadow-2xs" />
              <span>{language === 'bn' ? 'উর্বর সময়' : 'Fertile Window'}</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 4 CUTE CANDY METRIC CARDS (Exact recreation of reference aesthetic) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {/* 1. Next Period Card (Soft Sky Blue) */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-sky-100/90 via-sky-50/80 to-blue-50/90 border border-white shadow-xs flex flex-col justify-between hover:scale-102 transition-all duration-200">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-xl mb-3">
                🌸
              </div>
              <span className="text-xs font-bold text-sky-800/80 block">
                {language === 'bn' ? 'পরবর্তী মাসিক' : 'Next Period'}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight mt-1">
                {nextPeriodFormatted}
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-sky-700 mt-4 block">
              {language === 'bn'
                ? `আর ${formatNumber(cycleMetrics.daysUntilNextPeriod)} দিন বাকি`
                : `In ${cycleMetrics.daysUntilNextPeriod} days`}
            </span>
          </div>

          {/* 2. Fertile Window Card (Dreamy Soft Pink / Magenta) */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-pink-100/90 via-rose-50/80 to-pink-50/90 border border-white shadow-xs flex flex-col justify-between hover:scale-102 transition-all duration-200">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-xl mb-3">
                🌺
              </div>
              <span className="text-xs font-bold text-pink-800/80 block">
                {language === 'bn' ? 'উর্বর সময়কাল' : 'Fertile Window'}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-800 tracking-tight mt-1 leading-tight">
                {fertileWindowFormatted}
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-pink-700 mt-4 block">
              {cycleMetrics.currentPhase === 'ovulation' ? 'Active Window ✨' : 'Estimated Range'}
            </span>
          </div>

          {/* 3. Ovulation Card (Soft Peach / Coral) */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-orange-100/90 via-amber-50/80 to-peach-50/90 border border-white shadow-xs flex flex-col justify-between hover:scale-102 transition-all duration-200">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-xl mb-3">
                ☀️
              </div>
              <span className="text-xs font-bold text-amber-800/80 block">
                {language === 'bn' ? 'ওভুলেশন দিন' : 'Ovulation Day'}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight mt-1">
                {ovulationFormatted}
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-amber-700 mt-4 block">
              {language === 'bn' ? 'সর্বোচ্চ উর্বর দিন' : 'Peak Fertility Day'}
            </span>
          </div>

          {/* 4. Cycle Day Card (Soft Lilac / Lavender) */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-100/90 via-violet-50/80 to-indigo-50/90 border border-white shadow-xs flex flex-col justify-between hover:scale-102 transition-all duration-200">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-xl mb-3">
                💜
              </div>
              <span className="text-xs font-bold text-purple-800/80 block">
                {language === 'bn' ? 'সাইকেল দিন' : 'Cycle Day'}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight mt-1">
                {language === 'bn'
                  ? `দিন ${formatNumber(cycleMetrics.currentCycleDay)}`
                  : `Day ${cycleMetrics.currentCycleDay}`}
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-purple-700 mt-4 block">
              {formatNumber(profile.cycleLength)} Days Total Cycle
            </span>
          </div>
        </div>
      </div>

      {/* 3. "FOR YOU TODAY" CUTE ACTION BUBBLE PODS (From bottom of reference image) */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">💖</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">
              {language === 'bn' ? 'আজ আপনার জন্য' : 'For You Today'}
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-400">Personalized Care</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Bubble 1: Log Symptom */}
          <button
            onClick={() => setActiveModule('mood')}
            className="p-4 rounded-3xl bg-gradient-to-b from-sky-100/90 to-blue-50/80 hover:from-sky-200 hover:to-blue-100 border border-white/80 flex flex-col items-center justify-center text-center transition-all cursor-pointer group shadow-2xs hover:scale-103"
          >
            <div className="w-12 h-12 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition-transform">
              ➕
            </div>
            <span className="text-xs font-bold text-slate-800">
              {language === 'bn' ? 'লক্ষণ লিখুন' : 'Log Symptom'}
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5">Quick Daily Check</span>
          </button>

          {/* Bubble 2: Phase Guide */}
          <button
            onClick={() => setActiveModule('tracker')}
            className="p-4 rounded-3xl bg-gradient-to-b from-pink-100/90 to-rose-50/80 hover:from-pink-200 hover:to-rose-100 border border-white/80 flex flex-col items-center justify-center text-center transition-all cursor-pointer group shadow-2xs hover:scale-103"
          >
            <div className="w-12 h-12 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition-transform">
              🧘‍♀️
            </div>
            <span className="text-xs font-bold text-slate-800">
              {language === 'bn' ? 'সাইকেল পর্ব গাইড' : 'Cycle Phase'}
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5">Hormone & Energy</span>
          </button>

          {/* Bubble 3: Well-being & Pain Relief */}
          <button
            onClick={() => setActiveModule('pain')}
            className="p-4 rounded-3xl bg-gradient-to-b from-orange-100/90 to-amber-50/80 hover:from-orange-200 hover:to-amber-100 border border-white/80 flex flex-col items-center justify-center text-center transition-all cursor-pointer group shadow-2xs hover:scale-103"
          >
            <div className="w-12 h-12 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition-transform">
              ☕
            </div>
            <span className="text-xs font-bold text-slate-800">
              {language === 'bn' ? 'ব্যথা উপশম' : 'Pain Relief'}
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5">Warm Compress & Care</span>
          </button>

          {/* Bubble 4: Budget Diet Idea */}
          <button
            onClick={() => setActiveModule('diet')}
            className="p-4 rounded-3xl bg-gradient-to-b from-teal-100/90 to-emerald-50/80 hover:from-teal-200 hover:to-emerald-100 border border-white/80 flex flex-col items-center justify-center text-center transition-all cursor-pointer group shadow-2xs hover:scale-103"
          >
            <div className="w-12 h-12 rounded-2xl bg-white shadow-2xs flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition-transform">
              🥗
            </div>
            <span className="text-xs font-bold text-slate-800">
              {language === 'bn' ? 'সাশ্রয়ী খাবার' : 'Budget Meals'}
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5">Bangladeshi Nutrition</span>
          </button>
        </div>
      </div>

      {/* IN-FEED SPONSORED PLACEMENT (Non-intrusive, scrolls with page) */}
      <NativeAdCard placement="dashboard" />

      {/* 4. TODAY'S MOOD & SYMPTOMS QUICK LOGGING WIDGET */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">😊</span>
              <h3 className="text-base font-bold text-slate-800">
                {language === 'bn' ? 'আজকের মুড নির্বাচন করুন' : 'How are you feeling today?'}
              </h3>
            </div>
            {quickSavedToast && (
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 animate-in fade-in">
                Saved! · সংরক্ষিত
              </span>
            )}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {moodsList.map((m) => {
              const isSelected = selectedMood === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => handleSaveQuickMood(m.id)}
                  className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                    isSelected
                      ? 'bg-gradient-to-b from-pink-400 to-rose-500 text-white shadow-sm font-bold scale-105'
                      : 'bg-white/80 border-white hover:bg-white text-slate-700 shadow-2xs'
                  }`}
                >
                  <span className="text-xl mb-1">{m.emoji}</span>
                  <span className="text-[10px] truncate max-w-[50px]">
                    {language === 'bn' ? m.labelBn : m.labelEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Symptoms Multi-Select */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-500 mb-2 block">
              {language === 'bn' ? 'লক্ষণ ট্যাপ করুন:' : 'Tap symptoms you feel right now:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {quickSymptoms.map((sym) => {
                const isActive = selectedSymptoms.includes(sym.id);
                return (
                  <button
                    key={sym.id}
                    onClick={() => toggleQuickSymptom(sym.id)}
                    className={`px-3 py-1.5 rounded-2xl text-xs font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-rose-500 text-white border-rose-600 shadow-2xs font-bold'
                        : 'bg-white/90 border-slate-200/80 text-slate-700 hover:bg-white'
                    }`}
                  >
                    <span>{sym.emoji}</span>
                    <span>{language === 'bn' ? sym.labelBn : sym.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CULTURAL WELLNESS & CRAMP RELIEF CARD */}
        <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">🌿</span>
              <h3 className="text-base font-bold text-slate-800">
                {language === 'bn' ? 'বাংলাদেশি ঘরোয়া যত্ন ও টিপস' : 'Comfort & Local Self-Care'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'bn'
                ? 'তলপেটে কুসুম গরম পানির ব্যাগ সেঁক দেওয়া এবং আদা-লবঙ্গ চা জরায়ুর মাংসপেশিকে শিথিল করে প্রাকৃতিকভাবে ক্র্যাম্প কমাতে দারুণ সহায়ক।'
                : 'Applying a warm water compress to the lower abdomen paired with freshly brewed ginger tea naturally relaxes uterine muscle spasms.'}
            </p>

            <div className="p-3.5 rounded-2xl bg-teal-50/80 border border-teal-100 flex items-center justify-between text-xs text-teal-900">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-teal-600 shrink-0" />
                <span>
                  {language === 'bn'
                    ? `দৈনিক পানি পানের লক্ষ্য: ${profile.waterIntake}`
                    : `Daily Hydration Target: ${profile.waterIntake}`}
                </span>
              </div>
              <span className="font-bold text-teal-700">Stay Hydrated</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Holistic Care Tips</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveModule('pain')}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              {language === 'bn' ? 'আরও পড়ুন' : 'Read Full Guide'}
            </Button>
          </div>
        </div>
      </div>

      {/* 5. DISORDERS & EDUCATION QUICK SPOTLIGHTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Spotlight 1: Hormone & Disorders */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-50/90 via-white to-pink-50/70 border border-purple-100/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl">🌸</span>
              <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                PCOS & Endometriosis
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {language === 'bn' ? 'মাসিকের জটিলতা ও রোগ নির্দেশিকা' : 'Menstrual Disorders Guide'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'bn'
                ? 'পিসিওএস, এন্ডোমেট্রিওসিস ও হরমোনের অস্বাভাবিক তারতম্য সম্পর্কে জানুন এবং ৫ মিনিটের স্ব-মূল্যায়ন স্ক্রিনিং সম্পন্ন করুন।'
                : 'Understand PCOS, Endometriosis, and hormonal dysfunctions. Run our interactive 5-minute symptom screener.'}
            </p>
          </div>

          <div className="pt-3 border-t border-purple-100 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-purple-600">
              {language === 'bn' ? 'উপসর্গ চেকলিস্ট ও কুসংস্কার মুক্তি' : 'Screener & Myth Busting'}
            </span>
            <Button
              variant="soft"
              size="sm"
              onClick={() => setActiveModule('disorders')}
              className="text-xs text-purple-700 hover:bg-purple-600 hover:text-white transition-all cursor-pointer"
            >
              <span>{language === 'bn' ? 'গাইড দেখুন' : 'Explore Guide'}</span>
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>

        {/* Spotlight 2: Education Academy & Quizzes */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-50/90 via-white to-teal-50/70 border border-indigo-100/80 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl">📖</span>
              <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                {formatNumber(data.completedLessons?.length || 0)} / {formatNumber(5)} {language === 'bn' ? 'পাঠ সম্পন্ন' : 'Completed'}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {language === 'bn' ? 'মাসিক স্বাস্থ্য শিক্ষা ও কুইজ' : 'Menstrual Literacy Academy'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'bn'
                ? 'নিরাপদ প্যাড ব্যবহার, সুতি কাপড় রোদে শুকানো এবং মাসিক সচেতনতার সহজ পাঠ পড়ে ইন্টারেক্টিভ কুইজে অংশ নিন।'
                : 'Learn safe sanitary pad practices, sun-drying reusable cloth, and hormone science with fun interactive quizzes.'}
            </p>
          </div>

          <div className="pt-3 border-t border-indigo-100 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-indigo-600">
              {language === 'bn' ? 'কুইজ ও ব্যাজ অর্জন' : 'Quizzes & Badges'}
            </span>
            <Button
              variant="soft"
              size="sm"
              onClick={() => setActiveModule('education')}
              className="text-xs text-indigo-700 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
            >
              <span>{language === 'bn' ? 'পাঠ শুরু করুন' : 'Take Lessons'}</span>
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
