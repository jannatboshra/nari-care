import React, { useState, useEffect } from 'react';
import {
  User,
  Calendar,
  Heart,
  Utensils,
  AlertCircle,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  Shield,
  Layers,
} from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input, Select } from './Input';
import { Tabs } from './Tabs';
import { UserProfile, SymptomType, BudgetTier } from '../../types';
import { storageService } from '../../services/storageService';
import { useLanguage } from '../../context/LanguageContext';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onProfileUpdated: (updated: UserProfile) => void;
  onTriggerOnboarding?: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onProfileUpdated,
  onTriggerOnboarding,
}) => {
  const { language, setLanguage, t, formatNumber } = useLanguage();
  const [activeTab, setActiveTab] = useState<'cycle' | 'symptoms' | 'health' | 'diet' | 'account'>('cycle');
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [isSaved, setIsSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setFormData(profile);
    setIsSaved(false);
    setConfirmReset(false);
  }, [isOpen, profile]);

  const symptomsList: { id: SymptomType; labelEn: string; labelBn: string; icon: string }[] = [
    { id: 'cramps', labelEn: 'Lower Abdominal Cramps', labelBn: 'তলপেটে ক্র্যাম্প বা ব্যথা', icon: '⚡' },
    { id: 'headache', labelEn: 'Headache & Migraine', labelBn: 'মাথাব্যথা বা মাইগ্রেন', icon: '🤕' },
    { id: 'bloating', labelEn: 'Bloating & Heaviness', labelBn: 'পেট ফাঁপা বা ভারী লাগা', icon: '🎈' },
    { id: 'breast_tenderness', labelEn: 'Breast Tenderness', labelBn: 'স্তনে ব্যথা বা ভারী ভাব', icon: '🌸' },
    { id: 'fatigue', labelEn: 'Extreme Fatigue / Tiredness', labelBn: 'অতিরিক্ত দুর্বলতা বা ক্লান্তি', icon: '😴' },
    { id: 'back_pain', labelEn: 'Lower Back Ache', labelBn: 'কোমরে বা পিঠে ব্যথা', icon: '🦴' },
    { id: 'acne', labelEn: 'Hormonal Acne Breakouts', labelBn: 'ব্রণ বা ত্বকের সমস্যা', icon: '✨' },
    { id: 'cravings', labelEn: 'Food Cravings', labelBn: 'খাবারের তীব্র ইচ্ছা', icon: '🍫' },
    { id: 'insomnia', labelEn: 'Trouble Sleeping', labelBn: 'অনিদ্রা বা ঘুমের সমস্যা', icon: '🌙' },
  ];

  const complicationsList: { id: string; labelEn: string; labelBn: string }[] = [
    { id: 'none', labelEn: 'None Known / No Complications', labelBn: 'কোনো জটিলতা নেই' },
    { id: 'pcos', labelEn: 'PCOS (Polycystic Ovary Syndrome)', labelBn: 'পিসিওএস (PCOS)' },
    { id: 'endometriosis', labelEn: 'Endometriosis', labelBn: 'এন্ডোমেট্রিওসিস' },
    { id: 'heavy_bleeding', labelEn: 'Heavy Bleeding (Menorrhagia)', labelBn: 'অতিরিক্ত রক্তক্ষরণ' },
    { id: 'extreme_pain', labelEn: 'Dysmenorrhea (Severe Period Pain)', labelBn: 'ডিসমেনোরিয়া (তীব্র ব্যথা)' },
  ];

  const painLevelDescriptions: Record<number, { en: string; bn: string; emoji: string; color: string }> = {
    1: { en: 'Minimal / Pain-free', bn: 'কোনো ব্যথা নেই বা অতি সামান্য', emoji: '😌', color: 'text-teal-600 bg-teal-50' },
    2: { en: 'Mild cramps (Manageable)', bn: 'হালকা ক্র্যাম্প', emoji: '🙂', color: 'text-green-600 bg-green-50' },
    3: { en: 'Moderate discomfort (Needs rest)', bn: 'মাঝারি ব্যথা (বিশ্রাম প্রয়োজন)', emoji: '😐', color: 'text-amber-600 bg-amber-50' },
    4: { en: 'Severe pain (Limits activity)', bn: 'তীব্র ব্যথা (কাজকর্মে ব্যাঘাত)', emoji: '😣', color: 'text-orange-600 bg-orange-50' },
    5: { en: 'Extremely severe / Bed rest required', bn: 'চরম তীব্র ব্যথা (বিছানায় বিশ্রাম)', emoji: '😫', color: 'text-rose-600 bg-rose-50' },
  };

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
    current = current.filter((c) => c !== 'none');
    if (current.includes(comp)) {
      const updated = current.filter((c) => c !== comp);
      setFormData({ ...formData, complications: updated.length ? updated : ['none'] });
    } else {
      setFormData({ ...formData, complications: [...current, comp] });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = storageService.updateProfile(formData);
    onProfileUpdated(updated);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 700);
  };

  const handleResetDemo = () => {
    storageService.resetToDefaultDemo();
    const fresh = storageService.getData().profile;
    setFormData(fresh);
    onProfileUpdated(fresh);
    setConfirmReset(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-rose-500" />
          <span>Health Profile & Settings · স্বাস্থ্য প্রোফাইল ও সেটিংস</span>
        </div>
      }
      description="Edit your cycle parameters, pain levels, symptoms, and budget preferences."
      maxWidth="lg"
    >
      <form onSubmit={handleSave} className="space-y-5">
        {/* Category Tabs */}
        <Tabs
          tabs={[
            { id: 'cycle', label: language === 'bn' ? 'পিরিয়ড তথ্য' : 'Period Info' },
            { id: 'symptoms', label: language === 'bn' ? 'লক্ষণ ও ব্যথা' : 'Symptoms & Pain' },
            { id: 'health', label: language === 'bn' ? 'স্বাস্থ্য জটিলতা' : 'Complications' },
            { id: 'diet', label: language === 'bn' ? 'ডায়েট ও অভ্যাস' : 'Diet & Lifestyle' },
            { id: 'account', label: language === 'bn' ? 'অ্যাকাউন্ট' : 'Account' },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as any)}
          fullWidth
        />

        {/* TAB 1: PERIOD & CYCLE */}
        {activeTab === 'cycle' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                type="date"
                label={language === 'bn' ? 'সর্বশেষ পিরিয়ড শুরুর তারিখ' : 'Last Period Start Date'}
                value={formData.lastPeriodStart}
                onChange={(e) => setFormData({ ...formData, lastPeriodStart: e.target.value })}
                required
              />

              <Input
                type="date"
                label={language === 'bn' ? 'সর্বশেষ পিরিয়ড শেষ হওয়ার তারিখ' : 'Last Period End Date'}
                value={formData.lastPeriodEnd || ''}
                onChange={(e) => {
                  const end = e.target.value;
                  const start = new Date(formData.lastPeriodStart);
                  const endDate = new Date(end);
                  const diffDays = Math.max(2, Math.min(10, Math.round((endDate.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1));
                  setFormData({ ...formData, lastPeriodEnd: end, periodDuration: diffDays || 5 });
                }}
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
                helperText="Typical: 28 days (21–40 days range)"
                required
              />

              <Input
                type="number"
                label={language === 'bn' ? 'রক্তক্ষরণের গড় দিন' : 'Bleeding Duration (Days)'}
                value={formData.periodDuration}
                min={2}
                max={10}
                onChange={(e) => setFormData({ ...formData, periodDuration: parseInt(e.target.value) || 5 })}
                helperText="Typical: 4–7 days"
                required
              />
            </div>

            <Select
              label={language === 'bn' ? 'সাইকেল নিয়মিততা' : 'Cycle Regularity'}
              value={formData.isRegular ? 'true' : 'false'}
              onChange={(e) => setFormData({ ...formData, isRegular: e.target.value === 'true' })}
              options={[
                { label: language === 'bn' ? 'নিয়মিত (Regular)' : 'Regular Cycle', value: 'true' },
                { label: language === 'bn' ? 'অনিয়মিত (Irregular)' : 'Irregular Cycle', value: 'false' },
              ]}
            />
          </div>
        )}

        {/* TAB 2: SYMPTOMS & PAIN LEVEL */}
        {activeTab === 'symptoms' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {/* Pain Scale */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  {language === 'bn' ? 'সাধারণ ব্যথার মাত্রা' : 'Typical Period Pain Level'}
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 ${painLevelDescriptions[formData.painLevel]?.color}`}>
                  <span>{painLevelDescriptions[formData.painLevel]?.emoji}</span>
                  <span>Level {formatNumber(formData.painLevel)}/5</span>
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setFormData({ ...formData, painLevel: lvl })}
                    className={`py-2.5 rounded-xl border text-center transition-all ${
                      formData.painLevel === lvl
                        ? 'bg-rose-500 text-white font-bold border-rose-600 shadow-2xs'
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
                  ? painLevelDescriptions[formData.painLevel]?.bn
                  : painLevelDescriptions[formData.painLevel]?.en}
              </p>
            </div>

            {/* Symptoms Multi-Select */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                {language === 'bn' ? 'মাসিকের সময় সাধারণ লক্ষণগুলো:' : 'Symptoms Experienced During Periods:'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {symptomsList.map((sym) => {
                  const isSelected = (formData.typicalSymptoms || []).includes(sym.id);
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => toggleSymptom(sym.id)}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-left text-xs transition-all ${
                        isSelected
                          ? 'bg-rose-50 border-rose-300 text-rose-900 font-semibold shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-base">{sym.icon}</span>
                      <span className="truncate">{language === 'bn' ? sym.labelBn : sym.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: HEALTH & COMPLICATIONS */}
        {activeTab === 'health' && (
          <div className="space-y-3 animate-in fade-in duration-150">
            <p className="text-xs text-slate-500">
              {language === 'bn'
                ? 'আপনার যদি কোনো নির্দিষ্ট মাসিক বা হরমোনের সমস্যা থাকে, তবে নির্বাচন করুন:'
                : 'Select any known or medically investigated conditions to tailor disorder educational guides:'}
            </p>

            <div className="space-y-2">
              {complicationsList.map((comp) => {
                const isSelected = (formData.complications || []).includes(comp.id);
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => toggleComplication(comp.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-purple-50 border-purple-300 text-purple-900 font-semibold shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-medium">
                      {language === 'bn' ? comp.labelBn : comp.labelEn}
                    </span>
                    <div className={`w-4 h-4 rounded-md flex items-center justify-center border ${
                      isSelected ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-300 bg-white'
                    }`}>
                      {isSelected && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: DIET & LIFESTYLE */}
        {activeTab === 'diet' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <Select
              label={language === 'bn' ? 'দৈনিক খাদ্যের বাজেট পছন্দ (BDT ৳)' : 'Daily Meal Budget Preference (BDT ৳)'}
              value={formData.dietPreference}
              onChange={(e) => setFormData({ ...formData, dietPreference: e.target.value as BudgetTier })}
              options={[
                { label: language === 'bn' ? 'সাশ্রয়ী বাজেট (৳১০০–৳১৫০)' : 'Low Budget (৳100–৳150)', value: 'low' },
                { label: language === 'bn' ? 'মাঝারি বাজেট (৳২০০–৳৩৫০)' : 'Medium Budget (৳200–৳350)', value: 'medium' },
                { label: language === 'bn' ? 'উন্নত বাজেট (৳৪০০+)' : 'Flexible (৳400+)', value: 'flexible' },
              ]}
            />

            <Select
              label={language === 'bn' ? 'দৈনিক পানি পান' : 'Daily Water Intake'}
              value={formData.waterIntake}
              onChange={(e) => setFormData({ ...formData, waterIntake: e.target.value })}
              options={[
                { label: language === 'bn' ? '১ লিটারের কম' : 'Less than 1 Liter', value: '<1L' },
                { label: language === 'bn' ? '১ থেকে ২ লিটার' : '1 to 2 Liters', value: '1-2L' },
                { label: language === 'bn' ? '২ থেকে ৩ লিটার বা বেশি' : '2 to 3+ Liters', value: '2-3L' },
              ]}
            />
          </div>
        )}

        {/* TAB 5: ACCOUNT & RESET */}
        {activeTab === 'account' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <Input
              label={language === 'bn' ? 'আপনার নাম' : 'Your Name'}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                label={language === 'bn' ? 'বয়স' : 'Age'}
                value={formData.age || ''}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || undefined })}
              />

              <Select
                label={language === 'bn' ? 'ভাষা' : 'Language'}
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'bn')}
                options={[
                  { label: 'English', value: 'en' },
                  { label: 'বাংলা (Bangla)', value: 'bn' },
                ]}
              />
            </div>

            {/* Re-trigger Onboarding Button */}
            {onTriggerOnboarding && (
              <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-rose-800 block">
                    {language === 'bn' ? 'সম্পূর্ণ প্রশ্নাবলী পুনরায় পূরণ করুন' : 'Re-take Onboarding Flow'}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {language === 'bn' ? '৫-ধাপের সেটআপ উইজার্ড চালু করুন' : 'Launch the 5-step interactive health wizard'}
                  </span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    onClose();
                    onTriggerOnboarding();
                  }}
                >
                  Start Setup
                </Button>
              </div>
            )}

            {/* Reset Demo Data */}
            <div className="pt-2 border-t border-slate-100">
              {confirmReset ? (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-2">
                  <p className="text-xs text-red-700">
                    Are you sure? This will restore original sample cycle records.
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="danger" onClick={handleResetDemo}>
                      Yes, Reset
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setConfirmReset(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="soft"
                  size="sm"
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  onClick={() => setConfirmReset(true)}
                  className="w-full justify-start text-slate-600 border-slate-200"
                >
                  {t('resetData')}
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Modal Bottom Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Button type="button" variant="outline" onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button
            type="submit"
            variant="primary"
            leftIcon={isSaved ? <CheckCircle2 className="w-4 h-4" /> : undefined}
          >
            {isSaved ? 'Saved!' : t('save')}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
