import React from 'react';
import { Globe, User, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { AppModule } from '../../types';

interface NavbarProps {
  activeModule: AppModule;
  setActiveModule: (module: AppModule) => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeModule,
  setActiveModule,
  onOpenProfile,
}) => {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="shrink-0 z-30 w-full glass-card border-b border-white/60 h-16 sm:h-20 flex items-center px-4 sm:px-8 justify-between gap-4 transition-all">
      {/* Zone 1: Brand Wordmark */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveModule('dashboard')}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-hidden"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-400 via-pink-400 to-purple-400 flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 group-hover:rotate-3 transition-transform">
            🌸
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-rose-900 to-purple-900 bg-clip-text text-transparent">
                {t('appName')}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-100/70 px-2 py-0.5 rounded-full border border-rose-200/50 shadow-2xs">
                {t('appBadge')}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 hidden sm:block">Women's Health & Wellness</p>
          </div>
        </button>
      </div>

      {/* Zone 2: Primary Quick Links (Desktop) */}
      <nav className="hidden lg:flex items-center gap-2 text-xs sm:text-sm font-medium p-1 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 shadow-2xs">
        {[
          { id: 'dashboard', label: t('navDashboard') },
          { id: 'tracker', label: t('navTracker') },
          { id: 'mood', label: t('navMood') },
          { id: 'diet', label: t('navDiet') },
          { id: 'education', label: t('navEducation') },
        ].map((tab) => {
          const isActive = activeModule === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveModule(tab.id as AppModule)}
              className={`px-3.5 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer text-xs font-semibold ${
                isActive
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xs scale-102'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-rose-50/50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Actions (Language Switch & Profile) */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Language Switcher */}
        <button
          onClick={toggleLanguage}
          aria-label="Toggle language between English and Bangla"
          className="flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-2xl border border-pink-200/70 hover:border-pink-300 text-xs sm:text-sm font-bold text-rose-700 bg-white/90 hover:bg-pink-50/50 shadow-2xs transition-all cursor-pointer active:scale-95"
        >
          <Globe className="w-4 h-4 text-pink-500 shrink-0" />
          <span>{language === 'en' ? 'বাংলা' : 'English'}</span>
        </button>

        {/* Profile Button with cute avatar ring */}
        <button
          onClick={onOpenProfile}
          aria-label="Open profile and settings"
          className="flex items-center gap-2 px-3.5 py-1.5 min-h-[40px] rounded-2xl bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 hover:from-rose-500 hover:to-purple-500 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer active:scale-95"
        >
          <User className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Profile</span>
        </button>
      </div>
    </header>
  );
};
