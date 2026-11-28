import React, { useState } from 'react';
import {
  HeartHandshake,
  Search,
  Bookmark,
  BookmarkCheck,
  AlertTriangle,
  Stethoscope,
  Clock,
  Sparkles,
  ChevronRight,
  Flame,
  Coffee,
  Activity,
  Moon,
  Info,
  CheckCircle2,
  Printer,
  Copy,
  FileText,
  Share2,
  HelpCircle,
  ShieldAlert,
  ArrowLeft,
  X,
} from 'lucide-react';
import { Card } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Modal } from '../../common/Modal';
import { Input } from '../../common/Input';
import { StorageData } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';
import { storageService } from '../../../services/storageService';
import { NativeAdCard } from '../../common/NativeAdCard';
import {
  PAIN_REMEDIES,
  RED_FLAG_SYMPTOMS,
  DOCTOR_QUESTIONS,
  PainRemedy,
  RedFlagSymptom,
} from '../../../data/painData';

interface PainManagementViewProps {
  data: StorageData;
  onBackToDashboard: () => void;
}

export const PainManagementView: React.FC<PainManagementViewProps> = ({
  data,
  onBackToDashboard,
}) => {
  const { t, formatNumber, language } = useLanguage();

  // Active view tab: 'remedies' | 'doctor_guide' | 'summary'
  const [activeTab, setActiveTab] = useState<'remedies' | 'doctor_guide'>('remedies');

  // Interactive Pain Scale State (1 to 5)
  const [selectedPainLevel, setSelectedPainLevel] = useState<1 | 2 | 3 | 4 | 5>(
    (data.profile.painLevel as 1 | 2 | 3 | 4 | 5) || 2
  );

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'heat' | 'exercise' | 'tea' | 'diet' | 'relaxation' | 'bookmarked'
  >('all');

  // Modal states
  const [activeRemedyModal, setActiveRemedyModal] = useState<PainRemedy | null>(null);
  const [isExportSummaryModalOpen, setIsExportSummaryModalOpen] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  // Custom doctor prep notes
  const [doctorNotes, setDoctorNotes] = useState('');
  const [selectedDoctorQuestions, setSelectedDoctorQuestions] = useState<string[]>([
    DOCTOR_QUESTIONS[0].questionEn,
    DOCTOR_QUESTIONS[1].questionEn,
  ]);

  const bookmarkedIds = data.bookmarkedArticles || [];

  const handleToggleBookmark = (remedyId: string) => {
    storageService.toggleBookmark(remedyId);
  };

  const handleUpdatePainLevel = (level: 1 | 2 | 3 | 4 | 5) => {
    setSelectedPainLevel(level);
    storageService.updateProfile({ painLevel: level });
  };

  const painLevelsMeta = [
    {
      level: 1 as const,
      labelEn: 'Mild Twinge',
      labelBn: 'মৃদু টান',
      emoji: '🌸',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400',
      activeColor: 'bg-emerald-500 text-white shadow-md shadow-emerald-200 border-emerald-500',
      adviceEn: 'Light cramps: Stay hydrated with warm herbal tea and do gentle breathing.',
      adviceBn: 'হালকা টান: প্রচুর পানি পান করুন, আদা চা খান এবং শান্তভাবে শ্বাস নিন।',
    },
    {
      level: 2 as const,
      labelEn: 'Moderate Cramp',
      labelBn: 'মাঝারি ক্র্যাম্প',
      emoji: '🍵',
      color: 'bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-400',
      activeColor: 'bg-teal-500 text-white shadow-md shadow-teal-200 border-teal-500',
      adviceEn: 'Noticeable cramps: Apply a warm water bag to your lower belly and sip ajwain water.',
      adviceBn: 'সহনীয় ব্যথা: তলপেটে গরম পানির সেঁক দিন এবং জোয়ান-জিরার উষ্ণ পানি পান করুন।',
    },
    {
      level: 3 as const,
      labelEn: 'Uncomfortable Ache',
      labelBn: 'অস্বস্তিকর ব্যথা',
      emoji: '🔥',
      color: 'bg-amber-50 text-amber-800 border-amber-200 hover:border-amber-400',
      activeColor: 'bg-amber-500 text-white shadow-md shadow-amber-200 border-amber-500',
      adviceEn: 'Distracting ache: Heat therapy + Child’s pose rest + 4-7-8 breathing exercise.',
      adviceBn: 'কাজে বাধা সৃষ্টিকারী ব্যথা: গরম সেঁক, বালাসনে বিশ্রাম এবং ৪-৭-৮ শ্বাসক্রিয়া করুন।',
    },
    {
      level: 4 as const,
      labelEn: 'Severe Pain',
      labelBn: 'তীব্র ব্যথা',
      emoji: '⚡',
      color: 'bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-400',
      activeColor: 'bg-rose-500 text-white shadow-md shadow-rose-200 border-rose-500',
      adviceEn: 'Severe pain: Rest in fetal posture with knee pillow. If pain persists over 2 cycles, schedule a gynecologist consultation.',
      adviceBn: 'তীব্র ব্যথা: হাঁটুর মাঝে বালিশ নিয়ে একপাশে শুয়ে বিশ্রাম নিন। নিয়মিত এমন হলে চিকিৎসকের পরামর্শ নিন।',
    },
    {
      level: 5 as const,
      labelEn: 'Debilitating',
      labelBn: 'অসহ্য ও অবশকারী',
      emoji: '🚨',
      color: 'bg-red-50 text-red-700 border-red-200 hover:border-red-400',
      activeColor: 'bg-red-600 text-white shadow-md shadow-red-300 border-red-600',
      adviceEn: 'Extreme pain unresponsive to relief: Review the Red Flag checklist below and seek medical care.',
      adviceBn: 'অসহ্য যন্ত্রণা: কোনো কিছুতেই কাজ না হলে নিচে থাকা জরুরি লক্ষণগুলো দেখুন এবং দ্রুত ডাক্তারের শরণাপন্ন হোন।',
    },
  ];

  // Filtering remedies
  const filteredRemedies = PAIN_REMEDIES.filter((remedy) => {
    // Search filter
    const matchesSearch =
      searchQuery.trim() === '' ||
      remedy.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      remedy.titleBn.includes(searchQuery) ||
      remedy.summaryEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      remedy.summaryBn.includes(searchQuery);

    if (!matchesSearch) return false;

    // Category filter
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'bookmarked') return bookmarkedIds.includes(remedy.id);
    return remedy.category === selectedCategory;
  });

  const categories = [
    { id: 'all', labelEn: 'All Remedies', labelBn: 'সকল উপায়', icon: Sparkles },
    { id: 'heat', labelEn: 'Heat Therapy', labelBn: 'গরম সেঁক', icon: Flame },
    { id: 'tea', labelEn: 'Herbal Teas', labelBn: 'ভেষজ চা', icon: Coffee },
    { id: 'exercise', labelEn: 'Stretches', labelBn: 'স্ট্রেচিং', icon: Activity },
    { id: 'diet', labelEn: 'Nutrition', labelBn: 'পুষ্টি ও খাবার', icon: Sparkles },
    { id: 'relaxation', labelEn: 'Rest & Breathing', labelBn: 'বিশ্রাম ও শ্বাস', icon: Moon },
    { id: 'bookmarked', labelEn: 'Saved Favorites', labelBn: 'সংরক্ষিত তালিকা', icon: Bookmark },
  ];

  const currentPainMeta = painLevelsMeta.find((p) => p.level === selectedPainLevel) || painLevelsMeta[1];

  const handleCopySummary = () => {
    const summaryText = `--- NariCare Clinical Symptom Summary ---
Patient Name: ${data.profile.name || 'Anonymous'}
Average Cycle Length: ${data.profile.cycleLength} days
Period Duration: ${data.profile.periodDuration} days
Current Self-Reported Pain Level: ${selectedPainLevel}/5 (${currentPainMeta.labelEn})
Reported Symptoms: ${data.profile.typicalSymptoms.join(', ') || 'Cramps, Lower back ache'}
Complications Noted: ${data.profile.complications.join(', ')}
Personal Notes for Doctor: ${doctorNotes || 'None entered'}
Questions Prepared for Gynecologist:
${selectedDoctorQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')}
Generated via NariCare Menstrual Health Platform (Bangladesh)`;

    navigator.clipboard.writeText(summaryText);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-rose-100/90 via-purple-50/80 to-amber-50/70 border border-rose-200/60 shadow-xs relative overflow-hidden">
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToDashboard}
              className="p-1.5 rounded-xl bg-white/80 hover:bg-white text-slate-600 transition-colors cursor-pointer mr-1"
              title={language === 'bn' ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <Badge variant="rose">
              <HeartHandshake className="w-3.5 h-3.5 mr-1 text-rose-500" />
              {language === 'bn' ? 'ব্যথা নিরাময় হাব' : 'Pain Relief & Care'}
            </Badge>
            <span className="text-xs font-semibold text-rose-600/80 bg-rose-50/80 px-2.5 py-0.5 rounded-full border border-rose-200/50">
              {language === 'bn' ? 'প্রাকৃতিক ও নিরাপদ' : 'Natural & Safe'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            {language === 'bn'
              ? 'মাসিকের ব্যথা নিয়ন্ত্রণ ও স্বস্তি নির্দেশিকা'
              : 'Menstrual Cramp Care & Pain Relief'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            {language === 'bn'
              ? 'ঘরোয়া প্রাকৃতিক সেঁক, ভেষজ চা ও সহজ যোগব্যায়ামের মাধ্যমে দ্রুত ক্র্যাম্প থেকে মুক্তি পান। পাশাপাশি জানুন কখন চিকিৎসকের শরণাপন্ন হওয়া প্রয়োজন।'
              : 'Science-backed home therapies, gentle stretches, herbal teas, and a clinical guide on when to consult a gynecologist.'}
          </p>
        </div>

        {/* Action Tabs in Header */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('remedies')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'remedies'
                ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
                : 'bg-white/80 text-slate-700 hover:bg-white border border-rose-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            {language === 'bn' ? 'প্রাকৃতিক প্রতিকার' : 'Home Remedies'}
          </button>

          <button
            onClick={() => setActiveTab('doctor_guide')}
            className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'doctor_guide'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-white/80 text-slate-700 hover:bg-white border border-purple-100'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            {language === 'bn' ? 'ডাক্তারের পরামর্শ নির্দেশিকা' : 'When to See Doctor'}
          </button>
        </div>
      </div>

      {/* Prominent Medical Disclaimer Banner */}
      <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200/80 flex items-start gap-3 text-amber-900 text-xs leading-relaxed">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">
            {language === 'bn' ? 'মেডিকেল সতর্কতা:' : 'Medical Advisory:'}
          </span>{' '}
          {language === 'bn'
            ? 'এই নির্দেশিকাটি শুধুমাত্র সচেতনতা ও ঘরোয়া আরামের উদ্দেশ্যে তৈরি। অসহ্য বা দীর্ঘস্থায়ী ব্যথার ক্ষেত্রে সর্বদা বিশেষজ্ঞ চিকিৎসকের (গাইনিকোলজিস্ট) শরণাপন্ন হোন।'
            : 'NariCare provides educational self-care remedies and is not a substitute for clinical medical diagnosis. Please consult a qualified gynecologist for severe or debilitating pelvic pain.'}
        </div>
      </div>

      {/* Interactive Pain Level Gauge Widget */}
      <Card className="p-5 sm:p-6 bg-white/90 border-rose-100 shadow-xs rounded-3xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {language === 'bn' ? 'আপনার বর্তমান ব্যথার মাত্রা' : 'Interactive Pain Intensity Meter'}
              </span>
              <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                {formatNumber(selectedPainLevel)} / {formatNumber(5)}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-slate-800">
              {language === 'bn'
                ? 'এখন কেমন ব্যথা অনুভব করছেন?'
                : 'How intense is your pain right now?'}
            </h2>
          </div>

          <div className="text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
            {language === 'bn' ? 'স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়' : 'Auto-saved to your health profile'}
          </div>
        </div>

        {/* 5-Step Pain Level Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-4">
          {painLevelsMeta.map((item) => {
            const isSelected = selectedPainLevel === item.level;
            return (
              <button
                key={item.level}
                onClick={() => handleUpdatePainLevel(item.level)}
                className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  isSelected ? item.activeColor : item.color
                }`}
              >
                <span className="text-2xl">{item.emoji}</span>
                <span className="text-xs font-bold leading-tight">
                  {language === 'bn' ? item.labelBn : item.labelEn}
                </span>
                <span className={`text-[10px] font-medium opacity-80 ${isSelected ? 'text-white' : 'text-slate-500'}`}>
                  {language === 'bn' ? `লেভেল ${formatNumber(item.level)}` : `Level ${item.level}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Advice based on selected pain level */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50/60 to-purple-50/60 border border-rose-100/80 flex items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{currentPainMeta.emoji}</span>
            <div>
              <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block">
                {language === 'bn' ? 'তাৎক্ষণিক সুপারিশ' : 'Instant Tailored Recommendation'}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {language === 'bn' ? currentPainMeta.adviceBn : currentPainMeta.adviceEn}
              </p>
            </div>
          </div>

          {selectedPainLevel >= 4 && (
            <button
              onClick={() => setActiveTab('doctor_guide')}
              className="shrink-0 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {language === 'bn' ? 'জরুরি লক্ষণ দেখুন' : 'Check Warning Signs'}
            </button>
          )}
        </div>
      </Card>

      {/* Main Content: TAB 1 - REMEDIES */}
      {activeTab === 'remedies' && (
        <div className="space-y-6">
          {/* Search & Category Filter Bar */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={
                    language === 'bn'
                      ? 'প্রতিকার খুঁজুন (যেমন: আদা চা, গরম সেঁক, যোগব্যায়াম...)'
                      : 'Search remedies (e.g., hot water, ginger tea, child pose)...'
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400/30 focus:border-rose-400 shadow-xs transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Bookmark quick tab */}
              <button
                onClick={() =>
                  setSelectedCategory(selectedCategory === 'bookmarked' ? 'all' : 'bookmarked')
                }
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                  selectedCategory === 'bookmarked'
                    ? 'bg-rose-500 text-white border-rose-500 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-rose-200'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{language === 'bn' ? 'সংরক্ষিত' : 'Saved'}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-rose-100 text-rose-700 font-extrabold">
                  {formatNumber(bookmarkedIds.length)}
                </span>
              </button>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 border ${
                      isSelected
                        ? 'bg-slate-800 text-white border-slate-800 shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? cat.labelBn : cat.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Remedies Grid */}
          {filteredRemedies.length === 0 ? (
            <Card className="p-8 text-center bg-white/70 border-dashed border-rose-200 rounded-3xl">
              <div className="w-12 h-12 mx-auto rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mb-3">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">
                {language === 'bn' ? 'কোনো প্রতিকার পাওয়া যায়নি' : 'No remedies found'}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
                {language === 'bn'
                  ? 'আপনার সার্চ ফিল্টারের সাথে মিলে এমন কোনো উপায় পাওয়া যায়নি। অন্য কোনো শব্দ দিয়ে চেষ্টা করুন।'
                  : 'Try searching with another keyword or reset the category filter.'}
              </p>
              <Button
                variant="soft"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                {language === 'bn' ? 'সবগুলো দেখুন' : 'Show All Remedies'}
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
              {filteredRemedies.map((remedy, idx) => {
                const isBookmarked = bookmarkedIds.includes(remedy.id);
                return (
                  <React.Fragment key={remedy.id}>
                  <Card
                    className="p-5 bg-white/95 border-rose-100 hover:border-rose-300 hover:shadow-md transition-all rounded-3xl flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      {/* Top bar: Emoji, category, bookmark */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-3xl p-2 rounded-2xl bg-rose-50/80 border border-rose-100/60 shadow-2xs">
                            {remedy.emoji}
                          </span>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">
                              {remedy.category}
                            </span>
                            <h3 className="text-base font-extrabold text-slate-800 group-hover:text-rose-600 transition-colors">
                              {language === 'bn' ? remedy.titleBn : remedy.titleEn}
                            </h3>
                          </div>
                        </div>

                        <button
                          onClick={() => handleToggleBookmark(remedy.id)}
                          className={`p-2 rounded-xl transition-colors cursor-pointer shrink-0 ${
                            isBookmarked
                              ? 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                              : 'bg-slate-100/70 text-slate-400 hover:text-rose-500 hover:bg-rose-50'
                          }`}
                          title={isBookmarked ? 'Remove bookmark' : 'Bookmark remedy'}
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-4 h-4 fill-rose-600" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      {/* Summary */}
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {language === 'bn' ? remedy.summaryBn : remedy.summaryEn}
                      </p>

                      {/* Meta pills: Time, Difficulty */}
                      <div className="flex items-center gap-2 pt-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-xl">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {formatNumber(remedy.timeMinutes)}{' '}
                          {language === 'bn' ? 'মিনিট' : 'mins'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-xl border border-teal-100">
                          <CheckCircle2 className="w-3 h-3 text-teal-500" />
                          {remedy.difficulty === 'easy'
                            ? language === 'bn'
                              ? 'খুব সহজ'
                              : 'Easy'
                            : language === 'bn'
                            ? 'মাঝারি'
                            : 'Moderate'}
                        </span>
                        <span className="text-[11px] text-slate-400 ml-auto">
                          {remedy.stepsEn.length} {language === 'bn' ? 'টি ধাপ' : 'steps'}
                        </span>
                      </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-500">
                        {language === 'bn' ? 'ধাপগুলো পড়ুন' : 'Step-by-step instructions'}
                      </span>
                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() => setActiveRemedyModal(remedy)}
                        className="text-xs group-hover:bg-rose-500 group-hover:text-white transition-all cursor-pointer"
                      >
                        <span>{language === 'bn' ? 'পদ্ধতি দেখুন' : 'View Guide'}</span>
                        <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </div>
                  </Card>
                  {idx === 1 && filteredRemedies.length > 2 && (
                    <NativeAdCard placement="pain" className="col-span-full" />
                  )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Main Content: TAB 2 - DOCTOR'S CONSULTATION GUIDE & RED FLAGS */}
      {activeTab === 'doctor_guide' && (
        <div className="space-y-6">
          {/* Emergency Warning Signs Card */}
          <Card className="p-6 bg-gradient-to-br from-red-50/90 via-rose-50/70 to-white border-red-200/80 rounded-3xl shadow-xs">
            <div className="flex items-start gap-3.5 mb-4">
              <div className="p-3 rounded-2xl bg-red-500 text-white shadow-md shadow-red-200 shrink-0">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <Badge variant="rose">
                  {language === 'bn' ? 'জরুরি লাল সংকেত' : 'Red Flag Clinical Symptoms'}
                </Badge>
                <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                  {language === 'bn'
                    ? 'কখন আর দেরি না করে চিকিৎসকের কাছে যাবেন?'
                    : 'When Should You See a Gynecologist Immediately?'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                  {language === 'bn'
                    ? 'নিচের যেকোনো একটি লক্ষণ দেখা দিলে সাধারণ ব্যথা মনে করে অবহেলা করবেন না। এটি জরায়ু বা ওভারির জটিলতার স্পষ্ট লক্ষণ হতে পারে।'
                    : 'Severe pain is not just "part of being a woman." If you experience any of these signs, seek clinical care without delay.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
              {RED_FLAG_SYMPTOMS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/90 border border-red-100 hover:border-red-300 transition-all shadow-2xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-red-700 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      {item.urgency === 'immediate'
                        ? language === 'bn'
                          ? 'জরুরি চিকিৎসা প্রয়োজন'
                          : 'Immediate Attention'
                        : language === 'bn'
                        ? 'অ্যাপয়েন্টমেন্ট নিন'
                        : 'Schedule Appointment'}
                    </span>
                    <span className="text-[11px] font-bold text-red-400 bg-red-50 px-2 py-0.5 rounded-full">
                      #{formatNumber(idx + 1)}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug">
                    {language === 'bn' ? item.symptomBn : item.symptomEn}
                  </p>

                  <p className="text-xs text-slate-500 leading-relaxed bg-slate-50/70 p-2 rounded-xl">
                    <strong className="text-slate-700">
                      {language === 'bn' ? 'কারণ হতে পারে: ' : 'Possible cause: '}
                    </strong>
                    {language === 'bn' ? item.explanationBn : item.explanationEn}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* IN-FEED SPONSORED PLACEMENT (Non-intrusive, scrolls with page) */}
          <NativeAdCard placement="pain" />

          {/* Doctor Visit Preparation & Questions Checklist */}
          <Card className="p-6 bg-white/95 border-purple-100 rounded-3xl shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-purple-600" />
                  <h3 className="text-lg font-extrabold text-slate-800">
                    {language === 'bn'
                      ? 'ডাক্তারের সাথে সাক্ষাতের প্রস্তুতি ও প্রশ্নাবলী'
                      : 'Preparing for Your Doctor Visit'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {language === 'bn'
                    ? 'ডাক্তারের কাছে যাওয়ার আগে প্রশ্নগুলো গুছিয়ে নিন এবং আপনার উপসর্গগুলোর একটি ক্লিনিকাল সারাংশ প্রিন্ট করুন।'
                    : 'Select questions you want to ask your gynecologist and generate a clean clinical summary.'}
                </p>
              </div>

              <Button
                variant="primary"
                onClick={() => setIsExportSummaryModalOpen(true)}
                className="shrink-0 bg-purple-600 hover:bg-purple-700 shadow-md shadow-purple-200 cursor-pointer"
              >
                <FileText className="w-4 h-4 mr-1.5" />
                {language === 'bn' ? 'উপসর্গের সারাংশ প্রিন্ট / কপি' : 'Export Symptom Summary'}
              </Button>
            </div>

            {/* Questions to Ask Doctor */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {language === 'bn' ? 'চিকিৎসককে জিজ্ঞেস করার মতো গুরুত্বপূর্ণ প্রশ্নসমূহ' : 'Key Questions to Ask Your Gynecologist'}
              </span>

              <div className="space-y-2.5">
                {DOCTOR_QUESTIONS.map((q, idx) => {
                  const isChecked = selectedDoctorQuestions.includes(q.questionEn);
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        if (isChecked) {
                          setSelectedDoctorQuestions(selectedDoctorQuestions.filter((item) => item !== q.questionEn));
                        } else {
                          setSelectedDoctorQuestions([...selectedDoctorQuestions, q.questionEn]);
                        }
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                        isChecked
                          ? 'bg-purple-50/70 border-purple-300 text-purple-950'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-purple-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}} // handled by div
                        className="mt-1 w-4 h-4 rounded text-purple-600 focus:ring-purple-400 cursor-pointer"
                      />
                      <div className="flex-1 space-y-1">
                        <p className="text-xs sm:text-sm font-bold">
                          {language === 'bn' ? q.questionBn : q.questionEn}
                        </p>
                        <p className="text-xs text-slate-500">
                          <span className="font-semibold text-slate-600">
                            {language === 'bn' ? 'কেন জিজ্ঞেস করবেন: ' : 'Why ask: '}
                          </span>
                          {language === 'bn' ? q.rationaleBn : q.rationaleEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Notes for Doctor */}
            <div className="pt-3">
              <label className="text-xs font-bold text-slate-600 block mb-1.5">
                {language === 'bn' ? 'আপনার ব্যক্তিগত নোট বা ওষুধের তালিকা:' : 'Your Personal Notes or Current Medications:'}
              </label>
              <textarea
                rows={2}
                placeholder={
                  language === 'bn'
                    ? 'যেমন: গত ৩ মাস ধরে নাপা বা ডাইক্লোফেনাক খাচ্ছি কিন্তু কাজ হচ্ছে না...'
                    : 'e.g., Taking paracetamol or mefenamic acid for 3 months with little relief...'
                }
                value={doctorNotes}
                onChange={(e) => setDoctorNotes(e.target.value)}
                className="w-full p-3 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-400/30 focus:border-purple-400 resize-none bg-slate-50/50"
              />
            </div>
          </Card>
        </div>
      )}

      {/* DETAIL MODAL: Single Remedy Step-by-Step Guide */}
      <Modal
        isOpen={!!activeRemedyModal}
        onClose={() => setActiveRemedyModal(null)}
        title={
          activeRemedyModal
            ? language === 'bn'
              ? `${activeRemedyModal.emoji} ${activeRemedyModal.titleBn}`
              : `${activeRemedyModal.emoji} ${activeRemedyModal.titleEn}`
            : ''
        }
        description={
          activeRemedyModal
            ? language === 'bn'
              ? activeRemedyModal.summaryBn
              : activeRemedyModal.summaryEn
            : ''
        }
        maxWidth="lg"
      >
        {activeRemedyModal && (
          <div className="space-y-5">
            {/* Quick stats pills */}
            <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-rose-500" />
                {formatNumber(activeRemedyModal.timeMinutes)} {language === 'bn' ? 'মিনিট সময় লাগবে' : 'minutes'}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-bold text-teal-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                {activeRemedyModal.difficulty === 'easy'
                  ? language === 'bn'
                    ? 'খুব সহজ প্রস্তুতি'
                    : 'Easy Preparation'
                  : language === 'bn'
                  ? 'মাঝারি'
                  : 'Moderate'}
              </span>
              <span className="text-slate-300">•</span>
              <button
                onClick={() => handleToggleBookmark(activeRemedyModal.id)}
                className="ml-auto text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
              >
                {bookmarkedIds.includes(activeRemedyModal.id) ? (
                  <>
                    <BookmarkCheck className="w-4 h-4 fill-rose-600" />
                    <span>{language === 'bn' ? 'সংরক্ষিত আছে' : 'Bookmarked'}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    <span>{language === 'bn' ? 'সংরক্ষণ করুন' : 'Bookmark this'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Step by step instructions */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-rose-500" />
                {language === 'bn' ? 'ধাপে ধাপে সঠিক পদ্ধতি:' : 'Step-by-Step Instructions:'}
              </h4>

              <div className="space-y-2.5">
                {(language === 'bn' ? activeRemedyModal.stepsBn : activeRemedyModal.stepsEn).map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-rose-50/50 border border-rose-100/70 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                      {formatNumber(idx + 1)}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Proven Clinical Benefits */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                {language === 'bn' ? 'উপকারিতা ও কার্যকারিতা:' : 'Proven Health Benefits:'}
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {(language === 'bn' ? activeRemedyModal.benefitsBn : activeRemedyModal.benefitsEn).map(
                  (benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-teal-500 font-bold">•</span>
                      <span>{benefit}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Precautions */}
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-1 text-xs text-amber-900">
              <span className="font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                {language === 'bn' ? 'সতর্কতা:' : 'Safety Precaution:'}
              </span>
              <ul className="space-y-1 pl-4 list-disc text-[11px] text-amber-800">
                {(language === 'bn' ? activeRemedyModal.precautionsBn : activeRemedyModal.precautionsEn).map(
                  (prec, idx) => (
                    <li key={idx}>{prec}</li>
                  )
                )}
              </ul>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primary" onClick={() => setActiveRemedyModal(null)}>
                {language === 'bn' ? 'বুঝেছি' : 'Got it'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* MODAL: Clinical Symptom Summary Export / Print */}
      <Modal
        isOpen={isExportSummaryModalOpen}
        onClose={() => setIsExportSummaryModalOpen(false)}
        title={language === 'bn' ? 'ক্লিনিকাল সারাংশ ও ডাক্তারের প্রশ্নের কপি' : 'Clinical Symptom Summary for Doctor'}
        description={
          language === 'bn'
            ? 'এই সারাংশটি কপি করে বা প্রিন্ট করে গাইনিকোলজিস্টের কাছে নিয়ে যান।'
            : 'Copy or print this summarized report to present clearly during your gynecological appointment.'
        }
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 space-y-2.5 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
            <div className="text-center font-bold text-sm text-slate-900 border-b pb-2">
              🏥 NARICARE CLINICAL REPORT SUMMARY
            </div>
            <div>
              <strong>Patient Name:</strong> {data.profile.name || 'Anonymous User'}
            </div>
            <div>
              <strong>Cycle Characteristics:</strong> Average {data.profile.cycleLength} days (Period: {data.profile.periodDuration} days, Regularity: {data.profile.isRegular ? 'Regular' : 'Irregular'})
            </div>
            <div>
              <strong>Self-Reported Pain Level:</strong> {selectedPainLevel}/5 ({currentPainMeta.labelEn})
            </div>
            <div>
              <strong>Recorded Symptoms:</strong> {data.profile.typicalSymptoms.join(', ') || 'Cramps, Lower back ache'}
            </div>
            <div>
              <strong>Medical Complications:</strong> {data.profile.complications.join(', ')}
            </div>
            {doctorNotes && (
              <div>
                <strong>Personal Notes & Meds:</strong> {doctorNotes}
              </div>
            )}
            <div>
              <strong>Questions to Discuss:</strong>
              {selectedDoctorQuestions.map((q, i) => `\n ${i + 1}. ${q}`)}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <span className="text-xs text-slate-500">
              {copiedToast ? (
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  {language === 'bn' ? 'সারাংশ কপি হয়েছে!' : 'Copied to clipboard!'}
                </span>
              ) : (
                language === 'bn' ? 'প্রিন্ট বা কপি করে সাথে রাখুন' : 'Ready to share with your physician'
              )}
            </span>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleCopySummary}>
                <Copy className="w-3.5 h-3.5 mr-1" />
                {language === 'bn' ? 'কপি করুন' : 'Copy Text'}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  window.print();
                }}
              >
                <Printer className="w-3.5 h-3.5 mr-1" />
                {language === 'bn' ? 'প্রিন্ট করুন' : 'Print Report'}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
