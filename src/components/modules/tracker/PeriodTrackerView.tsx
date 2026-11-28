import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Edit2,
  Sparkles,
  Droplets,
  Heart,
  AlertCircle,
  Bell,
  Clock,
  CheckCircle2,
  Shield,
  Info,
  CalendarCheck,
} from 'lucide-react';
import { Card } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Modal } from '../../common/Modal';
import { Input, Select } from '../../common/Input';
import { StorageData, PeriodRecord, UserProfile } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';
import {
  calculateCycleMetrics,
  getDayStatus,
  formatDateIso,
  addDays,
} from '../../../services/cycleCalculator';
import { storageService } from '../../../services/storageService';
import { NativeAdCard } from '../../common/NativeAdCard';

interface PeriodTrackerViewProps {
  data: StorageData;
  onOpenProfile: () => void;
  onBackToDashboard: () => void;
}

export const PeriodTrackerView: React.FC<PeriodTrackerViewProps> = ({
  data,
  onOpenProfile,
  onBackToDashboard,
}) => {
  const { t, formatNumber, language } = useLanguage();
  const profile = data.profile;
  const cycleMetrics = calculateCycleMetrics(
    profile.lastPeriodStart,
    profile.cycleLength,
    profile.periodDuration
  );

  // Calendar Month State
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
  const [selectedDayIso, setSelectedDayIso] = useState<string>(() => formatDateIso(new Date()));

  // Record Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<PeriodRecord | null>(null);
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null);

  // New Record Form State
  const [formStartDate, setFormStartDate] = useState(formatDateIso(new Date()));
  const [formEndDate, setFormEndDate] = useState(formatDateIso(addDays(new Date(), 4)));
  const [formFlow, setFormFlow] = useState<'light' | 'medium' | 'heavy' | 'spotting'>('medium');
  const [formNotes, setFormNotes] = useState('');

  // Reminders State
  const [notificationsEnabled, setNotificationsEnabled] = useState(profile.notificationsEnabled ?? true);
  const [reminderDays, setReminderDays] = useState(profile.reminderDaysBefore ?? 2);
  const [reminderSavedToast, setReminderSavedToast] = useState(false);

  // Calendar Math
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-indexed

  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonthDays = new Date(year, month, 0).getDate();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleResetToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDayIso(formatDateIso(today));
  };

  // Selected Day Inspection
  const selectedDayStatus = getDayStatus(selectedDayIso, data.periodRecords, profile);

  // Handlers for Record Management
  const handleOpenAddModal = (defaultDate?: string) => {
    const start = defaultDate || formatDateIso(new Date());
    setFormStartDate(start);
    setFormEndDate(formatDateIso(addDays(new Date(start), (profile.periodDuration || 5) - 1)));
    setFormFlow('medium');
    setFormNotes('');
    setEditingRecord(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (rec: PeriodRecord) => {
    setEditingRecord(rec);
    setFormStartDate(rec.startDate);
    setFormEndDate(rec.endDate || rec.startDate);
    setFormFlow(rec.flow);
    setFormNotes(rec.notes || '');
    setIsAddModalOpen(true);
  };

  const handleSaveRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRecord) {
      // Edit record
      const updatedRecords = data.periodRecords.map((r) =>
        r.id === editingRecord.id
          ? {
              ...r,
              startDate: formStartDate,
              endDate: formEndDate,
              flow: formFlow,
              notes: formNotes,
            }
          : r
      );
      // Sort newest first
      updatedRecords.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
      storageService.updateProfile({ lastPeriodStart: updatedRecords[0].startDate });
      // Update disk
      const currentData = storageService.getData();
      localStorage.setItem(
        'naricare_app_data_v1',
        JSON.stringify({ ...currentData, periodRecords: updatedRecords })
      );
      window.location.reload(); // re-sync cache
    } else {
      // Add record
      storageService.addPeriodRecord({
        startDate: formStartDate,
        endDate: formEndDate,
        flow: formFlow,
        notes: formNotes,
      });
    }

    setIsAddModalOpen(false);
  };

  const handleDeleteRecord = (id: string) => {
    storageService.deletePeriodRecord(id);
    setRecordToDelete(null);
  };

  const handleSaveReminders = () => {
    storageService.updateProfile({
      notificationsEnabled,
      reminderDaysBefore: reminderDays,
    });
    setReminderSavedToast(true);
    setTimeout(() => setReminderSavedToast(false), 2000);
  };

  const monthNames = [
    { en: 'January', bn: 'জানুয়ারি' },
    { en: 'February', bn: 'ফেব্রুয়ারি' },
    { en: 'March', bn: 'মার্চ' },
    { en: 'April', bn: 'এপ্রিল' },
    { en: 'May', bn: 'মে' },
    { en: 'June', bn: 'জুন' },
    { en: 'July', bn: 'জুলাই' },
    { en: 'August', bn: 'আগস্ট' },
    { en: 'September', bn: 'সেপ্টেম্বর' },
    { en: 'October', bn: 'অক্টোবর' },
    { en: 'November', bn: 'নভেম্বর' },
    { en: 'December', bn: 'ডিসেম্বর' },
  ];

  const currentMonthLabel = language === 'bn' ? monthNames[month].bn : monthNames[month].en;

  const weekdays = [
    { en: 'Sun', bn: 'রবি' },
    { en: 'Mon', bn: 'সোম' },
    { en: 'Tue', bn: 'মঙ্গল' },
    { en: 'Wed', bn: 'বুধ' },
    { en: 'Thu', bn: 'বৃহ' },
    { en: 'Fri', bn: 'শুক্র' },
    { en: 'Sat', bn: 'শনি' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 1. TOP HEADER & CYCLE STATS BANNER */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 border border-white/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100 flex items-center gap-1.5 shadow-2xs">
              <CalendarCheck className="w-3.5 h-3.5 text-rose-500" />
              <span>Module 1 · Period Tracker</span>
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-xs font-medium text-slate-500">
              {profile.isRegular ? 'Regular (নিয়মিত)' : 'Irregular (অনিয়মিত)'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {language === 'bn' ? 'ইন্টারঅ্যাক্টিভ পিরিয়ড ট্র্যাকার ও ক্যালেন্ডার' : 'Menstrual Cycle Calendar & Predictions'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {language === 'bn'
              ? 'অতীত রক্তক্ষরণের দিনসমূহ, সম্ভাব্য আগামী পিরিয়ড ও গর্ভধারণের উপযোগী সময় পর্যবেক্ষণ করুন।'
              : 'Interactive month-by-month calendar tracking recorded periods, predicted cycles, and fertile phases.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button
            variant="primary"
            size="md"
            onClick={() => handleOpenAddModal()}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            {language === 'bn' ? 'নতুন পিরিয়ড যোগ করুন' : 'Log Period'}
          </Button>
          <Button
            variant="outline"
            size="md"
            onClick={onOpenProfile}
          >
            {language === 'bn' ? 'সাইকেল দৈর্ঘ্য পরিবর্তন' : 'Cycle Settings'}
          </Button>
        </div>
      </div>

      {/* 2. STATS PODS: 4 KEY METRICS (CUTE CANDY CARDS) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Current Cycle Day */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-rose-100/90 to-pink-50/80 border border-white shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-rose-900">
              {language === 'bn' ? 'বর্তমান সাইকেল দিন' : 'Current Cycle Day'}
            </span>
            <span className="text-base">🌸</span>
          </div>
          <h3 className="text-2xl font-black text-rose-700 tracking-tight font-sans">
            {language === 'bn' ? `দিন ${formatNumber(cycleMetrics.currentCycleDay)}` : `Day ${cycleMetrics.currentCycleDay}`}
          </h3>
          <span className="text-[11px] font-semibold text-rose-600 mt-1 block capitalize">
            {cycleMetrics.currentPhase} Phase
          </span>
        </div>

        {/* Metric 2: Next Period */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-sky-100/90 to-blue-50/80 border border-white shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-sky-900">
              {language === 'bn' ? 'পরবর্তী পিরিয়ড' : 'Next Period'}
            </span>
            <span className="text-base">📅</span>
          </div>
          <h3 className="text-2xl font-black text-sky-800 tracking-tight font-sans">
            {language === 'bn'
              ? `${formatNumber(cycleMetrics.daysUntilNextPeriod)} দিন পর`
              : `In ${cycleMetrics.daysUntilNextPeriod} days`}
          </h3>
          <span className="text-[11px] font-mono text-sky-700 mt-1 block">
            {cycleMetrics.nextPeriodDate}
          </span>
        </div>

        {/* Metric 3: Fertile Window */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-100/90 to-indigo-50/80 border border-white shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-purple-900">
              {language === 'bn' ? 'উর্বর সময়কাল' : 'Fertile Window'}
            </span>
            <span className="text-base">✨</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-purple-800 tracking-tight font-sans">
            {cycleMetrics.currentPhase === 'ovulation' ? 'Active Window' : 'Estimated'}
          </h3>
          <span className="text-[11px] font-mono text-purple-700 mt-1 block">
            {cycleMetrics.fertileWindowStart} to {cycleMetrics.fertileWindowEnd}
          </span>
        </div>

        {/* Metric 4: Estimated Ovulation */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-100/90 to-orange-50/80 border border-white shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-amber-900">
              {language === 'bn' ? 'সম্ভাব্য ওভুলেশন' : 'Ovulation Day'}
            </span>
            <span className="text-base">☀️</span>
          </div>
          <h3 className="text-2xl font-black text-amber-800 tracking-tight font-sans font-mono">
            {new Date(cycleMetrics.ovulationDate).toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US', {
              month: 'short',
              day: 'numeric',
            })}
          </h3>
          <span className="text-[11px] font-semibold text-amber-700 mt-1 block">
            Peak Fertility Chance
          </span>
        </div>
      </div>

      {/* 3. MAIN SECTION: MONTHLY INTERACTIVE CALENDAR & DAY INSPECTOR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Calendar View (8 Cols) */}
        <div className="lg:col-span-8 glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
          {/* Calendar Month Navigation Header */}
          <div className="flex items-center justify-between pb-3 border-b border-rose-100/60">
            <div className="flex items-center gap-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight">
                {currentMonthLabel} {formatNumber(year)}
              </h2>
              <button
                onClick={handleResetToToday}
                className="text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-full border border-rose-200 transition-colors cursor-pointer"
              >
                {language === 'bn' ? 'আজকের দিনে যান' : 'Go to Today'}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrevMonth}
                aria-label="Previous month"
                className="w-9 h-9 rounded-2xl bg-white/90 hover:bg-white border border-pink-200/80 flex items-center justify-center text-slate-700 hover:text-rose-600 shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMonth}
                aria-label="Next month"
                className="w-9 h-9 rounded-2xl bg-white/90 hover:bg-white border border-pink-200/80 flex items-center justify-center text-slate-700 hover:text-rose-600 shadow-2xs transition-all cursor-pointer active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Labels Header */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 py-1">
            {weekdays.map((w, idx) => (
              <span key={idx} className={idx === 5 || idx === 6 ? 'text-rose-400' : ''}>
                {language === 'bn' ? w.bn : w.en}
              </span>
            ))}
          </div>

          {/* Monthly Calendar Grid Cells */}
          <div className="grid grid-cols-7 gap-2">
            {/* Previous Month Inactive Leading Cells */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => {
              const dayNum = prevMonthDays - firstDayOfMonth + i + 1;
              return (
                <div
                  key={`prev-${i}`}
                  className="min-h-[56px] sm:min-h-[64px] rounded-2xl p-1.5 bg-slate-50/40 text-slate-300 flex flex-col items-center justify-start select-none"
                >
                  <span className="text-xs font-medium font-mono">{dayNum}</span>
                </div>
              );
            })}

            {/* Current Month Active Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const dayNum = i + 1;
              const dateObj = new Date(year, month, dayNum);
              const dateIso = formatDateIso(dateObj);
              const status = getDayStatus(dateIso, data.periodRecords, profile);

              const isToday = dateIso === formatDateIso(new Date());
              const isSelected = dateIso === selectedDayIso;

              return (
                <button
                  key={`day-${dayNum}`}
                  onClick={() => setSelectedDayIso(dateIso)}
                  className={`min-h-[56px] sm:min-h-[64px] rounded-2xl p-1.5 text-center transition-all cursor-pointer flex flex-col items-center justify-between relative group ${
                    isSelected
                      ? 'ring-2 ring-rose-500 shadow-sm scale-102 z-10'
                      : 'hover:border-rose-300 hover:shadow-2xs'
                  } ${
                    status.isRecordedPeriod
                      ? 'bg-gradient-to-b from-pink-400 to-rose-500 text-white font-bold shadow-xs'
                      : status.isPredictedPeriod
                      ? 'bg-pink-50 text-pink-700 border-2 border-dashed border-pink-300 font-bold'
                      : status.isOvulation
                      ? 'bg-gradient-to-b from-purple-400 to-indigo-500 text-white font-bold shadow-xs'
                      : status.isFertile
                      ? 'bg-purple-50 text-purple-800 border border-purple-200/70 font-semibold'
                      : 'bg-white/80 border border-slate-100 text-slate-700 hover:bg-white'
                  }`}
                >
                  {/* Day Number */}
                  <div className="flex items-center justify-between w-full px-1">
                    <span
                      className={`text-xs font-bold font-mono ${
                        status.isRecordedPeriod || status.isOvulation ? 'text-white' : ''
                      }`}
                    >
                      {formatNumber(dayNum)}
                    </span>
                    {isToday && (
                      <span className="w-2 h-2 rounded-full bg-rose-400 ring-2 ring-white shadow-2xs" title="Today" />
                    )}
                  </div>

                  {/* Icon Indicator Badge */}
                  <div className="my-auto">
                    {status.isRecordedPeriod && (
                      <span className="text-xs">🩸</span>
                    )}
                    {status.isPredictedPeriod && (
                      <span className="text-[10px] uppercase font-mono tracking-tight opacity-90">
                        {language === 'bn' ? 'সম্ভাব্য' : 'Pred'}
                      </span>
                    )}
                    {status.isOvulation && (
                      <span className="text-xs">✨</span>
                    )}
                    {status.isFertile && !status.isOvulation && (
                      <span className="text-[11px]">💜</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Color-Coded Legend Bar */}
          <div className="pt-4 border-t border-rose-100/60 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-lg bg-gradient-to-b from-pink-400 to-rose-500 shadow-2xs" />
              <span>{language === 'bn' ? 'রেকর্ডকৃত মাসিক (Recorded)' : 'Recorded Period'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-lg bg-pink-100 border-2 border-dashed border-pink-300" />
              <span>{language === 'bn' ? 'সম্ভাব্য মাসিক (Predicted)' : 'Predicted Period'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-lg bg-purple-500 shadow-2xs" />
              <span>{language === 'bn' ? 'ওভুলেশন দিন (Ovulation)' : 'Ovulation Day'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-lg bg-purple-100 border border-purple-200" />
              <span>{language === 'bn' ? 'উর্বর সময় (Fertile)' : 'Fertile Window'}</span>
            </div>
          </div>
        </div>

        {/* Day Inspector & Quick Action Card (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-rose-100/60">
              <div className="flex items-center gap-2">
                <span className="text-lg">🔍</span>
                <h3 className="text-base font-bold text-slate-800">
                  {language === 'bn' ? 'তারিখ বিবরণী' : 'Day Inspector'}
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                {selectedDayIso}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              {/* Status Pill */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                <span className="text-slate-400 block text-[11px]">Cycle Status</span>
                <div className="flex items-center gap-2">
                  {selectedDayStatus.isRecordedPeriod && (
                    <Badge variant="rose">Recorded Period (রক্তক্ষরণ)</Badge>
                  )}
                  {selectedDayStatus.isPredictedPeriod && (
                    <Badge variant="rose">Predicted Period (সম্ভাব্য মাসিক)</Badge>
                  )}
                  {selectedDayStatus.isOvulation && (
                    <Badge variant="purple">Peak Ovulation Day (ওভুলেশন)</Badge>
                  )}
                  {selectedDayStatus.isFertile && !selectedDayStatus.isOvulation && (
                    <Badge variant="purple">Fertile Window (উর্বর সময়)</Badge>
                  )}
                  {!selectedDayStatus.isRecordedPeriod &&
                    !selectedDayStatus.isPredictedPeriod &&
                    !selectedDayStatus.isFertile && (
                      <Badge variant="neutral">Normal Cycle Day</Badge>
                    )}
                </div>
              </div>

              {/* Cycle Phase & Advice */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-2xs space-y-1">
                <span className="text-slate-400 block text-[11px]">Cycle Phase:</span>
                <span className="text-sm font-bold text-slate-800 capitalize">
                  {selectedDayStatus.phase} Phase
                </span>
                <p className="text-[11px] text-slate-500 leading-normal pt-1">
                  {selectedDayStatus.phase === 'menstrual' &&
                    'Nourish with warm iron-rich dal and sip ginger tea.'}
                  {selectedDayStatus.phase === 'follicular' &&
                    'Rising energy level. Great time for exercise and productivity.'}
                  {selectedDayStatus.phase === 'ovulation' &&
                    'Peak vitality and hydration focus. Eat cucumber and yogurt.'}
                  {selectedDayStatus.phase === 'luteal' &&
                    'Take relaxing walks and eat magnesium foods (ripe banana/khichuri).'}
                </p>
              </div>

              {/* Recorded Details if exists */}
              {selectedDayStatus.isRecordedPeriod && (
                <div className="p-3.5 rounded-2xl bg-pink-50 border border-pink-100 text-pink-900 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Logged Flow:</span>
                    <span className="capitalize font-semibold">{selectedDayStatus.flow || 'Medium'}</span>
                  </div>
                  {selectedDayStatus.notes && (
                    <p className="text-[11px] text-pink-700 italic">"{selectedDayStatus.notes}"</p>
                  )}
                </div>
              )}
            </div>

            {/* Quick Actions for this Day */}
            <div className="pt-2 space-y-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleOpenAddModal(selectedDayIso)}
                className="w-full"
                leftIcon={<Plus className="w-4 h-4" />}
              >
                {selectedDayStatus.isRecordedPeriod
                  ? language === 'bn' ? 'এই দিনের রেকর্ড পরিবর্তন' : 'Edit Period on this Day'
                  : language === 'bn' ? 'এই দিনে পিরিয়ড লগ করুন' : 'Log Period on this Day'}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleResetToToday}
                className="w-full text-slate-600"
              >
                {language === 'bn' ? 'আজকের তারিখে ফিরে যান' : 'Jump to Today'}
              </Button>
            </div>
          </div>

          {/* Medical Responsibility Disclaimer */}
          <div className="p-4 rounded-3xl bg-teal-50/70 border border-teal-200/60 text-xs text-teal-900 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              <strong>Medical Note:</strong> Cycle predictions are scientific estimates based on past dates. Stress, illness, and diet can naturally shift timing. Never use as guaranteed contraception.
            </p>
          </div>
        </div>
      </div>

      {/* IN-FEED SPONSORED PLACEMENT (Non-intrusive, scrolls with page) */}
      <NativeAdCard placement="tracker" />

      {/* 4. PERIOD RECORD MANAGEMENT & CYCLE HISTORY */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rose-100/60">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-rose-500" />
              <h2 className="text-base sm:text-lg font-bold text-slate-800">
                {language === 'bn' ? 'পূর্ববর্তী পিরিয়ড ইতিহাস ও ব্যবস্থাপনা' : 'Period History & Record Management'}
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              {language === 'bn'
                ? 'আপনার সংরক্ষিত অতীতের সব রেকর্ড সম্পাদনা বা মুছে ফেলুন।'
                : 'Review, modify, or delete previously recorded cycles.'}
            </p>
          </div>

          <Button
            variant="soft"
            size="sm"
            onClick={() => handleOpenAddModal()}
            leftIcon={<Plus className="w-4 h-4 text-rose-600" />}
          >
            {language === 'bn' ? 'নতুন রেকর্ড যোগ' : 'Add Past Period'}
          </Button>
        </div>

        {/* History Table / Cards */}
        {data.periodRecords.length === 0 ? (
          <div className="text-center py-8 space-y-2">
            <span className="text-3xl">🌸</span>
            <p className="text-sm font-semibold text-slate-700">No period records found</p>
            <p className="text-xs text-slate-400">Click "Add Past Period" to record your first cycle.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {data.periodRecords.map((rec, idx) => {
              const startObj = new Date(rec.startDate);
              const endObj = rec.endDate ? new Date(rec.endDate) : startObj;
              const durationDays = Math.max(
                1,
                Math.round((endObj.getTime() - startObj.getTime()) / (1000 * 60 * 60 * 24)) + 1
              );

              return (
                <div
                  key={rec.id}
                  className="p-4 rounded-2xl bg-white/90 border border-slate-100 hover:border-rose-200 transition-all shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-slate-800 font-mono">
                        {rec.startDate} {rec.endDate ? `to ${rec.endDate}` : ''}
                      </span>
                      <Badge variant="rose">{formatNumber(durationDays)} Days</Badge>
                      <Badge variant="neutral">Flow: {rec.flow}</Badge>
                      {idx === 0 && <Badge variant="teal">Most Recent</Badge>}
                    </div>

                    {rec.notes && (
                      <p className="text-xs text-slate-500 italic">
                        "{rec.notes}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenEditModal(rec)}
                      leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                    >
                      {language === 'bn' ? 'সম্পাদনা' : 'Edit'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setRecordToDelete(rec.id)}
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

      {/* 5. REMINDERS & NOTIFICATION PREFERENCES CARD */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-rose-100/60">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-rose-500" />
            <h2 className="text-base sm:text-lg font-bold text-slate-800">
              {language === 'bn' ? 'পিরিয়ড রিমাইন্ডার সেটিংস' : 'Upcoming Period Reminders'}
            </h2>
          </div>
          {reminderSavedToast && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Saved! · সংরক্ষিত
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-100 space-y-2 flex items-center justify-between">
            <div>
              <span className="text-xs sm:text-sm font-semibold text-slate-800 block">
                {language === 'bn' ? 'পিরিয়ড শুরুর অ্যালার্ট চালু রাখুন' : 'Enable Upcoming Period Alerts'}
              </span>
              <span className="text-xs text-slate-400">
                {language === 'bn' ? 'পিরিয়ড শুরু হওয়ার পূর্বে নোটিফিকেশন দিন' : 'Notify me before my expected bleed day'}
              </span>
            </div>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="w-5 h-5 accent-rose-500 rounded cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-100 space-y-2">
            <Select
              label={language === 'bn' ? 'কত দিন পূর্বে মনে করিয়ে দেওয়া হবে?' : 'Alert Days in Advance'}
              value={reminderDays}
              onChange={(e) => setReminderDays(parseInt(e.target.value) || 2)}
              options={[
                { label: '1 Day in Advance', value: 1 },
                { label: '2 Days in Advance (Recommended)', value: 2 },
                { label: '3 Days in Advance', value: 3 },
              ]}
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button variant="primary" size="sm" onClick={handleSaveReminders}>
            {language === 'bn' ? 'রিমাইন্ডার সংরক্ষণ করুন' : 'Save Reminder Settings'}
          </Button>
        </div>
      </div>

      {/* ADD / EDIT PERIOD MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={
          editingRecord
            ? language === 'bn' ? 'পিরিয়ড রেকর্ড সম্পাদনা' : 'Edit Period Record'
            : language === 'bn' ? 'নতুন পিরিয়ড রেকর্ড যোগ' : 'Log Period Record'
        }
        description="Enter the dates and bleeding flow intensity to calibrate cycle predictions."
      >
        <form onSubmit={handleSaveRecord} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              type="date"
              label={language === 'bn' ? 'শুরুর তারিখ' : 'Period Start Date'}
              value={formStartDate}
              onChange={(e) => setFormStartDate(e.target.value)}
              required
            />
            <Input
              type="date"
              label={language === 'bn' ? 'শেষের তারিখ' : 'Period End Date'}
              value={formEndDate}
              onChange={(e) => setFormEndDate(e.target.value)}
              required
            />
          </div>

          <Select
            label={language === 'bn' ? 'রক্তক্ষরণের মাত্রা (Flow)' : 'Flow Intensity'}
            value={formFlow}
            onChange={(e) => setFormFlow(e.target.value as any)}
            options={[
              { label: 'Light (হালকা)', value: 'light' },
              { label: 'Medium / Normal (মাঝারি)', value: 'medium' },
              { label: 'Heavy (ভারী)', value: 'heavy' },
              { label: 'Spotting (সামান্য ফোঁটা)', value: 'spotting' },
            ]}
          />

          <Input
            label={language === 'bn' ? 'লক্ষণ বা নোট (ঐচ্ছিক)' : 'Notes / Symptoms (Optional)'}
            placeholder="e.g. slight cramps on day 1, used hot compress"
            value={formNotes}
            onChange={(e) => setFormNotes(e.target.value)}
          />

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>
              {t('cancel')}
            </Button>
            <Button type="submit" variant="primary">
              {editingRecord ? t('save') : 'Save Record'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* DELETE CONFIRMATION MODAL */}
      <Modal
        isOpen={!!recordToDelete}
        onClose={() => setRecordToDelete(null)}
        title="Delete Period Record?"
        description="Are you sure you want to delete this recorded cycle entry? Predictions will recalibrate based on previous logs."
      >
        <div className="space-y-4">
          <p className="text-xs text-red-600">
            This action removes the record from your browser local storage.
          </p>
          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
            <Button variant="outline" onClick={() => setRecordToDelete(null)}>
              {t('cancel')}
            </Button>
            <Button
              variant="danger"
              onClick={() => recordToDelete && handleDeleteRecord(recordToDelete)}
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
