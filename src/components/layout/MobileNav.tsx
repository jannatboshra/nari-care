import React, { useState } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  Smile,
  UtensilsCrossed,
  MoreHorizontal,
  HeartHandshake,
  Stethoscope,
  BookOpenCheck,
  Settings,
  X,
} from 'lucide-react';
import { AppModule } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface MobileNavProps {
  activeModule: AppModule;
  setActiveModule: (module: AppModule) => void;
  onOpenProfile: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activeModule,
  setActiveModule,
  onOpenProfile,
}) => {
  const { t } = useLanguage();
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const mainTabs: { id: AppModule; labelKey: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', labelKey: 'navDashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'tracker', labelKey: 'navTracker', icon: <CalendarDays className="w-5 h-5" /> },
    { id: 'mood', labelKey: 'navMood', icon: <Smile className="w-5 h-5" /> },
    { id: 'diet', labelKey: 'navDiet', icon: <UtensilsCrossed className="w-5 h-5" /> },
  ];

  const secondaryTabs: { id: AppModule; labelKey: string; icon: React.ReactNode }[] = [
    { id: 'pain', labelKey: 'navPain', icon: <HeartHandshake className="w-5 h-5 text-pink-500" /> },
    { id: 'disorders', labelKey: 'navDisorders', icon: <Stethoscope className="w-5 h-5 text-purple-500" /> },
    { id: 'education', labelKey: 'navEducation', icon: <BookOpenCheck className="w-5 h-5 text-indigo-500" /> },
    { id: 'settings', labelKey: 'navSettings', icon: <Settings className="w-5 h-5 text-slate-500" /> },
  ];

  return (
    <>
      {/* "More" Drawer for Mobile */}
      {isMoreMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex flex-col justify-end md:hidden"
          onClick={() => setIsMoreMenuOpen(false)}
        >
          <div
            className="bg-white rounded-t-3xl p-5 border-t border-rose-100 shadow-xl max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-slate-800">All Modules · সকল মডিউল</h3>
              <button
                onClick={() => setIsMoreMenuOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {secondaryTabs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveModule(item.id);
                    setIsMoreMenuOpen(false);
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all ${
                    activeModule === item.id
                      ? 'bg-rose-50 border-rose-200 text-rose-700 font-semibold'
                      : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="mb-2 p-2 rounded-xl bg-white shadow-2xs">{item.icon}</div>
                  <span className="text-xs font-medium">{t(item.labelKey as any)}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setIsMoreMenuOpen(false);
                onOpenProfile();
              }}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 text-white font-medium text-sm flex items-center justify-center gap-2"
            >
              <span>Manage Profile & Settings</span>
            </button>
          </div>
        </div>
      )}

      {/* Bottom Sticky Tab Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 glass-card border-t border-white/70 md:hidden h-16 px-3 flex items-center justify-around safe-area-pb"
      >
        {mainTabs.map((tab) => {
          const isActive = activeModule === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveModule(tab.id)}
              className={`flex-1 min-h-[48px] flex flex-col items-center justify-center text-[10px] font-bold transition-all cursor-pointer ${
                isActive ? 'text-rose-600 scale-105' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-2xs' : ''}`}>
                {tab.icon}
              </span>
              <span className="truncate max-w-[64px] mt-0.5">{t(tab.labelKey as any)}</span>
            </button>
          );
        })}

        {/* More Button */}
        <button
          onClick={() => setIsMoreMenuOpen(true)}
          className={`flex-1 min-h-[48px] flex flex-col items-center justify-center text-[10px] font-bold transition-all cursor-pointer ${
            ['pain', 'disorders', 'education', 'settings'].includes(activeModule)
              ? 'text-rose-600 scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <span className="p-1.5 rounded-xl">
            <MoreHorizontal className="w-5 h-5" />
          </span>
          <span className="mt-0.5">More</span>
        </button>
      </nav>
    </>
  );
};
