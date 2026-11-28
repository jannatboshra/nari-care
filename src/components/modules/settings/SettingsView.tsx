import React, { useState } from 'react';
import {
  User,
  Calendar,
  Heart,
  Utensils,
  Bell,
  Globe,
  Shield,
  RotateCcw,
  Trash2,
  Download,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Database,
  ArrowLeft,
  FileQuestion,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../common/Card';
import { Button } from '../../common/Button';
import { Input, Select } from '../../common/Input';
import { Badge } from '../../common/Badge';
import { Tabs } from '../../common/Tabs';
import { UserProfile, StorageData, SymptomType, BudgetTier } from '../../../types';
import { storageService } from '../../../services/storageService';
import { useLanguage } from '../../../context/LanguageContext';

interface SettingsViewProps {
  data: StorageData;
  onProfileUpdated: (updated: UserProfile) => void;
  onOpenOnboarding: () => void;
  onBackToDashboard: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  data,
  onProfileUpdated,
  onOpenOnboarding,
  onBackToDashboard,
}) => {
  const { language, setLanguage, t, formatNumber } = useLanguage();
  const [formData, setFormData] = useState<UserProfile>(data.profile);
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'cycle' | 'health' | 'notifications' | 'data'>('profile');
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const symptomsList: { id: SymptomType; labelEn: string; labelBn: string }[] = [
    { id: 'cramps', labelEn: 'Lower Abdominal Cramps', labelBn: 'তলপেটে ক্র্যাম্প' },
    { id: 'headache', labelEn: 'Headache & Migraine', labelBn: 'মাথাব্যথা' },
    { id: 'bloating', labelEn: 'Bloating & Heaviness', labelBn: 'পেট ফাঁপা' },
    { id: 'breast_tenderness', labelEn: 'Breast Tenderness', labelBn: 'স্তনে অস্বস্তি' },
    { id: 'fatigue', labelEn: 'Fatigue & Low Energy', labelBn: 'শারীরিক দুর্বলতা' },
    { id: 'back_pain', labelEn: 'Back Ache', labelBn: 'কোমরে ব্যথা' },
    { id: 'acne', labelEn: 'Acne Breakouts', labelBn: 'ব্রণ' },
    { id: 'cravings', labelEn: 'Food Cravings', labelBn: 'খাবারের তীব্র ইচ্ছা' },
    { id: 'insomnia', labelEn: 'Insomnia / Sleep Issues', labelBn: 'অনিদ্রা' },
  ];

  const complicationsList = [
    { id: 'none', labelEn: 'None Known / Healthy', labelBn: 'কোনো জটিলতা নেই' },
    { id: 'pcos', labelEn: 'PCOS (Polycystic Ovary Syndrome)', labelBn: 'পিসিওএস (PCOS)' },
    { id: 'endometriosis', labelEn: 'Endometriosis', labelBn: 'এন্ডোমেট্রিওসিস' },
    { id: 'heavy_bleeding', labelEn: 'Heavy Bleeding (Menorrhagia)', labelBn: 'অতিরিক্ত রক্তক্ষরণ' },
    { id: 'extreme_pain', labelEn: 'Dysmenorrhea (Severe Period Pain)', labelBn: 'তীব্র পিরিয়ড ব্যথা' },
  ];

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const updated = storageService.updateProfile(formData);
    onProfileUpdated(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleExportData = () => {
    const jsonStr = JSON.stringify(storageService.getData(), null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `naricare_health_data_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetDemo = () => {
    storageService.resetToDefaultDemo();
    const fresh = storageService.getData().profile;
    setFormData(fresh);
    onProfileUpdated(fresh);
    setConfirmReset(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleClearAll = () => {
    storageService.clearAllData();
    const empty = storageService.getData().profile;
    setFormData(empty);
    onProfileUpdated(empty);
    setConfirmClear(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBackToDashboard}
          className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}</span>
        </button>

        <div className="flex items-center gap-2">
          {isSaved && (
            <div className="flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl font-medium animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Settings Saved · সংরক্ষিত হয়েছে</span>
            </div>
          )}
          <Button size="sm" variant="primary" onClick={() => handleSave()}>
            {t('save')}
          </Button>
        </div>
      </div>

      {/* User Hero Banner */}
      <Card className="p-6 bg-gradient-to-r from-rose-50/80 via-purple-50/50 to-white border-rose-100 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-xs">
            {formData.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-slate-900">{formData.name}</h1>
              <Badge variant="rose">Demo Profile</Badge>
            </div>
            <p className="text-xs text-slate-500">
              {language === 'bn'
                ? `গড় সাইকেল: ${formatNumber(formData.cycleLength)} দিন · রক্তক্ষরণ: ${formatNumber(formData.periodDuration)} দিন`
                : `Average Cycle: ${formData.cycleLength} days · Bleeding Duration: ${formData.periodDuration} days`}
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onOpenOnboarding}
          leftIcon={<FileQuestion className="w-4 h-4 text-rose-500" />}
        >
          {language === 'bn' ? 'প্রশ্নাবলী উইজার্ড চালান' : 'Launch Questionnaire'}
        </Button>
      </Card>

      {/* Privacy Notice Banner */}
      <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200/60 flex items-start gap-3 text-xs text-teal-900 leading-relaxed">
        <Shield className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block mb-0.5">
            {language === 'bn' ? 'ব্রাউজার স্থানীয় ডেটা সংরক্ষণ (Stage 1)' : 'Local Browser Privacy (Stage 1)'}
          </span>
          <p className="text-teal-800">
            {language === 'bn'
              ? 'নারীকেয়ার সম্পূর্ণ ফ্রন্টএন্ড পর্যায়ে আপনার ডিভাইসের লোকাল স্টোরেজে তথ্য সংরক্ষণ করে। কোনো তথ্য ক্লাউড বা সার্ভারে জমা হয় না।'
              : 'All health entries and questionnaire responses are stored safely within this device’s local browser storage. No medical data is sent over network.'}
          </p>
        </div>
      </div>

      {/* Settings Navigation Tabs */}
      <Tabs
        tabs={[
          { id: 'profile', label: language === 'bn' ? 'প্রোফাইল' : 'Profile' },
          { id: 'cycle', label: language === 'bn' ? 'পিরিয়ড ও সাইকেল' : 'Cycle Info' },
          { id: 'health', label: language === 'bn' ? 'লক্ষণ ও স্বাস্থ্য' : 'Symptoms & Health' },
          { id: 'notifications', label: language === 'bn' ? 'নোটিফিকেশন' : 'Reminders' },
          { id: 'data', label: language === 'bn' ? 'ডেটা ও ব্যাকআপ' : 'Data & Privacy' },
        ]}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as any)}
        fullWidth
      />

      {/* TAB CONTENT */}
      {activeTab === 'profile' && (
        <Card className="p-6 bg-white border-rose-100 space-y-4">
          <CardTitle>{language === 'bn' ? 'ব্যক্তিগত তথ্য' : 'Personal Information'}</CardTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label={language === 'bn' ? 'আপনার নাম' : 'Name'}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              type="number"
              label={language === 'bn' ? 'বয়স' : 'Age'}
              value={formData.age || ''}
              onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || undefined })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label={language === 'bn' ? 'পছন্দের ভাষা' : 'Language'}
              value={language}
              onChange={(e) => {
                const newLang = e.target.value as 'en' | 'bn';
                setLanguage(newLang);
                setFormData({ ...formData, language: newLang });
              }}
              options={[
                { label: 'English', value: 'en' },
                { label: 'বাংলা (Bangla)', value: 'bn' },
              ]}
            />
            <Select
              label={language === 'bn' ? 'দৈনিক খাদ্যের বাজেট পছন্দ' : 'Daily Food Budget Tier'}
              value={formData.dietPreference}
              onChange={(e) => setFormData({ ...formData, dietPreference: e.target.value as BudgetTier })}
              options={[
                { label: language === 'bn' ? 'সাশ্রয়ী বাজেট (৳১০০–৳১৫০)' : 'Low Budget (৳100–৳150)', value: 'low' },
                { label: language === 'bn' ? 'মাঝারি বাজেট (৳২০০–৳৩৫০)' : 'Medium Budget (৳200–৳350)', value: 'medium' },
                { label: language === 'bn' ? 'উন্নত বাজেট (৳৪০০+)' : 'Flexible (৳400+)', value: 'flexible' },
              ]}
            />
          </div>
        </Card>
      )}

      {activeTab === 'cycle' && (
        <Card className="p-6 bg-white border-rose-100 space-y-4">
          <CardTitle>{language === 'bn' ? 'পিরিয়ড ও সাইকেল সংক্রান্ত তথ্য' : 'Cycle & Period Parameters'}</CardTitle>
          <CardDescription>
            {language === 'bn'
              ? 'এখানে দেওয়া তথ্য অনুযায়ী ক্যালেন্ডার পূর্বাভাস ও গর্ভধারণ উপযোগী সময় গণনা করা হয়।'
              : 'Used to calculate current cycle day, next period predictions, and ovulation windows.'}
          </CardDescription>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              onChange={(e) => setFormData({ ...formData, lastPeriodEnd: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              type="number"
              label={language === 'bn' ? 'গড় সাইকেল দৈর্ঘ্য (দিন)' : 'Average Cycle Length (Days)'}
              value={formData.cycleLength}
              min={21}
              max={45}
              onChange={(e) => setFormData({ ...formData, cycleLength: parseInt(e.target.value) || 28 })}
              helperText="Typical: 28 days"
            />
            <Input
              type="number"
              label={language === 'bn' ? 'রক্তক্ষরণের গড় দিন' : 'Bleeding Duration (Days)'}
              value={formData.periodDuration}
              min={2}
              max={10}
              onChange={(e) => setFormData({ ...formData, periodDuration: parseInt(e.target.value) || 5 })}
              helperText="Typical: 4–7 days"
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
        </Card>
      )}

      {activeTab === 'health' && (
        <Card className="p-6 bg-white border-rose-100 space-y-5">
          <CardTitle>{language === 'bn' ? 'ব্যথার মাত্রা ও লক্ষণ' : 'Symptoms, Pain & Complications'}</CardTitle>

          {/* Pain Scale */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                {language === 'bn' ? 'সাধারণ ব্যথার মাত্রা (১ থেকে ৫)' : 'Typical Pain Level (1 to 5)'}
              </span>
              <Badge variant="rose">Level {formData.painLevel}/5</Badge>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setFormData({ ...formData, painLevel: lvl })}
                  className={`py-2 rounded-xl border text-center font-bold text-xs transition-all ${
                    formData.painLevel === lvl
                      ? 'bg-rose-500 text-white border-rose-600 shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Symptoms List */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {language === 'bn' ? 'মাসিকের সাধারণ লক্ষণসমূহ' : 'Common Symptoms Experienced'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {symptomsList.map((sym) => {
                const isSelected = (formData.typicalSymptoms || []).includes(sym.id);
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => {
                      const current = formData.typicalSymptoms || [];
                      setFormData({
                        ...formData,
                        typicalSymptoms: isSelected
                          ? current.filter((x) => x !== sym.id)
                          : [...current, sym.id],
                      });
                    }}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                      isSelected
                        ? 'bg-rose-50 border-rose-300 text-rose-900 font-semibold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {language === 'bn' ? sym.labelBn : sym.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Complications */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {language === 'bn' ? 'মাসিক জটিলতা বা শারীরিক অবস্থা' : 'Complications or Diagnosed Flags'}
            </label>
            <div className="space-y-2">
              {complicationsList.map((comp) => {
                const isSelected = (formData.complications || []).includes(comp.id);
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => {
                      let current = formData.complications || [];
                      if (comp.id === 'none') {
                        setFormData({ ...formData, complications: ['none'] });
                        return;
                      }
                      current = current.filter((c) => c !== 'none');
                      const updated = isSelected
                        ? current.filter((c) => c !== comp.id)
                        : [...current, comp.id];
                      setFormData({
                        ...formData,
                        complications: updated.length ? updated : ['none'],
                      });
                    }}
                    className={`w-full p-3 rounded-xl border text-left text-xs flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-purple-50 border-purple-300 text-purple-900 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{language === 'bn' ? comp.labelBn : comp.labelEn}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-purple-600" />}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card className="p-6 bg-white border-rose-100 space-y-4">
          <CardTitle>{language === 'bn' ? 'নোটিফিকেশন ও অ্যালার্ট সেটিংস' : 'Notification Preferences'}</CardTitle>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-sm font-semibold text-slate-800 block">
                {language === 'bn' ? 'আসন্ন পিরিয়ড অ্যালার্ট' : 'Upcoming Period Reminders'}
              </span>
              <span className="text-xs text-slate-500">
                {language === 'bn' ? 'পিরিয়ড শুরু হওয়ার পূর্বে নোটিফিকেশন দিন' : 'Notify me before my expected cycle begins'}
              </span>
            </div>
            <input
              type="checkbox"
              checked={formData.notificationsEnabled}
              onChange={(e) => setFormData({ ...formData, notificationsEnabled: e.target.checked })}
              className="w-5 h-5 accent-rose-500 rounded cursor-pointer"
            />
          </div>

          <Select
            label={language === 'bn' ? 'কত দিন আগে মনে করিয়ে দেওয়া হবে?' : 'Alert Days in Advance'}
            value={formData.reminderDaysBefore}
            onChange={(e) => setFormData({ ...formData, reminderDaysBefore: parseInt(e.target.value) || 2 })}
            options={[
              { label: '1 Day in Advance', value: 1 },
              { label: '2 Days in Advance (Recommended)', value: 2 },
              { label: '3 Days in Advance', value: 3 },
            ]}
          />
        </Card>
      )}

      {activeTab === 'data' && (
        <Card className="p-6 bg-white border-rose-100 space-y-5">
          <div>
            <CardTitle>{language === 'bn' ? 'লোকাল ডেটা ব্যবস্থাপনা' : 'Data Management & Backup'}</CardTitle>
            <CardDescription>
              {language === 'bn'
                ? 'আপনার ডেটা রপ্তানি করুন অথবা ডেমো অবস্থায় ফিরে যান।'
                : 'Manage, export, or reset your locally stored cycle information.'}
            </CardDescription>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Export Health Data</span>
              <p className="text-xs text-slate-500">
                Download a JSON backup of your cycle logs, mood history, and bookmarks.
              </p>
              <Button size="sm" variant="outline" onClick={handleExportData} leftIcon={<Download className="w-4 h-4" />}>
                Export to JSON
              </Button>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-2">
              <span className="text-xs font-bold text-rose-800 block">Reset Demo Data</span>
              <p className="text-xs text-slate-500">
                Restore the sample data for testing and demonstrations.
              </p>
              {confirmReset ? (
                <div className="flex gap-2">
                  <Button size="sm" variant="danger" onClick={handleResetDemo}>
                    Confirm Reset
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setConfirmReset(false)}>
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button size="sm" variant="soft" onClick={() => setConfirmReset(true)} leftIcon={<RotateCcw className="w-4 h-4" />}>
                  Reset Demo
                </Button>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            {confirmClear ? (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 space-y-2">
                <span className="text-xs font-bold text-red-800 block">
                  Clear All Stored Records?
                </span>
                <p className="text-xs text-red-600">
                  This will completely wipe your local cycle history from this browser.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="danger" onClick={handleClearAll}>
                    Yes, Clear Everything
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setConfirmClear(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setConfirmClear(true)}
                className="text-red-500 hover:text-red-600 hover:bg-red-50"
                leftIcon={<Trash2 className="w-4 h-4" />}
              >
                Clear All Local Data
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Save Button */}
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="outline" onClick={onBackToDashboard}>
          {language === 'bn' ? 'বাতিল' : 'Cancel'}
        </Button>
        <Button variant="primary" onClick={() => handleSave()}>
          {isSaved ? 'Saved!' : t('save')}
        </Button>
      </div>
    </div>
  );
};
