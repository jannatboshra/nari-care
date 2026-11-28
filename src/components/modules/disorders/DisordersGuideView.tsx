import React, { useState } from 'react';
import {
  Stethoscope,
  Sparkles,
  Search,
  CheckCircle2,
  AlertTriangle,
  Info,
  HelpCircle,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Activity,
  Heart,
  Calendar,
  Check,
  RotateCcw,
  ShieldAlert,
  BookOpen,
} from 'lucide-react';
import { Card } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { StorageData, MenstrualDisorder } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';
import { storageService } from '../../../services/storageService';
import { NativeAdCard } from '../../common/NativeAdCard';
import {
  MENSTRUAL_DISORDERS,
  SCREENING_QUESTIONS,
  DAILY_WELLNESS_HABITS,
  SymptomScreeningQuestion,
} from '../../../data/disordersData';

interface DisordersGuideViewProps {
  data: StorageData;
  onBackToDashboard: () => void;
}

export const DisordersGuideView: React.FC<DisordersGuideViewProps> = ({
  data,
  onBackToDashboard,
}) => {
  const { t, formatNumber, language } = useLanguage();

  // Active view tab: 'guides' | 'screener' | 'habits'
  const [activeTab, setActiveTab] = useState<'guides' | 'screener' | 'habits'>('guides');

  // Search & Active Disorder Selection
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDisorderId, setSelectedDisorderId] = useState<string>('pcos');

  // Accordion state for Myths vs Facts
  const [expandedMythId, setExpandedMythId] = useState<string | null>(null);

  // Screener state: Set of selected question IDs
  const [selectedScreeningAnswers, setSelectedScreeningAnswers] = useState<string[]>([]);

  // Habits state from storage
  const completedHabits = data.habitsCompletedToday || [];

  const handleToggleHabit = (habitId: string) => {
    storageService.toggleHabit(habitId);
  };

  const handleToggleScreeningAnswer = (qId: string) => {
    setSelectedScreeningAnswers((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const handleResetScreening = () => {
    setSelectedScreeningAnswers([]);
  };

  // Filtered disorders
  const filteredDisorders = MENSTRUAL_DISORDERS.filter((d) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      d.nameEn.toLowerCase().includes(q) ||
      d.nameBn.includes(q) ||
      d.overviewEn.toLowerCase().includes(q) ||
      d.overviewBn.includes(q)
    );
  });

  const activeDisorder =
    MENSTRUAL_DISORDERS.find((d) => d.id === selectedDisorderId) || MENSTRUAL_DISORDERS[0];

  // Screener risk calculations
  const calculateScreenerScores = () => {
    const scores = { pcos: 0, endometriosis: 0, dysmenorrhea: 0, pms: 0 };
    selectedScreeningAnswers.forEach((ansId) => {
      const q = SCREENING_QUESTIONS.find((item) => item.id === ansId);
      if (q) {
        scores[q.category] += q.riskWeight;
      }
    });
    return scores;
  };

  const screenerScores = calculateScreenerScores();
  const totalAnswered = selectedScreeningAnswers.length;

  // Habit completion progress
  const habitProgressPercent = Math.round(
    (completedHabits.length / DAILY_WELLNESS_HABITS.length) * 100
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-purple-100/90 via-rose-50/80 to-teal-50/70 border border-purple-200/60 shadow-xs relative overflow-hidden">
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToDashboard}
              className="p-1.5 rounded-xl bg-white/80 hover:bg-white text-slate-600 transition-colors cursor-pointer mr-1"
              title={language === 'bn' ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <Badge variant="purple">
              <Stethoscope className="w-3.5 h-3.5 mr-1 text-purple-600" />
              {language === 'bn' ? 'মাসিক স্বাস্থ্য ও রোগ নির্দেশিকা' : 'Menstrual Disorders Guide'}
            </Badge>
            <span className="text-xs font-semibold text-purple-700/90 bg-purple-50/80 px-2.5 py-0.5 rounded-full border border-purple-200/60">
              {language === 'bn' ? 'সচেতনতা ও কুসংস্কার মুক্তি' : 'Clinical Facts & Busting Myths'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            {language === 'bn'
              ? 'মাসিকের জটিলতা ও হরমোন ভারসাম্যের নির্দেশিকা'
              : 'Menstrual Disorders & Hormone Health'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            {language === 'bn'
              ? 'পিসিওএস, এন্ডোমেট্রিওসিস, তীব্র ব্যথা ও পিএমএস সম্পর্কে সঠিক বিজ্ঞানসম্মত তথ্য জানুন, উপসর্গ যাচাই করুন এবং লোকমুখের কুসংস্কার থেকে মুক্ত থাকুন।'
              : 'Empowering knowledge on PCOS, Endometriosis, Dysmenorrhea, and PMS. Interactive self-assessment and cultural myth debunking.'}
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/90 border border-purple-200 shadow-2xs shrink-0">
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'guides'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-purple-600'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'গাইডসমূহ' : 'Disorder Guides'}</span>
          </button>

          <button
            onClick={() => setActiveTab('screener')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'screener'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-purple-600'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'উপসর্গ যাচাই' : 'Symptom Screener'}</span>
          </button>

          <button
            onClick={() => setActiveTab('habits')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'habits'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-purple-600'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'দৈনিক অভ্যাস' : 'Daily Habits'}</span>
          </button>
        </div>
      </div>

      {/* Prominent Medical Advisory Banner */}
      <div className="p-3.5 rounded-2xl bg-purple-50/90 border border-purple-200/80 flex items-start gap-3 text-purple-900 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">
            {language === 'bn' ? 'জরুরি চিকিৎসা পরামর্শ:' : 'Clinical Advisory:'}
          </span>{' '}
          {language === 'bn'
            ? 'এই মডিউলের তথ্য ও উপসর্গ স্ক্রিনিং শুধুমাত্র সচেতনতা বৃদ্ধির জন্য তৈরি। কোনো অবস্থাতেই এটি চিকিৎসকের প্রেসক্রিপশন বা ক্লিনিকাল ডায়াগনসিসের বিকল্প নয়।'
            : 'Information and symptom checks are strictly for educational empowerment and do not constitute clinical diagnosis. Always consult a certified gynecologist for medical treatment.'}
        </div>
      </div>

      {/* TAB 1: DISORDER GUIDES */}
      {activeTab === 'guides' && (
        <div className="space-y-6">
          {/* Disorder Selection Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {MENSTRUAL_DISORDERS.map((disorder) => {
              const isSelected = selectedDisorderId === disorder.id;
              return (
                <button
                  key={disorder.id}
                  onClick={() => setSelectedDisorderId(disorder.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-200'
                      : 'bg-white text-slate-700 border-slate-200/80 hover:border-purple-200 hover:bg-purple-50/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{disorder.emoji}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {disorder.id.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-extrabold leading-tight">
                      {language === 'bn' ? disorder.nameBn : disorder.nameEn}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Disorder Detail Card */}
          <Card className="p-6 bg-white/95 border-purple-100 rounded-3xl shadow-xs space-y-6">
            {/* Disorder Header Lockup */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{activeDisorder.emoji}</span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                      {language === 'bn' ? activeDisorder.nameBn : activeDisorder.nameEn}
                    </h2>
                    <p className="text-xs sm:text-sm text-purple-700 font-medium">
                      {language === 'bn' ? activeDisorder.subtitleBn : activeDisorder.subtitleEn}
                    </p>
                  </div>
                </div>
              </div>

              <Badge variant="purple">
                {language === 'bn' ? 'চিকিৎসা নির্দেশিকা' : 'Evidence-Based'}
              </Badge>
            </div>

            {/* Overview */}
            <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100/70 space-y-1">
              <span className="text-xs font-bold text-purple-900 uppercase tracking-wider block">
                {language === 'bn' ? 'সংক্ষিপ্ত পরিচয় ও কারণ' : 'Medical Overview & Pathophysiology'}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {language === 'bn' ? activeDisorder.overviewBn : activeDisorder.overviewEn}
              </p>
            </div>

            {/* Symptoms & Possible Causes 2-Col Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Common Symptoms */}
              <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100 space-y-2.5">
                <span className="text-xs font-bold text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                  {language === 'bn' ? 'প্রধান লক্ষণ ও উপসর্গসমূহ' : 'Key Signs & Symptoms'}
                </span>
                <ul className="space-y-2 text-xs text-slate-700">
                  {(language === 'bn' ? activeDisorder.symptomsBn : activeDisorder.symptomsEn).map(
                    (symptom, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                        <span className="leading-relaxed font-medium">{symptom}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Causes & Mechanisms */}
              <div className="p-4 rounded-2xl bg-teal-50/40 border border-teal-100 space-y-2.5">
                <span className="text-xs font-bold text-teal-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-teal-600" />
                  {language === 'bn' ? 'সম্ভাব্য কারণ ও ঝুঁকি' : 'Possible Causes & Drivers'}
                </span>
                <ul className="space-y-2 text-xs text-slate-700">
                  {(language === 'bn' ? activeDisorder.possibleCausesBn : activeDisorder.possibleCausesEn).map(
                    (cause, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5" />
                        <span className="leading-relaxed font-medium">{cause}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            {/* Lifestyle & Self-Care Tips */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                {language === 'bn' ? 'কার্যকর জীবনযাত্রা ও খাদ্যভ্যাস' : 'Recommended Lifestyle & Diet Care'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(language === 'bn' ? activeDisorder.lifestyleTipsBn : activeDisorder.lifestyleTipsEn).map(
                  (tip, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{tip}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* When to See Doctor */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
              <span className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-amber-600" />
                {language === 'bn' ? 'কখন বিশেষজ্ঞ গাইনিকোলজিস্ট দেখাবেন?' : 'When to Consult a Gynecologist'}
              </span>
              <ul className="space-y-1.5 text-xs text-amber-950">
                {(language === 'bn' ? activeDisorder.whenToSeeDoctorBn : activeDisorder.whenToSeeDoctorEn).map(
                  (advice, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span className="font-medium">{advice}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* IN-FEED SPONSORED PLACEMENT (Non-intrusive, scrolls with page) */}
            <NativeAdCard placement="disorders" />

            {/* Cultural Myths vs Clinical Facts in Bangladesh */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block">
                    {language === 'bn' ? 'কুসংস্কার বনাম চিকিৎসা বিজ্ঞান' : 'Myth-Busting for Bangladesh'}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-800">
                    {language === 'bn'
                      ? 'লোকমুখে প্রচলিত ভুল ধারণা ও প্রকৃত বৈজ্ঞানিক সত্য'
                      : 'Common Cultural Myths vs. Evidence-Based Facts'}
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5">
                {activeDisorder.mythsVsFacts.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2"
                  >
                    <div className="flex items-start gap-2 text-xs font-bold text-red-600">
                      <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] shrink-0 font-extrabold uppercase">
                        {language === 'bn' ? 'ভুল ধারণা (Myth)' : 'Myth'}
                      </span>
                      <span className="leading-tight">
                        {language === 'bn' ? item.mythBn : item.mythEn}
                      </span>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-emerald-800 bg-emerald-50/70 p-3 rounded-xl border border-emerald-100">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-800 text-[10px] shrink-0 font-extrabold uppercase">
                        {language === 'bn' ? 'চিকিৎসা সত্য (Fact)' : 'Fact'}
                      </span>
                      <p className="leading-relaxed font-medium">
                        {language === 'bn' ? item.factBn : item.factEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 2: INTERACTIVE SYMPTOM SCREENING TOOL */}
      {activeTab === 'screener' && (
        <div className="space-y-6">
          <Card className="p-6 bg-white/95 border-purple-100 rounded-3xl shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-600" />
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-800">
                    {language === 'bn'
                      ? 'ইন্টারেক্টিভ উপসর্গ স্ব-মূল্যায়ন চেকলিস্ট'
                      : 'Interactive Symptom Self-Screening'}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {language === 'bn'
                    ? 'আপনার শরীরে যেসব লক্ষণ নিয়মিত দেখা দেয় সেগুলো টিক চিহ্ন দিন। সিস্টেম তাৎক্ষণিক শিক্ষামূলক মূল্যায়ন প্রদান করবে।'
                    : 'Check any symptoms you regularly experience. Get personalized educational insights into possible hormonal patterns.'}
                </p>
              </div>

              {totalAnswered > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetScreening}
                  className="text-xs text-slate-500 hover:text-slate-700 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 mr-1" />
                  {language === 'bn' ? 'চেকলিস্ট রিসেট' : 'Reset'}
                </Button>
              )}
            </div>

            {/* Questions Checklist */}
            <div className="space-y-2.5 pt-2">
              {SCREENING_QUESTIONS.map((q) => {
                const isChecked = selectedScreeningAnswers.includes(q.id);
                return (
                  <div
                    key={q.id}
                    onClick={() => handleToggleScreeningAnswer(q.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                      isChecked
                        ? 'bg-purple-50/80 border-purple-400 ring-1 ring-purple-300'
                        : 'bg-white border-slate-200/80 hover:border-purple-200 hover:bg-slate-50/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      className="mt-1 w-4 h-4 rounded text-purple-600 focus:ring-purple-400 cursor-pointer"
                    />
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-bold text-slate-800">
                        {language === 'bn' ? q.questionBn : q.questionEn}
                      </p>
                      <span className="text-[10px] font-semibold text-purple-700 uppercase tracking-wider block mt-0.5">
                        {language === 'bn'
                          ? `সংক্রান্ত: ${q.category.toUpperCase()}`
                          : `Category: ${q.category.toUpperCase()}`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* IN-FEED SPONSORED PLACEMENT (Non-intrusive, scrolls with page) */}
            <NativeAdCard placement="disorders" />

            {/* Real-time Educational Assessment Card */}
            <div className="pt-4 mt-2 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
                {language === 'bn' ? 'আপনার স্ক্রিনিং মূল্যায়ন ও সম্ভাব্য সংকেত' : 'Your Educational Screening Insights'}
              </span>

              {totalAnswered === 0 ? (
                <div className="p-4 rounded-2xl bg-slate-50 text-center text-xs text-slate-500">
                  {language === 'bn'
                    ? 'মূল্যায়ন দেখতে ওপরের লক্ষণগুলো থেকে আপনার ক্ষেত্রে প্রযোজ্য বিষয়গুলো টিক দিন।'
                    : 'Select one or more symptoms above to view educational pattern analysis.'}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {/* PCOS Indicator */}
                  <div
                    className={`p-4 rounded-2xl border ${
                      screenerScores.pcos >= 3
                        ? 'bg-rose-50 border-rose-300 text-rose-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold block">PCOS Signs</span>
                    <span className="text-lg font-black mt-1 block">
                      {screenerScores.pcos >= 3
                        ? language === 'bn'
                          ? 'উল্লেখযোগ্য লক্ষণ'
                          : 'Noteworthy Indicators'
                        : language === 'bn'
                        ? 'স্বল্প লক্ষণ'
                        : 'Low/Mild'}
                    </span>
                    <span className="text-[11px] opacity-80 block mt-1">
                      {screenerScores.pcos >= 3
                        ? language === 'bn'
                          ? 'ডাক্তারের সাথে হরমোন টেস্ট নিয়ে কথা বলতে পারেন।'
                          : 'Consider consulting a physician for hormonal evaluation.'
                        : language === 'bn'
                        ? 'খাদ্যাভ্যাস ঠিক রাখুন।'
                        : 'Maintain balanced low-GI diet.'}
                    </span>
                  </div>

                  {/* Endometriosis Indicator */}
                  <div
                    className={`p-4 rounded-2xl border ${
                      screenerScores.endometriosis >= 3
                        ? 'bg-purple-50 border-purple-300 text-purple-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold block">Endometriosis</span>
                    <span className="text-lg font-black mt-1 block">
                      {screenerScores.endometriosis >= 3
                        ? language === 'bn'
                          ? 'তীব্র ব্যথার লক্ষণ'
                          : 'Significant Signs'
                        : language === 'bn'
                        ? 'স্বাভাবিক'
                        : 'Mild'}
                    </span>
                    <span className="text-[11px] opacity-80 block mt-1">
                      {screenerScores.endometriosis >= 3
                        ? language === 'bn'
                          ? 'পেলভিক আল্ট্রাসাউন্ডের পরামর্শ নিন।'
                          : 'Recommend discussing pelvic ultrasound with doctor.'
                        : language === 'bn'
                        ? 'গরম সেঁক কার্যকর।'
                        : 'Responds well to heat therapy.'}
                    </span>
                  </div>

                  {/* Dysmenorrhea Indicator */}
                  <div
                    className={`p-4 rounded-2xl border ${
                      screenerScores.dysmenorrhea >= 2
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold block">Dysmenorrhea</span>
                    <span className="text-lg font-black mt-1 block">
                      {screenerScores.dysmenorrhea >= 2
                        ? language === 'bn'
                          ? 'উচ্চ ক্র্যাম্প ঝুঁকি'
                          : 'High Cramping'
                        : language === 'bn'
                        ? 'সহনীয়'
                        : 'Manageable'}
                    </span>
                    <span className="text-[11px] opacity-80 block mt-1">
                      {language === 'bn'
                        ? 'আদা চা ও ম্যাগনেসিয়াম সাহায্য করবে।'
                        : 'Warm ginger tea and magnesium recommended.'}
                    </span>
                  </div>

                  {/* PMS Indicator */}
                  <div
                    className={`p-4 rounded-2xl border ${
                      screenerScores.pms >= 2
                        ? 'bg-teal-50 border-teal-300 text-teal-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold block">PMS/PMDD</span>
                    <span className="text-lg font-black mt-1 block">
                      {screenerScores.pms >= 2
                        ? language === 'bn'
                          ? 'মেজাজের ওঠানামা'
                          : 'Mood Sensitivities'
                        : language === 'bn'
                        ? 'শান্ত'
                        : 'Low'}
                    </span>
                    <span className="text-[11px] opacity-80 block mt-1">
                      {language === 'bn'
                        ? 'চিনি পরিহার ও গভীর শ্বাস নিন।'
                        : 'Limit refined sugar and practice 4-7-8 breathing.'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 3: DAILY HORMONAL WELLNESS HABIT TRACKER */}
      {activeTab === 'habits' && (
        <div className="space-y-6">
          <Card className="p-6 bg-white/95 border-purple-100 rounded-3xl shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-800">
                    {language === 'bn'
                      ? 'দৈনিক হরমোন ও মাসিক সুস্থতার অভ্যাস'
                      : 'Daily Hormone Wellness Habits'}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {language === 'bn'
                    ? 'প্রতিদিনের এই ৫টি সহজ অভ্যাস আপনার হরমোনের স্বাভাবিক ভারসাম্য বজায় রাখতে চমৎকার সাহায্য করে।'
                    : 'Five scientifically proven micro-habits to naturally optimize ovulation, reduce inflammation, and ease PMS.'}
                </p>
              </div>

              {/* Habit Completion Ratio */}
              <div className="text-right shrink-0">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  {language === 'bn' ? 'আজকের অগ্রগতি' : 'Today’s Progress'}
                </span>
                <span className="text-xl font-black text-emerald-700">
                  {formatNumber(completedHabits.length)} / {formatNumber(DAILY_WELLNESS_HABITS.length)}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${habitProgressPercent}%` }}
              />
            </div>

            {/* Habits List */}
            <div className="space-y-3 pt-1">
              {DAILY_WELLNESS_HABITS.map((habit) => {
                const isCompleted = completedHabits.includes(habit.id);
                return (
                  <div
                    key={habit.id}
                    onClick={() => handleToggleHabit(habit.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isCompleted
                        ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-200'
                        : 'bg-white border-slate-200/80 hover:border-emerald-200 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-2xl p-2 rounded-xl bg-slate-50 border border-slate-100">
                        {habit.emoji}
                      </span>
                      <div>
                        <h4
                          className={`text-xs sm:text-sm font-extrabold ${
                            isCompleted ? 'line-through text-slate-400' : 'text-slate-800'
                          }`}
                        >
                          {language === 'bn' ? habit.titleBn : habit.titleEn}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {language === 'bn' ? habit.benefitBn : habit.benefitEn}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-500 text-white shadow-xs'
                          : 'border-2 border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  </div>
                );
              })}
            </div>

            {habitProgressPercent === 100 && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-100/90 to-teal-50/90 border border-emerald-200 text-center text-xs font-bold text-emerald-900 animate-in fade-in duration-300">
                🎉{' '}
                {language === 'bn'
                  ? 'চমৎকার! আপনি আজকের সবকটি স্বাস্থ্যসম্মত অভ্যাস সম্পন্ন করেছেন। আপনার শরীর আপনাকে ধন্যবাদ জানাচ্ছে!'
                  : 'Fabulous work! You have completed all 5 daily hormone wellness habits today. Keep glowing!'}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};
