import React, { useState } from 'react';
import {
  Smile,
  Heart,
  TrendingUp,
  Calendar,
  Plus,
  Trash2,
  Edit2,
  Sparkles,
  Coffee,
  Sun,
  Moon,
  Info,
  CheckCircle2,
  BarChart3,
  Filter,
  Activity,
  Flame,
} from 'lucide-react';
import { Card } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Modal } from '../../common/Modal';
import { Input, Select } from '../../common/Input';
import { StorageData, MoodLogEntry, MoodType, SymptomType, Intensity } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';
import { storageService } from '../../../services/storageService';
import { NativeAdCard } from '../../common/NativeAdCard';

interface MoodTrackerViewProps {
  data: StorageData;
  onBackToDashboard: () => void;
}

export const MoodTrackerView: React.FC<MoodTrackerViewProps> = ({
  data,
  onBackToDashboard,
}) => {
  const { t, formatNumber, language } = useLanguage();

  const todayIso = new Date().toISOString().split('T')[0];

  // Log Form State
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [selectedMood, setSelectedMood] = useState<MoodType>('calm');
  const [selectedSymptoms, setSelectedSymptoms] = useState<{ type: SymptomType; intensity: Intensity }[]>([
    { type: 'cramps', intensity: 'mild' },
  ]);
  const [notes, setNotes] = useState<string>('');
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [entryToDelete, setEntryToDelete] = useState<string | null>(null);
  const [saveSuccessToast, setSaveSuccessToast] = useState(false);

  // Filter state for history
  const [historyFilter, setHistoryFilter] = useState<'all' | MoodType>('all');

  const moodsList: { id: MoodType; labelEn: string; labelBn: string; emoji: string; color: string }[] = [
    { id: 'happy', labelEn: 'Happy', labelBn: 'আনন্দিত', emoji: '😊', color: 'from-amber-200 to-yellow-100 text-amber-900 border-amber-300' },
    { id: 'calm', labelEn: 'Calm', labelBn: 'শান্ত', emoji: '😌', color: 'from-teal-200 to-emerald-100 text-teal-900 border-teal-300' },
    { id: 'tired', labelEn: 'Tired', labelBn: 'ক্লান্ত', emoji: '😴', color: 'from-sky-200 to-blue-100 text-sky-900 border-sky-300' },
    { id: 'irritated', labelEn: 'Irritated', labelBn: 'বিরক্ত', emoji: '😤', color: 'from-rose-200 to-pink-100 text-rose-900 border-rose-300' },
    { id: 'anxious', labelEn: 'Anxious', labelBn: 'উদ্বিগ্ন', emoji: '😰', color: 'from-purple-200 to-indigo-100 text-purple-900 border-purple-300' },
    { id: 'sad', labelEn: 'Sad', labelBn: 'বিষণ্ণ', emoji: '😢', color: 'from-blue-200 to-cyan-100 text-blue-900 border-blue-300' },
    { id: 'stressed', labelEn: 'Stressed', labelBn: 'চাপগ্রস্ত', emoji: '😫', color: 'from-orange-200 to-amber-100 text-orange-900 border-orange-300' },
  ];

  const symptomsCatalog: { id: SymptomType; labelEn: string; labelBn: string; emoji: string }[] = [
    { id: 'cramps', labelEn: 'Abdominal Cramps', labelBn: 'তলপেটে ক্র্যাম্প বা ব্যথা', emoji: '⚡' },
    { id: 'headache', labelEn: 'Headache & Migraine', labelBn: 'মাথাব্যথা', emoji: '🤕' },
    { id: 'bloating', labelEn: 'Bloating & Gas', labelBn: 'পেট ফাঁপা', emoji: '🎈' },
    { id: 'breast_tenderness', labelEn: 'Breast Tenderness', labelBn: 'স্তনে অস্বস্তি বা ব্যথা', emoji: '🌸' },
    { id: 'fatigue', labelEn: 'Fatigue & Lethargy', labelBn: 'ক্লান্তি বা দুর্বলতা', emoji: '😴' },
    { id: 'back_pain', labelEn: 'Lower Back Ache', labelBn: 'কোমরে ব্যথা', emoji: '🦴' },
    { id: 'acne', labelEn: 'Acne Breakouts', labelBn: 'ব্রণ বা ত্বকে দাগ', emoji: '✨' },
    { id: 'cravings', labelEn: 'Food Cravings', labelBn: 'খাবারের তীব্র ইচ্ছা', emoji: '🍫' },
    { id: 'insomnia', labelEn: 'Trouble Sleeping', labelBn: 'অনিদ্রা', emoji: '🌙' },
  ];

  // Helper to toggle symptom in form
  const toggleSymptomInForm = (sym: SymptomType) => {
    const exists = selectedSymptoms.find((s) => s.type === sym);
    if (exists) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s.type !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, { type: sym, intensity: 'mild' }]);
    }
  };

  const updateSymptomIntensity = (sym: SymptomType, intensity: Intensity) => {
    setSelectedSymptoms(
      selectedSymptoms.map((s) => (s.type === sym ? { ...s, intensity } : s))
    );
  };

  const handleOpenNewLog = (dateToUse: string = todayIso) => {
    // Check if an existing log is on this date
    const existing = data.moodLogs.find((m) => m.date === dateToUse);
    if (existing) {
      handleOpenEditLog(existing);
      return;
    }

    setSelectedDate(dateToUse);
    setSelectedMood('calm');
    setSelectedSymptoms([{ type: 'cramps', intensity: 'mild' }]);
    setNotes('');
    setEditingEntryId(null);
    setIsLogModalOpen(true);
  };

  const handleOpenEditLog = (entry: MoodLogEntry) => {
    setSelectedDate(entry.date);
    setSelectedMood(entry.mood);
    setSelectedSymptoms(entry.symptoms || []);
    setNotes(entry.notes || '');
    setEditingEntryId(entry.id);
    setIsLogModalOpen(true);
  };

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingEntryId) {
      storageService.updateMoodLog(editingEntryId, {
        date: selectedDate,
        mood: selectedMood,
        symptoms: selectedSymptoms,
        notes: notes.trim(),
      });
    } else {
      storageService.addMoodLog({
        date: selectedDate,
        mood: selectedMood,
        symptoms: selectedSymptoms,
        notes: notes.trim(),
      });
    }

    setIsLogModalOpen(false);
    setSaveSuccessToast(true);
    setTimeout(() => setSaveSuccessToast(false), 2000);
  };

  const handleDeleteEntry = (id: string) => {
    storageService.deleteMoodLog(id);
    setEntryToDelete(null);
  };

  // Analytics: Symptom Frequency Count
  const symptomCounts: Record<SymptomType, number> = {
    cramps: 0,
    headache: 0,
    bloating: 0,
    breast_tenderness: 0,
    fatigue: 0,
    acne: 0,
    back_pain: 0,
    cravings: 0,
    insomnia: 0,
  };

  const moodCounts: Record<MoodType, number> = {
    happy: 0,
    calm: 0,
    tired: 0,
    irritated: 0,
    anxious: 0,
    sad: 0,
    stressed: 0,
  };

  data.moodLogs.forEach((log) => {
    moodCounts[log.mood] = (moodCounts[log.mood] || 0) + 1;
    log.symptoms?.forEach((sym) => {
      symptomCounts[sym.type] = (symptomCounts[sym.type] || 0) + 1;
    });
  });

  const sortedSymptoms = Object.entries(symptomCounts)
    .map(([key, count]) => ({
      type: key as SymptomType,
      count,
      info: symptomsCatalog.find((s) => s.id === key) || symptomsCatalog[0],
    }))
    .sort((a, b) => b.count - a.count);

  const dominantMoodEntry = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];
  const dominantMoodObj = moodsList.find((m) => m.id === dominantMoodEntry?.[0]) || moodsList[1];

  // Filtered History Entries
  const filteredLogs = data.moodLogs.filter((log) => {
    if (historyFilter === 'all') return true;
    return log.mood === historyFilter;
  });

  // Dynamic Holistic Suggestions based on most common logged symptoms
  const topSymptom = sortedSymptoms[0]?.count > 0 ? sortedSymptoms[0].type : 'cramps';

  const wellnessAdvice: Record<SymptomType, { titleEn: string; titleBn: string; tipEn: string; tipBn: string; foodEn: string; foodBn: string }> = {
    cramps: {
      titleEn: 'Natural Cramp Relief',
      titleBn: 'ক্র্যাম্প উপশমে ঘরোয়া যত্ন',
      tipEn: 'Apply a hot water bag to the lower abdomen for 15 minutes. Gentle pelvic tilt stretches promote blood circulation.',
      tipBn: 'তলপেটে ১৫ মিনিট কুসুম গরম পানির ব্যাগ সেঁক দিন। হালকা পেলভিক স্ট্রেচিং জরায়ুর রক্ত সঞ্চালন বাড়ায়।',
      foodEn: 'Sip warm ginger tea with cloves, eat iron-rich kachu shak, and drink plentiful warm water.',
      foodBn: 'আদা ও লবঙ্গ চা পান করুন, কচু শাক ও পাতলা মসুর ডাল খান।',
    },
    headache: {
      titleEn: 'Hormonal Headache Calming',
      titleBn: 'মাথাব্যথা প্রশমনের উপায়',
      tipEn: 'Rest in a dimmed room, apply a cool damp cloth across your forehead, and massage your temples with lavender or coconut oil.',
      tipBn: 'অন্ধকার বা শান্ত ঘরে বিশ্রাম নিন, কপালে ভেজা কাপড় দিন এবং কপালে হালকা তেল মালিশ করুন।',
      foodEn: 'Stay hydrated with green coconut water (daab), eat magnesium-rich bananas, and avoid caffeine.',
      foodBn: 'ডাবের পানি ও পাকা কলা খান। কফি বা চা সাময়িকভাবে কম পান করুন।',
    },
    bloating: {
      titleEn: 'Digestive Ease & Bloating',
      titleBn: 'পেট ফাঁপা কমানোর পরামর্শ',
      tipEn: 'Take short 10-minute slow walks after meals. Avoid carbonated soda and chew food slowly.',
      tipBn: 'খাওয়ার পর ১০ মিনিট ধীরে হাঁটুন। কোমল পানীয় পরিহার করুন ও খাবার ভালো করে চিবিয়ে খান।',
      foodEn: 'Fresh cucumber slices, cumin (jeera) water, and local papaya slices aid gentle digestion.',
      foodBn: 'শসা, মৌরি বা জিরা ভেজানো পানি এবং পাকা পেঁপে হজমে সহায়তা করে।',
    },
    fatigue: {
      titleEn: 'Energy Rejuvenation',
      titleBn: 'শারীরিক ক্লান্তি দূরীকরণ',
      tipEn: 'Listen to your body and prioritize 8 hours of sleep. Avoid demanding workouts during heavy flow.',
      tipBn: 'পর্যাপ্ত ৮ ঘণ্টা ঘুমান। মাসিকের প্রথম দিনগুলোতে ভারী ব্যায়ামের বদলে বিশ্রাম নিন।',
      foodEn: 'Local boiled eggs, red spinach (laal shak), and sprouted chickpeas restore natural vitality.',
      foodBn: 'সিদ্ধ ডিম, লাল শাক ও ভেজানো ছোলা শরীরে শক্তি ফেরাতে সাহায্য করে।',
    },
    back_pain: {
      titleEn: 'Lower Back Comfort',
      titleBn: 'কোমর ও পিঠের ব্যথায় আরাম',
      tipEn: 'Child’s pose (Balasana) yoga stretch relieves lower spine pressure. Sleep with a small pillow beneath your knees.',
      tipBn: 'হাঁটু গেড়ে বসে সামনের দিকে ঝুঁকে বালাসন ব্যায়াম করুন। ঘুমানোর সময় হাঁটুর নিচে বালিশ রাখুন।',
      foodEn: 'Turmeric milk (haldi doodh) has natural anti-inflammatory benefits.',
      foodBn: 'এক গ্লাস কুসুম গরম দুধে সামান্য হলুদ মিশিয়ে পান করতে পারেন।',
    },
    breast_tenderness: {
      titleEn: 'Breast Tenderness Care',
      titleBn: 'স্তনের অস্বস্তি উপশম',
      tipEn: 'Wear a supportive, wireless cotton bra. Avoid high salt intake in the premenstrual phase.',
      tipBn: 'নরম সুতির আরামদায়ক ব্রা পরিধান করুন। অতিরিক্ত লবণযুক্ত খাবার এড়িয়ে চলুন।',
      foodEn: 'Flaxseeds (tishi) and fresh leafy greens balance fluctuating hormone sensitivities.',
      foodBn: 'তিসির বীজ ও তাজা শাকসবজি হরমোনের তারতম্যে আরাম জোগায়।',
    },
    acne: {
      titleEn: 'Skin Clarifying Habits',
      titleBn: 'ত্বকের সুরক্ষায় যত্ন',
      tipEn: 'Wash your face twice daily with a gentle neem cleanser. Do not pick or squeeze blemishes.',
      tipBn: 'দিনে দুবার নিম বা মৃদু ফেসওয়াশ দিয়ে মুখ ধুয়ে নিন। ব্রণ স্পর্শ বা খোঁটাখুঁটি করবেন না।',
      foodEn: 'Drink 2.5L of water, eat vitamin-C rich guavas (peyara), and reduce refined sugar.',
      foodBn: 'পর্যাপ্ত পানি পান করুন, পেয়ারা ও লেবু খান এবং অতিরিক্ত মিষ্টি খাবার কম গ্রহণ করুন।',
    },
    cravings: {
      titleEn: 'Balanced Cravings Management',
      titleBn: 'খাবারের তীব্র আকাঙ্ক্ষা নিয়ন্ত্রণ',
      tipEn: 'Cravings are normal during the luteal phase due to shifting progesterone. Choose satisfying whole foods.',
      tipBn: 'লুটিয়াল পর্বে মিষ্টি খাওয়ার ইচ্ছা হওয়া স্বাভাবিক। পুষ্টিকর খাবার দিয়ে ক্ষুধা মেটান।',
      foodEn: 'Dark chocolate, roasted nuts, seasonal sweet mango or dates curb cravings cleanly.',
      foodBn: 'ডার্ক চকলেট, বাদাম ও খেজুর মিষ্টি খাওয়ার ইচ্ছা স্বাস্থ্যকরভাবে পূরণ করে।',
    },
    insomnia: {
      titleEn: 'Restful Sleep Hygiene',
      titleBn: 'শান্তিময় ঘুমের অভ্যাস',
      tipEn: 'Put away phone screens 45 minutes before bedtime. Take a lukewarm shower before sleeping.',
      tipBn: 'ঘুমানোর ৪৫ মিনিট আগে মোবাইল স্ক্রিন বন্ধ রাখুন। কুসুম গরম পানিতে হাত-মুখ ধুয়ে নিন।',
      foodEn: 'Warm milk with a pinch of nutmeg or warm chamomile/tulsi tea prepares the nervous system.',
      foodBn: 'কুসুম গরম দুধ বা তুলসী চা স্নায়ু শান্ত করতে সহায়তা করে।',
    },
  };

  const activeAdvice = wellnessAdvice[topSymptom] || wellnessAdvice.cramps;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 1. TOP HEADER & SUMMARY */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 border border-white/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 flex items-center gap-1.5 shadow-2xs">
              <Smile className="w-3.5 h-3.5 text-amber-500" />
              <span>Module 2 · Mood & Symptoms</span>
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-xs text-slate-500 font-medium">
              {formatNumber(data.moodLogs.length)} Total Entries Logged
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {language === 'bn' ? 'মুড ও লক্ষণ ট্র্যাকার' : 'Mood & Symptom Daily Tracker'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {language === 'bn'
              ? 'দৈনিক মানসিক অবস্থা, ক্র্যাম্প ও শারীরিক লক্ষণের তীব্রতা পর্যবেক্ষণ ও স্বাস্থ্য পরামর্শ।'
              : 'Log your emotional state and physical symptoms with severity ratings to spot cycle patterns.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="primary"
            size="md"
            onClick={() => handleOpenNewLog(todayIso)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            {language === 'bn' ? 'আজকের মুড লগ করুন' : 'Log Today’s Check-in'}
          </Button>
        </div>
      </div>

      {/* 2. STATS OVERVIEW: DOMINANT MOOD & SYMPTOM SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Dominant Mood */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-100/90 to-yellow-50/80 border border-white shadow-xs">
          <span className="text-xs font-bold text-amber-900 block mb-1">
            {language === 'bn' ? 'সর্বাধিক অনুভব' : 'Most Frequent Mood'}
          </span>
          <div className="flex items-center gap-2 my-1">
            <span className="text-3xl">{dominantMoodObj.emoji}</span>
            <span className="text-xl font-black text-amber-900">
              {language === 'bn' ? dominantMoodObj.labelBn : dominantMoodObj.labelEn}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-amber-700">
            Based on your recent logs
          </span>
        </div>

        {/* Card 2: Top Symptom */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-rose-100/90 to-pink-50/80 border border-white shadow-xs">
          <span className="text-xs font-bold text-rose-900 block mb-1">
            {language === 'bn' ? 'শীর্ষ লক্ষণ' : 'Top Physical Symptom'}
          </span>
          <div className="flex items-center gap-2 my-1">
            <span className="text-3xl">{sortedSymptoms[0]?.info.emoji || '⚡'}</span>
            <span className="text-xl font-black text-rose-900 truncate">
              {language === 'bn' ? sortedSymptoms[0]?.info.labelBn : sortedSymptoms[0]?.info.labelEn}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-rose-700">
            Recorded {formatNumber(sortedSymptoms[0]?.count || 0)} times
          </span>
        </div>

        {/* Card 3: Log Streak */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-teal-100/90 to-emerald-50/80 border border-white shadow-xs">
          <span className="text-xs font-bold text-teal-900 block mb-1">
            {language === 'bn' ? 'মোট লগ এন্ট্রি' : 'Total Days Tracked'}
          </span>
          <h3 className="text-2xl font-black text-teal-900 font-sans my-1">
            {formatNumber(data.moodLogs.length)} Days
          </h3>
          <span className="text-[11px] font-semibold text-teal-700">
            Self-awareness consistency
          </span>
        </div>

        {/* Card 4: Quick Action Card */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-100/90 to-indigo-50/80 border border-white shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-purple-900 block mb-1">
              {language === 'bn' ? 'অতীত তারিখ লগ' : 'Log Previous Date'}
            </span>
            <p className="text-[11px] text-purple-700">
              Forgot to log yesterday? Add backfilled logs anytime.
            </p>
          </div>
          <button
            onClick={() => handleOpenNewLog(new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0])}
            className="text-xs font-bold text-purple-800 hover:text-purple-950 flex items-center gap-1 cursor-pointer pt-2"
          >
            <span>Pick a Date & Log</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* 3. CHARTS & ANALYTICS: SYMPTOM FREQUENCY & MOOD DISTRIBUTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Symptom Frequency Bar Breakdown (7 Cols) */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-rose-100/60">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-rose-500" />
              <h2 className="text-base sm:text-lg font-bold text-slate-800">
                {language === 'bn' ? 'লক্ষণ পুনরাবৃত্তির হার' : 'Symptom Frequency Analysis'}
              </h2>
            </div>
            <span className="text-xs text-slate-400">Total cycle history</span>
          </div>

          <div className="space-y-3 pt-1">
            {sortedSymptoms.slice(0, 6).map((item) => {
              const maxCount = Math.max(1, sortedSymptoms[0]?.count || 1);
              const percentage = Math.round((item.count / maxCount) * 100);

              return (
                <div key={item.type} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span className="flex items-center gap-2">
                      <span>{item.info.emoji}</span>
                      <span>{language === 'bn' ? item.info.labelBn : item.info.labelEn}</span>
                    </span>
                    <span className="font-mono text-slate-500">
                      {formatNumber(item.count)} {language === 'bn' ? 'বার' : 'times'}
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-rose-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(8, percentage)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Holistic Wellness Advice Box (5 Cols) */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-white/80 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 text-rose-600 mb-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider">
                {language === 'bn' ? 'লক্ষণভিত্তিক সুস্থতা টিপস' : 'Targeted Holistic Suggestion'}
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-800 mb-1.5">
              {language === 'bn' ? activeAdvice.titleBn : activeAdvice.titleEn}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
              {language === 'bn' ? activeAdvice.tipBn : activeAdvice.tipEn}
            </p>

            <div className="p-3.5 rounded-2xl bg-teal-50/80 border border-teal-100 text-xs text-teal-900 space-y-1">
              <span className="font-bold flex items-center gap-1.5 text-teal-800">
                <Coffee className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'উপকারী পুষ্টি ও পানীয়:' : 'Recommended Foods & Drinks:'}</span>
              </span>
              <p className="text-[11px] text-teal-900 leading-normal">
                {language === 'bn' ? activeAdvice.foodBn : activeAdvice.foodEn}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 italic">
            * Educational wellness suggestion based on your logged symptoms. Not medical treatment.
          </div>
        </div>
      </div>

      {/* IN-FEED SPONSORED PLACEMENT (Non-intrusive, scrolls with page) */}
      <NativeAdCard placement="mood" />

      {/* 4. LOG HISTORY & RECORD MANAGEMENT TABLE */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rose-100/60">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-800">
              {language === 'bn' ? 'দৈনিক মুড লগ ইতিহাস' : 'Mood & Symptom History'}
            </h2>
            <p className="text-xs text-slate-500">
              {language === 'bn'
                ? 'আপনার সংরক্ষিত সব অতীত এন্ট্রি দেখুন, সম্পাদনা করুন বা মুছুন।'
                : 'Review, filter, and manage your past daily logs.'}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setHistoryFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                historyFilter === 'all'
                  ? 'bg-rose-500 text-white shadow-2xs'
                  : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/80'
              }`}
            >
              All ({formatNumber(data.moodLogs.length)})
            </button>
            {moodsList.slice(0, 4).map((m) => (
              <button
                key={m.id}
                onClick={() => setHistoryFilter(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                  historyFilter === m.id
                    ? 'bg-rose-500 text-white shadow-2xs'
                    : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200/80'
                }`}
              >
                <span>{m.emoji}</span>
                <span>{language === 'bn' ? m.labelBn : m.labelEn}</span>
              </button>
            ))}
          </div>
        </div>

        {/* History List */}
        {filteredLogs.length === 0 ? (
          <div className="text-center py-8 space-y-2">
            <span className="text-3xl">🌸</span>
            <p className="text-sm font-semibold text-slate-700">No logs found for this filter</p>
            <p className="text-xs text-slate-400">Click "Log Today’s Check-in" to record your mood.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredLogs.map((entry) => {
              const moodItem = moodsList.find((m) => m.id === entry.mood) || moodsList[1];

              return (
                <div
                  key={entry.id}
                  className="p-4 rounded-2xl bg-white/90 border border-slate-100 hover:border-pink-200 transition-all shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-xs font-mono font-bold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200">
                        {entry.date}
                      </span>
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1 bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-100">
                        <span>{moodItem.emoji}</span>
                        <span>{language === 'bn' ? moodItem.labelBn : moodItem.labelEn}</span>
                      </span>
                      {entry.date === todayIso && <Badge variant="teal">Today</Badge>}
                    </div>

                    {/* Symptoms Chips */}
                    <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                      {entry.symptoms && entry.symptoms.length > 0 ? (
                        entry.symptoms.map((s) => (
                          <span
                            key={s.type}
                            className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg border border-slate-200/60 flex items-center gap-1"
                          >
                            <span className="capitalize">{s.type.replace('_', ' ')}</span>
                            <span className="text-[10px] text-rose-600 font-bold">({s.intensity})</span>
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400 italic">No symptoms recorded</span>
                      )}
                    </div>

                    {/* Notes */}
                    {entry.notes && (
                      <p className="text-xs text-slate-600 italic pt-0.5">
                        "{entry.notes}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenEditLog(entry)}
                      leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                    >
                      {language === 'bn' ? 'সম্পাদনা' : 'Edit'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEntryToDelete(entry.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* LOG / EDIT MOOD MODAL */}
      <Modal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        title={
          editingEntryId
            ? language === 'bn' ? 'মুড ও লক্ষণ সম্পাদনা' : 'Edit Mood & Symptoms'
            : language === 'bn' ? 'দৈনিক মুড ও লক্ষণ লগ' : 'Log Daily Mood & Symptoms'
        }
        description="Select how you feel and rate symptom intensity for personalized health tracking."
        maxWidth="lg"
      >
        <form onSubmit={handleSaveLog} className="space-y-4">
          <Input
            type="date"
            label={language === 'bn' ? 'তারিখ নির্বাচন করুন' : 'Log Date'}
            value={selectedDate}
            max={todayIso}
            onChange={(e) => setSelectedDate(e.target.value)}
            required
          />

          {/* Mood Radio Grid */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {language === 'bn' ? 'আপনার বর্তমান মানসিক অবস্থা (মুড):' : 'Select Today’s Mood:'}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {moodsList.map((m) => {
                const isSelected = selectedMood === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMood(m.id)}
                    className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                      isSelected
                        ? 'bg-gradient-to-b from-pink-400 to-rose-500 text-white font-bold shadow-xs scale-105'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-2xl mb-1">{m.emoji}</span>
                    <span className="text-[10px] truncate max-w-[50px]">
                      {language === 'bn' ? m.labelBn : m.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Symptoms Checklist with Intensity Rating */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              {language === 'bn'
                ? 'শারীরিক লক্ষণ ও তীব্রতা নির্বাচন করুন:'
                : 'Select Physical Symptoms & Intensity:'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1">
              {symptomsCatalog.map((sym) => {
                const existing = selectedSymptoms.find((s) => s.type === sym.id);
                const isSelected = !!existing;

                return (
                  <div
                    key={sym.id}
                    className={`p-3 rounded-2xl border transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-rose-50/70 border-rose-300 shadow-2xs'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div
                      onClick={() => toggleSymptomInForm(sym.id)}
                      className="flex items-center gap-2 cursor-pointer select-none"
                    >
                      <span className="text-lg">{sym.emoji}</span>
                      <span className="text-xs font-semibold text-slate-800">
                        {language === 'bn' ? sym.labelBn : sym.labelEn}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-rose-600 ml-auto" />
                      )}
                    </div>

                    {/* Intensity selector if checked */}
                    {isSelected && (
                      <div className="flex items-center gap-1.5 pt-2 mt-2 border-t border-rose-200/60">
                        <span className="text-[10px] text-slate-500 font-medium">Intensity:</span>
                        {(['mild', 'moderate', 'severe'] as Intensity[]).map((int) => (
                          <button
                            key={int}
                            type="button"
                            onClick={() => updateSymptomIntensity(sym.id, int)}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold capitalize transition-all cursor-pointer ${
                              existing.intensity === int
                                ? 'bg-rose-500 text-white shadow-2xs'
                                : 'bg-white text-slate-600 hover:bg-rose-100 border border-rose-200'
                            }`}
                          >
                            {int}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Notes */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {language === 'bn' ? 'নোট বা মন্তব্য (ঐচ্ছিক):' : 'Daily Journal / Notes (Optional):'}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. drank warm ginger tea, felt energetic after light walk..."
              className="w-full bg-white text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl p-3 text-xs focus:outline-hidden focus:border-rose-400 focus:ring-2 focus:ring-rose-200/50"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={() => setIsLogModalOpen(false)}>
              {t('cancel')}
            </Button>
            <Button type="submit" variant="primary">
              {editingEntryId ? t('save') : 'Save Check-in'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        isOpen={!!entryToDelete}
        onClose={() => setEntryToDelete(null)}
        title="Delete Mood Entry?"
        description="Are you sure you want to remove this mood entry? This action cannot be undone."
      >
        <div className="space-y-4">
          <p className="text-xs text-red-600">
            The record will be permanently deleted from your local browser storage.
          </p>
          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
            <Button variant="outline" onClick={() => setEntryToDelete(null)}>
              {t('cancel')}
            </Button>
            <Button
              variant="danger"
              onClick={() => entryToDelete && handleDeleteEntry(entryToDelete)}
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
