import React from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  Smile,
  HeartHandshake,
  UtensilsCrossed,
  Stethoscope,
  BookOpenCheck,
  Settings,
  Sparkles,
  Heart,
  Droplets,
} from 'lucide-react';
import { AppModule } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { storageService } from '../../services/storageService';
import { calculateCycleMetrics } from '../../services/cycleCalculator';

interface SidebarProps {
  activeModule: AppModule;
  setActiveModule: (module: AppModule) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeModule, setActiveModule }) => {
  const { t, formatNumber, language } = useLanguage();
  const profile = storageService.getData().profile;
  const cycleMetrics = calculateCycleMetrics(
    profile.lastPeriodStart,
    profile.cycleLength,
    profile.periodDuration
  );

  const navItems: { id: AppModule; labelKey: string; icon: React.ReactNode; color: string }[] = [
    {
      id: 'dashboard',
      labelKey: 'navDashboard',
      icon: <LayoutDashboard className="w-5 h-5 text-rose-500" />,
      color: 'bg-rose-50',
    },
    {
      id: 'tracker',
      labelKey: 'navTracker',
      icon: <CalendarDays className="w-5 h-5 text-pink-500" />,
      color: 'bg-pink-50',
    },
    {
      id: 'mood',
      labelKey: 'navMood',
      icon: <Smile className="w-5 h-5 text-amber-500" />,
      color: 'bg-amber-50',
    },
    {
      id: 'pain',
      labelKey: 'navPain',
      icon: <HeartHandshake className="w-5 h-5 text-rose-400" />,
      color: 'bg-rose-50',
    },
    {
      id: 'diet',
      labelKey: 'navDiet',
      icon: <UtensilsCrossed className="w-5 h-5 text-teal-500" />,
      color: 'bg-teal-50',
    },
    {
      id: 'disorders',
      labelKey: 'navDisorders',
      icon: <Stethoscope className="w-5 h-5 text-purple-500" />,
      color: 'bg-purple-50',
    },
    {
      id: 'education',
      labelKey: 'navEducation',
      icon: <BookOpenCheck className="w-5 h-5 text-indigo-500" />,
      color: 'bg-indigo-50',
    },
    {
      id: 'settings',
      labelKey: 'navSettings',
      icon: <Settings className="w-5 h-5 text-slate-500" />,
      color: 'bg-slate-100',
    },
  ];

  return (
    <aside className="w-64 lg:w-72 shrink-0 bg-white/95 backdrop-blur-md border-r border-rose-100/80 p-5 hidden md:flex flex-col justify-between h-full overflow-y-auto shadow-2xs z-20 select-none">
      <div className="space-y-3">
        <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-400 flex items-center justify-between">
          <span>{language === 'bn' ? 'মেনু ও মডিউল' : 'Platform Modules'}</span>
          <span>✨</span>
        </div>

        <nav className="space-y-1.5" aria-label="Main Modules Navigation">
          {navItems.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveModule(item.id)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-100/90 via-pink-100/80 to-purple-100/70 text-rose-900 shadow-2xs border border-rose-200/70 scale-[1.01]'
                    : 'text-slate-600 hover:text-rose-700 hover:bg-rose-50/50'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform ${
                    isActive
                      ? 'bg-white shadow-2xs scale-105'
                      : 'bg-white/80 border border-slate-100'
                  }`}
                >
                  {item.icon}
                </div>
                <span className="truncate">{t(item.labelKey as any)}</span>
                {isActive && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-rose-500 shadow-xs" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Proportioned Bottom Widget for Cycle Status */}
      <div className="pt-4 border-t border-rose-100/70 space-y-3">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-pink-50 via-rose-50/70 to-purple-50/60 border border-rose-100/80 shadow-2xs space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-rose-900">
            <span className="flex items-center gap-1.5">
              <span>🌸</span>
              <span>{language === 'bn' ? 'সাইকেল দিন' : 'Current Status'}</span>
            </span>
            <span className="text-[11px] font-mono text-rose-600 bg-white/90 px-2 py-0.5 rounded-full border border-rose-200/60">
              {language === 'bn'
                ? `দিন ${formatNumber(cycleMetrics.currentCycleDay)}`
                : `Day ${cycleMetrics.currentCycleDay}`}
            </span>
          </div>

          <p className="text-[11px] text-slate-500 leading-tight">
            {language === 'bn'
              ? 'নিজের প্রতি সবসময় যত্নশীল ও সদয় থাকুন।'
              : 'Be kind and gentle with yourself today.'}
          </p>
        </div>

        <div className="px-2 flex items-center justify-between text-[11px] text-slate-400">
          <span>NariCare BD · 2026</span>
          <span className="text-teal-600 font-semibold flex items-center gap-1">
            <Droplets className="w-3 h-3" />
            <span>Local Storage</span>
          </span>
        </div>
      </div>
    </aside>
  );
};
