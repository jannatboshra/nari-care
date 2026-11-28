import React, { useState } from 'react';
import {
  Calendar,
  Heart,
  Utensils,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  Droplets,
  Activity,
  Smile,
  X,
} from 'lucide-react';
import { Button } from '../common/Button';
import { Input, Select } from '../common/Input';
import { UserProfile, SymptomType, BudgetTier } from '../../types';
import { storageService } from '../../services/storageService';
import { useLanguage } from '../../context/LanguageContext';

interface SignUpOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleted: (profile: UserProfile) => void;
}

export const SignUpOnboardingModal: React.FC<SignUpOnboardingModalProps> = ({
  isOpen,
  onClose,
  onCompleted,
}) => {
  const { language, setLanguage, t, formatNumber } = useLanguage();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const todayIso = new Date().toISOString().split('T')[0];
  const defaultLastStart = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const defaultLastEnd = new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [formData, setFormData] = useState<UserProfile>(() => {
    const existing = storageService.getData().profile;
    return {
      ...existing,
      lastPeriodStart: existing.lastPeriodStart || defaultLastStart,
      lastPeriodEnd: existing.lastPeriodEnd || defaultLastEnd,
      cycleLength: existing.cycleLength || 28,
      periodDuration: existing.periodDuration || 5,
      isRegular: existing.isRegular ?? true,
      typicalSymptoms: existing.typicalSymptoms || ['cramps', 'bloating'],
      painLevel: existing.painLevel || 3,
      complications: existing.complications || ['none'],
      dietPreference: existing.dietPreference || 'medium',
      waterIntake: existing.waterIntake || '1-2L',
      wellnessGoals: existing.wellnessGoals || ['track_cycle', 'reduce_pain'],
    };
  });

  if (!isOpen) return null;

  const totalSteps = 5;

  const symptomsList: { id: SymptomType; labelEn: string; labelBn: string; icon: string }[] = [
    { id: 'cramps', labelEn: 'Lower Abdominal Cramps', labelBn: 'তলপেটে ক্র্যাম্প বা ব্যথা', icon: '⚡' },
    { id: 'headache', labelEn: 'Headache & Migraine', labelBn: 'মাথাব্যথা বা মাইগ্রেন', icon: '🤕' },
    { id: 'bloating', labelEn: 'Bloating & Heaviness', labelBn: 'পেট ফাঁপা বা ভারী লাগা', icon: '🎈' },
    { id: 'breast_tenderness', labelEn: 'Breast Tenderness', labelBn: 'স্তনে ব্যথা বা ভারী ভাব', icon: '🌸' },
    { id: 'fatigue', labelEn: 'Extreme Fatigue / Tiredness', labelBn: 'অতিরিক্ত দুর্বলতা বা ক্লান্তি', icon: '😴' },
    { id: 'back_pain', labelEn: 'Lower Back Ache', labelBn: 'কোমরে বা পিঠে ব্যথা', icon: '🦴' },
    { id: 'acne', labelEn: 'Hormonal Acne Breakouts', labelBn: 'ব্রণ বা ত্বকের সমস্যা', icon: '✨' },
    { id: 'cravings', labelEn: 'Sweet/Salty Food Cravings', labelBn: 'খাবারের তীব্র ইচ্ছা', icon: '🍫' },
    { id: 'insomnia', labelEn: 'Trouble Sleeping', labelBn: 'অনিদ্রা বা ঘুমের সমস্যা', icon: '🌙' },
  ];

  const complicationsList: { id: string; labelEn: string; labelBn: string; descEn: string; descBn: string }[] = [
    {
      id: 'none',
      labelEn: 'None Known / No Diagnosis',
      labelBn: 'কোনো জটিলতা নেই / জানা নেই',
      descEn: 'Healthy periods without identified clinical complications.',
      descBn: 'সাধারণ নিয়মিত মাসিক, কোনো পূর্বনির্ধারিত রোগ নেই।',
    },
    {
      id: 'pcos',
      labelEn: 'PCOS (Polycystic Ovary Syndrome)',
      labelBn: 'পিসিওএস (PCOS)',
      descEn: 'Irregular cycles, excess androgen, ovarian cysts.',
      descBn: 'অনিয়মিত মাসিক, হরমোনের তারতম্য ও সিস্ট।',
    },
    {
      id: 'endometriosis',
      labelEn: 'Endometriosis',
      labelBn: 'এন্ডোমেট্রিওসিস',
      descEn: 'Severe pelvic pain, painful bowel movements or cramps.',
      descBn: 'অতিরিক্ত তলপেটে তীব্র ব্যথা ও শারীরিক অস্বস্তি।',
    },
    {
      id: 'heavy_bleeding',
      labelEn: 'Heavy Bleeding (Menorrhagia)',
      labelBn: 'অতিরিক্ত রক্তক্ষরণ (মেনোরেজিয়া)',
      descEn: 'Needing to change pads every 1–2 hours or large clots.',
      descBn: 'প্রতি ১-২ ঘণ্টায় প্যাড বদলাতে হওয়া বা অতিরিক্ত রক্তপাত।',
    },
    {
      id: 'extreme_pain',
      labelEn: 'Dysmenorrhea (Severe Period Pain)',
      labelBn: 'ডিসমেনোরিয়া (তীব্র পিরিয়ড ব্যথা)',
      descEn: 'Incapacitating cramps disrupting school, work, or daily life.',
      descBn: 'তীব্র ব্যথা যা দৈনন্দিন কাজ ও স্বাভাবিক জীবন ব্যাহত করে।',
    },
  ];

  const toggleSymptom = (sym: SymptomType) => {
    const current = formData.typicalSymptoms || [];
    if (current.includes(sym)) {
      setFormData({ ...formData, typicalSymptoms: current.filter((s) => s !== sym) });
    } else {
      setFormData({ ...formData, typicalSymptoms: [...current, sym] });
    }
  };

  const toggleComplication = (comp: string) => {
    let current = formData.complications || [];
    if (comp === 'none') {
      setFormData({ ...formData, complications: ['none'] });
      return;
    }
    // Remove 'none' if selecting a specific complication
    current = current.filter((c) => c !== 'none');
    if (current.includes(comp)) {
      const updated = current.filter((c) => c !== comp);
      setFormData({ ...formData, complications: updated.length ? updated : ['none'] });
    } else {
      setFormData({ ...formData, complications: [...current, comp] });
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleFinalSubmit();
    }
  };

  const handleFinalSubmit = () => {
    const finalProfile: UserProfile = {
      ...formData,
      hasCompletedOnboarding: true,
    };
    storageService.updateProfile(finalProfile);

    // Also ensure initial period record exists
    if (finalProfile.lastPeriodStart) {
      storageService.addPeriodRecord({
        startDate: finalProfile.lastPeriodStart,
        endDate: finalProfile.lastPeriodEnd,
        flow: finalProfile.painLevel >= 4 ? 'heavy' : 'medium',
        notes: `Initial record from onboarding questionnaire. Pain level: ${finalProfile.painLevel}/5`,
      });
    }

    onCompleted(finalProfile);
    onClose();
  };

  const painLevelDescriptions: Record<number, { en: string; bn: string; emoji: string; color: string }> = {
    1: { en: 'Minimal / Pain-free', bn: 'কোনো ব্যথা নেই বা অতি সামান্য', emoji: '😌', color: 'text-teal-600 bg-teal-50' },
    2: { en: 'Mild cramps (Manageable without medication)', bn: 'হালকা ক্র্যাম্প (ওষুধ ছাড়াই সহ্য হয়)', emoji: '🙂', color: 'text-green-600 bg-green-50' },
    3: { en: 'Moderate pain (Noticeable, needs heat/rest)', bn: 'মাঝারি ব্যথা (বিশ্রাম বা গরম সেঁক প্রয়োজন)', emoji: '😐', color: 'text-amber-600 bg-amber-50' },
    4: { en: 'Severe discomfort (Limits daily activities)', bn: 'তীব্র অস্বস্তি (কাজকর্মে ব্যাঘাত ঘটে)', emoji: '😣', color: 'text-orange-600 bg-orange-50' },
    5: { en: 'Extremely severe / Bed rest required', bn: 'চরম তীব্র ব্যথা (বিছানা ছেড়ে ওঠা কঠিন)', emoji: '😫', color: 'text-rose-600 bg-rose-50' },
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="w-full max-w-2xl bg-white rounded-3xl border border-rose-100 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in slide-in-from-bottom-4 duration-300">
        {/* Header Strip with Step Progress */}
        <div className="p-5 sm:p-6 pb-4 bg-gradient-to-r from-rose-50/70 via-purple-50/40 to-teal-50/30 border-b border-rose-100/60">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm shadow-xs">
                N
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {language === 'bn' ? 'নারীকেয়ার স্বাস্থ্য প্রশ্নাবলী' : 'Welcome to NariCare'}
                </h2>
                <span className="text-[11px] text-slate-500">
                  {language === 'bn'
                    ? 'আপনার সাইকেল ও স্বাস্থ্য তথ্য অনুযায়ী পরামর্শ কাস্টমাইজ করুন'
                    : 'Personalize your cycle predictions & wellness guidance'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Switch inside Onboarding */}
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white border border-rose-200 text-rose-700 hover:bg-rose-50"
              >
                {language === 'en' ? 'বাংলা' : 'English'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-white"
                title="Skip setup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>
                {language === 'bn'
                  ? `ধাপ ${formatNumber(currentStep)} / ৫`
                  : `Step ${currentStep} of ${totalSteps}`}
              </span>
              <span className="text-[11px] text-rose-600 font-semibold">
                {currentStep === 1 && (language === 'bn' ? 'ব্যক্তিগত তথ্য' : 'Basic Profile')}
                {currentStep === 2 && (language === 'bn' ? 'পিরিয়ডের তারিখ ও চক্র' : 'Cycle & Dates')}
                {currentStep === 3 && (language === 'bn' ? 'লক্ষণ ও ব্যথার মাত্রা' : 'Symptoms & Pain Level')}
                {currentStep === 4 && (language === 'bn' ? 'শারীরিক অবস্থা ও জটিলতা' : 'Health & Complications')}
                {currentStep === 5 && (language === 'bn' ? 'ডায়েট ও অভ্যাস' : 'Diet & Lifestyle')}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-purple-500 transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Step Body (Scrollable) */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: Basic Profile */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-100 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <p className="text-xs text-rose-900 leading-relaxed">
                  {language === 'bn'
                    ? 'আপনার সমস্ত তথ্য শুধুমাত্র এই ব্রাউজারে সুরক্ষিত থাকে। কোনো ডেটা ইন্টারনেটে বা সার্ভারে পাঠানো হয় না।'
                    : 'Privacy Guarantee: All your cycle and health data stays strictly inside your browser storage. Nothing is sent to external servers.'}
                </p>
              </div>

              <div className="space-y-3">
                <Input
                  label={language === 'bn' ? 'আপনার নাম / ডাকনাম' : 'Your Name / Nickname'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Nusrat / নুসরাত"
                  required
                />

                <Input
                  type="number"
                  label={language === 'bn' ? 'বয়স (ঐচ্ছিক)' : 'Age (Optional)'}
                  value={formData.age || ''}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || undefined })}
                  placeholder="e.g. 24"
                  min={10}
                  max={65}
                />

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    {language === 'bn' ? 'আপনার মূল লক্ষ্য' : 'Primary Health Goal'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'track_cycle', labelEn: 'Accurate Cycle Tracking', labelBn: 'পিরিয়ড ও ওভুলেশন ট্র্যাকিং' },
                      { id: 'reduce_pain', labelEn: 'Period Pain Relief', labelBn: 'প্রাকৃতিক উপায়ে ব্যথা উপশম' },
                      { id: 'budget_diet', labelEn: 'Affordable Healthy Diet', labelBn: 'সাশ্রয়ী পুষ্টিকর ডায়েট প্ল্যান' },
                      { id: 'learn_disorders', labelEn: 'Understand Disorders (PCOS)', labelBn: 'মাসিক রোগ ও স্বাস্থ্য শিক্ষা' },
                    ].map((g) => {
                      const isSelected = formData.wellnessGoals.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => {
                            const current = formData.wellnessGoals;
                            setFormData({
                              ...formData,
                              wellnessGoals: isSelected
                                ? current.filter((x) => x !== g.id)
                                : [...current, g.id],
                            });
                          }}
                          className={`p-3 rounded-xl border text-left text-xs transition-all ${
                            isSelected
                              ? 'bg-rose-50 border-rose-300 text-rose-800 font-semibold'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {language === 'bn' ? g.labelBn : g.labelEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Period Dates & Cycle Regularity */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 mb-1">
                  {language === 'bn' ? 'সর্বশেষ মাসিকের তারিখ ও ব্যাপ্তিকাল' : 'Cycle Dates & Regularity'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'এই তথ্যগুলো পরবর্তী পিরিয়ড ও গর্ভধারণ উপযোগী দিনগুলো হিসাব করতে সাহায্য করবে।'
                    : 'These dates help calculate your current cycle day and predict upcoming phases.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  type="date"
                  label={language === 'bn' ? 'সর্বশেষ পিরিয়ড শুরুর তারিখ' : 'Last Period Start Date'}
                  value={formData.lastPeriodStart}
                  max={todayIso}
                  onChange={(e) => setFormData({ ...formData, lastPeriodStart: e.target.value })}
                  required
                />

                <Input
                  type="date"
                  label={language === 'bn' ? 'সর্বশেষ পিরিয়ড শেষ হওয়ার তারিখ' : 'Last Period End Date'}
                  value={formData.lastPeriodEnd || ''}
                  max={todayIso}
                  onChange={(e) => {
                    const end = e.target.value;
                    const start = new Date(formData.lastPeriodStart);
                    const endDate = new Date(end);
                    const diffDays = Math.max(2, Math.min(10, Math.round((endDate.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1));
                    setFormData({ ...formData, lastPeriodEnd: end, periodDuration: diffDays || 5 });
                  }}
                  helperText={language === 'bn' ? 'সাধারণত ৪ থেকে ৭ দিন' : 'Typically 4 to 7 days'}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  type="number"
                  label={language === 'bn' ? 'গড় সাইকেল দৈর্ঘ্য (দিন)' : 'Average Cycle Length (Days)'}
                  value={formData.cycleLength}
                  min={21}
                  max={45}
                  onChange={(e) => setFormData({ ...formData, cycleLength: parseInt(e.target.value) || 28 })}
                  helperText={language === 'bn' ? 'একটি পিরিয়ড থেকে অন্যটির ব্যবধান (সাধারণত ২৮ দিন)' : 'Days between two periods (usually 28)'}
                  required
                />

                <Input
                  type="number"
                  label={language === 'bn' ? 'রক্তক্ষরণের গড় দিন' : 'Bleeding Duration (Days)'}
                  value={formData.periodDuration}
                  min={2}
                  max={10}
                  onChange={(e) => setFormData({ ...formData, periodDuration: parseInt(e.target.value) || 5 })}
                  helperText={language === 'bn' ? 'সাধারণত ৩–৭ দিন' : 'Usually 3–7 days'}
                  required
                />
              </div>

              {/* Regular vs Irregular Choice */}
              <div className="space-y-1.5 pt-1">
                <label className="block text-xs font-semibold text-slate-700">
                  {language === 'bn' ? 'আপনার পিরিয়ড কি নিয়মিত নাকি অনিয়মিত?' : 'Is your period regular or irregular?'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isRegular: true })}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      formData.isRegular
                        ? 'bg-rose-50 border-rose-400 text-rose-900 font-semibold shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">📅</span>
                      <span className="text-xs font-bold">
                        {language === 'bn' ? 'নিয়মিত (Regular)' : 'Regular (24–35 days)'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {language === 'bn' ? 'প্রতি মাসে প্রায় নির্দিষ্ট সময়ে হয়।' : 'Arrives predictably every month.'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isRegular: false })}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      !formData.isRegular
                        ? 'bg-purple-50 border-purple-400 text-purple-900 font-semibold shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">🔄</span>
                      <span className="text-xs font-bold">
                        {language === 'bn' ? 'অনিয়মিত (Irregular)' : 'Irregular / Fluctuating'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {language === 'bn' ? 'মাসিকের ব্যবধান বেশি বা কম হতে পারে।' : 'Cycle dates fluctuate noticeably.'}
                    </p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Symptoms & Pain Level */}
          {currentStep === 3 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 mb-1">
                  {language === 'bn' ? 'পিরিয়ডকালীন লক্ষণ ও ব্যথার তীব্রতা' : 'Period Symptoms & Pain Scale'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'আপনার শরীরে সাধারণত কেমন অনুভূতি হয় তা নির্বাচন করুন।'
                    : 'Select common symptoms and your typical discomfort level.'}
                </p>
              </div>

              {/* Pain Scale (1 to 5) */}
              <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">
                    {language === 'bn' ? 'ব্যথার সাধারণ মাত্রা (১ থেকে ৫)' : 'Typical Pain Level (1 to 5)'}
                  </span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 ${painLevelDescriptions[formData.painLevel].color}`}>
                    <span>{painLevelDescriptions[formData.painLevel].emoji}</span>
                    <span>Level {formatNumber(formData.painLevel)}/5</span>
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setFormData({ ...formData, painLevel: lvl })}
                      className={`py-3 rounded-xl border text-center transition-all ${
                        formData.painLevel === lvl
                          ? 'bg-rose-500 text-white font-bold border-rose-600 shadow-xs scale-102'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block text-sm">{painLevelDescriptions[lvl].emoji}</span>
                      <span className="text-xs font-mono">{formatNumber(lvl)}</span>
                    </button>
                  ))}
                </div>

                <p className="text-xs text-slate-600 italic">
                  {language === 'bn'
                    ? painLevelDescriptions[formData.painLevel].bn
                    : painLevelDescriptions[formData.painLevel].en}
                </p>
              </div>

              {/* Symptoms Checklist */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  {language === 'bn' ? 'মাসিকের সময় সাধারণ লক্ষণসমূহ (একাধিক নির্বাচন করুন):' : 'Common Symptoms Experienced (Select all that apply):'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {symptomsList.map((sym) => {
                    const isSelected = formData.typicalSymptoms.includes(sym.id);
                    return (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => toggleSymptom(sym.id)}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-rose-50 border-rose-300 text-rose-900 font-semibold shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-base">{sym.icon}</span>
                        <span className="text-xs leading-tight">
                          {language === 'bn' ? sym.labelBn : sym.labelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Complications & Medical Flags */}
          {currentStep === 4 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 mb-1">
                  {language === 'bn' ? 'কোনো জটিলতা বা শারীরিক সমস্যা আছে কি?' : 'Any Complications or Diagnosed Conditions?'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'আপনার জানা কোনো সমস্যা থাকলে নির্বাচন করুন। এটি কোনো চিকিৎসা নয়, সঠিক স্বাস্থ্য নির্দেশিকা দিতে সহায়ক।'
                    : 'Educational purpose only. Helps provide personalized advice and alerts for when to see a doctor.'}
                </p>
              </div>

              <div className="space-y-2.5">
                {complicationsList.map((comp) => {
                  const isSelected = formData.complications.includes(comp.id);
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => toggleComplication(comp.id)}
                      className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'bg-purple-50 border-purple-300 text-purple-900 font-semibold shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                        isSelected ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <span className="text-xs sm:text-sm font-bold block">
                          {language === 'bn' ? comp.labelBn : comp.labelEn}
                        </span>
                        <span className="text-[11px] text-slate-500 block mt-0.5 font-normal">
                          {language === 'bn' ? comp.descBn : comp.descEn}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Diet Preference & Lifestyle */}
          {currentStep === 5 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 mb-1">
                  {language === 'bn' ? 'খাদ্যাভ্যাস ও বাজেট পছন্দ' : 'Diet & Lifestyle Preferences'}
                </h3>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'বাংলাদেশের বাজারে সহজলভ্য খাবারের পুষ্টি পরিকল্পনা কাস্টমাইজ করুন।'
                    : 'Configure budget-friendly nutrition tailored to Bangladeshi staple ingredients.'}
                </p>
              </div>

              {/* Budget Tier Selection */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  {language === 'bn' ? 'দৈনিক খাদ্যের বাজেট পছন্দ:' : 'Daily Food Budget Preference (BDT ৳):'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'low', labelEn: 'Low Budget (৳100–৳150)', labelBn: 'সাশ্রয়ী বাজেট (৳১০০–৳১৫০)', descEn: 'Lentils, seasonal greens, egg, local fish', descBn: 'ডাল, ডিম, শাকসবজি ও ছোট মাছ' },
                    { id: 'medium', labelEn: 'Standard (৳200–৳350)', labelBn: 'মাঝারি বাজেট (৳২০০–৳৩৫০)', descEn: 'Rui/Katla fish, chicken, milk, seasonal fruits', descBn: 'রুই/কাতলা মাছ, মুরগি, দুধ ও ফল' },
                    { id: 'flexible', labelEn: 'Flexible (৳400+)', labelBn: 'উন্নত বাজেট (৳৪০০+)', descEn: 'Diverse proteins, nuts, seeds, yogurt', descBn: 'বাদাম, দই, মাংস ও পুষ্টিকর খাবার' },
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, dietPreference: tier.id as BudgetTier })}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        formData.dietPreference === tier.id
                          ? 'bg-teal-50 border-teal-400 text-teal-900 font-semibold shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs font-bold block text-teal-800">
                        {language === 'bn' ? tier.labelBn : tier.labelEn}
                      </span>
                      <span className="text-[11px] text-slate-500 block mt-1">
                        {language === 'bn' ? tier.descBn : tier.descEn}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Water Intake */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  {language === 'bn' ? 'দৈনিক পানি পানের পরিমাণ:' : 'Daily Water Intake:'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: '<1L', labelEn: 'Less than 1 Liter', labelBn: '১ লিটারের কম' },
                    { id: '1-2L', labelEn: '1 to 2 Liters (Normal)', labelBn: '১ থেকে ২ লিটার' },
                    { id: '2-3L', labelEn: '2 to 3+ Liters (Optimal)', labelBn: '২ থেকে ৩ লিটার বা বেশি' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, waterIntake: w.id })}
                      className={`p-2.5 rounded-xl border text-center text-xs transition-all ${
                        formData.waterIntake === w.id
                          ? 'bg-teal-50 border-teal-300 text-teal-800 font-semibold'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {language === 'bn' ? w.labelBn : w.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ready summary banner */}
              <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-rose-600 shrink-0" />
                <div className="text-xs text-rose-900 leading-snug">
                  <span className="font-bold block">
                    {language === 'bn' ? 'সবকিছু প্রস্তুত!' : 'Your profile is ready!'}
                  </span>
                  <span>
                    {language === 'bn'
                      ? 'এখন ড্যাশবোর্ডে প্রবেশ করে আপনার ব্যক্তিগত সাইকেল ও পরামর্শ দেখুন।'
                      : 'Click Finish Setup to enter your personalized menstrual health dashboard.'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
          {currentStep > 1 ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              {language === 'bn' ? 'আগের ধাপ' : 'Previous'}
            </Button>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-slate-400"
            >
              {language === 'bn' ? 'পরে করব' : 'Skip Setup'}
            </Button>
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleNext}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              {currentStep === totalSteps
                ? language === 'bn'
                  ? 'ড্যাশবোর্ডে প্রবেশ করুন'
                  : 'Finish Setup & Enter'
                : language === 'bn'
                ? 'পরবর্তী ধাপ'
                : 'Next Step'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
