import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Calendar,
  Smile,
  HeartHandshake,
  UtensilsCrossed,
  Stethoscope,
  BookOpenCheck,
  Palette,
} from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './components/modules/dashboard/DashboardView';
import { SettingsView } from './components/modules/settings/SettingsView';
import { PeriodTrackerView } from './components/modules/tracker/PeriodTrackerView';
import { MoodTrackerView } from './components/modules/mood/MoodTrackerView';
import { PainManagementView } from './components/modules/pain/PainManagementView';
import { DietPlannerView } from './components/modules/diet/DietPlannerView';
import { DisordersGuideView } from './components/modules/disorders/DisordersGuideView';
import { EducationView } from './components/modules/education/EducationView';
import { ModulePlaceholder } from './components/modules/common/ModulePlaceholder';
import { ProfileModal } from './components/common/ProfileModal';
import { SignUpOnboardingModal } from './components/onboarding/SignUpOnboardingModal';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './components/common/Card';
import { Tabs } from './components/common/Tabs';
import { Button } from './components/common/Button';
import { Input, Select } from './components/common/Input';
import { Modal } from './components/common/Modal';
import { AppModule, StorageData, UserProfile } from './types';
import { storageService } from './services/storageService';

function MainApp() {
  const { language } = useLanguage();
  const [data, setData] = useState<StorageData>(storageService.getData());
  const [activeModule, setActiveModule] = useState<AppModule>('dashboard');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [showSandbox, setShowSandbox] = useState(false);

  // Sandbox state
  const [designTab, setDesignTab] = useState<'overview' | 'components' | 'colors' | 'typography'>('overview');
  const [testButtonLoading, setTestButtonLoading] = useState(false);
  const [testInputValue, setTestInputValue] = useState('');
  const [testModalOpen, setTestModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = storageService.subscribe((newData) => {
      setData(newData);
    });

    const raw = localStorage.getItem('naricare_onboarded_flag');
    if (!raw && !storageService.getData().profile.hasCompletedOnboarding) {
      setIsOnboardingOpen(true);
    }

    return unsubscribe;
  }, []);

  const profile = data.profile;

  const handleProfileUpdated = (updated: UserProfile) => {
    setData((prev) => ({ ...prev, profile: updated }));
  };

  const handleOnboardingCompleted = (updated: UserProfile) => {
    try {
      localStorage.setItem('naricare_onboarded_flag', 'true');
    } catch {
      // ignore
    }
    setData((prev) => ({ ...prev, profile: updated }));
  };

  return (
    <AppShell
      activeModule={activeModule}
      setActiveModule={setActiveModule}
      onOpenProfile={() => setIsProfileOpen(true)}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Module Router */}
        {activeModule === 'dashboard' && (
          <>
            <DashboardView
              data={data}
              setActiveModule={setActiveModule}
              onOpenProfile={() => setIsProfileOpen(true)}
              onOpenOnboarding={() => setIsOnboardingOpen(true)}
            />

            {/* Collapsible Design System Sandbox for Review */}
            <div className="pt-4 border-t border-slate-200/80">
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={() => setShowSandbox(!showSandbox)}
                  className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <Palette className="w-4 h-4 text-rose-500" />
                  <span>
                    {showSandbox ? 'Hide Design System Sandbox ▲' : 'Show Design System Sandbox ▼'}
                  </span>
                </button>
                <span className="text-[11px] text-slate-400">Phase 1 Component Sandbox</span>
              </div>

              {showSandbox && (
                <Card className="p-6 bg-white border-rose-100 animate-in fade-in duration-200">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <CardTitle>Phase 1 Design System Sandbox</CardTitle>
                        <CardDescription>
                          Interactive verification of design tokens, typography, buttons, inputs, and modals.
                        </CardDescription>
                      </div>

                      <Tabs
                        tabs={[
                          { id: 'overview', label: 'Overview' },
                          { id: 'components', label: 'Buttons & Inputs' },
                          { id: 'colors', label: 'Color System' },
                          { id: 'typography', label: 'Typography' },
                        ]}
                        activeTab={designTab}
                        onChange={(id) => setDesignTab(id as any)}
                      />
                    </div>
                  </CardHeader>

                  <CardContent>
                    {designTab === 'overview' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100">
                            <span className="text-xs font-bold text-rose-700 block mb-1">Color Palette</span>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              Soft rose pink, serene lavender, sage teal, and warm amber on porcelain canvas (`#FAF8F7`).
                            </p>
                          </div>
                          <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100">
                            <span className="text-xs font-bold text-purple-700 block mb-1">Bilingual Typography</span>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              Plus Jakarta Sans paired with Hind Siliguri for authentic Bangla and English legibility.
                            </p>
                          </div>
                          <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-100">
                            <span className="text-xs font-bold text-teal-700 block mb-1">Accessible Ergonomics</span>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              Strict ≥44px touch targets on mobile, keyboard accessible modals, and local persistence.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {designTab === 'components' && (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                            Interactive Button Variants
                          </span>
                          <div className="flex flex-wrap items-center gap-3">
                            <Button variant="primary" onClick={() => alert('Primary button clicked!')}>
                              Primary Action
                            </Button>
                            <Button variant="secondary" onClick={() => alert('Secondary button clicked!')}>
                              Secondary
                            </Button>
                            <Button variant="soft" onClick={() => alert('Soft button clicked!')}>
                              Soft Rose
                            </Button>
                            <Button variant="outline" onClick={() => alert('Outline button clicked!')}>
                              Outline
                            </Button>
                            <Button variant="ghost" onClick={() => alert('Ghost button clicked!')}>
                              Ghost
                            </Button>
                            <Button
                              variant="primary"
                              isLoading={testButtonLoading}
                              onClick={() => {
                                setTestButtonLoading(true);
                                setTimeout(() => setTestButtonLoading(false), 1200);
                              }}
                            >
                              {testButtonLoading ? 'Loading...' : 'Click for Spinner'}
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                            Form Inputs & Validation
                          </span>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <Input
                              label="Test Text Input"
                              placeholder="Type something here..."
                              value={testInputValue}
                              onChange={(e) => setTestInputValue(e.target.value)}
                            />
                            <Input
                              label="With Error State"
                              defaultValue="Invalid entry"
                              error="Please enter a valid date"
                            />
                            <Select
                              label="Select Dropdown"
                              options={[
                                { label: 'Low Budget (৳100–৳150)', value: 'low' },
                                { label: 'Medium Budget (৳200–৳350)', value: 'med' },
                                { label: 'Flexible (৳400+)', value: 'flex' },
                              ]}
                            />
                          </div>
                        </div>

                        <div className="space-y-2 pt-2">
                          <Button
                            variant="outline"
                            onClick={() => setTestModalOpen(true)}
                          >
                            Open Test Dialog Modal
                          </Button>
                        </div>
                      </div>
                    )}

                    {designTab === 'colors' && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="p-4 rounded-2xl bg-rose-500 text-white shadow-xs">
                          <span className="text-xs font-bold block">Rose 500 (#E11D48)</span>
                          <span className="text-[11px] opacity-90">Menstrual & Primary CTA</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-purple-500 text-white shadow-xs">
                          <span className="text-xs font-bold block">Purple 500 (#8B5CF6)</span>
                          <span className="text-[11px] opacity-90">Ovulation & Education</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-teal-600 text-white shadow-xs">
                          <span className="text-xs font-bold block">Teal 600 (#0D9488)</span>
                          <span className="text-[11px] opacity-90">Follicular & Nutrition</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-amber-500 text-white shadow-xs">
                          <span className="text-xs font-bold block">Amber 500 (#D97706)</span>
                          <span className="text-[11px] opacity-90">Luteal & Mood Focus</span>
                        </div>
                      </div>
                    )}

                    {designTab === 'typography' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                          <h3 className="text-xl font-bold text-slate-900">
                            Plus Jakarta Sans & Hind Siliguri Pairing
                          </h3>
                          <p className="text-sm text-slate-700 font-medium">
                            "মাসিক স্বাস্থ্য সম্পর্কে জানুন এবং সচেতনতা বাড়ান।"
                          </p>
                          <p className="text-xs text-slate-500">
                            Tabular figures for period cycle days: 01, 14, 28, ৳150 BDT.
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </>
        )}

        {activeModule === 'tracker' && (
          <PeriodTrackerView
            data={data}
            onOpenProfile={() => setIsProfileOpen(true)}
            onBackToDashboard={() => setActiveModule('dashboard')}
          />
        )}

        {activeModule === 'mood' && (
          <MoodTrackerView
            data={data}
            onBackToDashboard={() => setActiveModule('dashboard')}
          />
        )}

        {activeModule === 'pain' && (
          <PainManagementView
            data={data}
            onBackToDashboard={() => setActiveModule('dashboard')}
          />
        )}

        {activeModule === 'diet' && (
          <DietPlannerView
            data={data}
            onBackToDashboard={() => setActiveModule('dashboard')}
          />
        )}

        {activeModule === 'disorders' && (
          <DisordersGuideView
            data={data}
            onBackToDashboard={() => setActiveModule('dashboard')}
          />
        )}

        {activeModule === 'education' && (
          <EducationView
            data={data}
            onBackToDashboard={() => setActiveModule('dashboard')}
          />
        )}

        {activeModule === 'settings' && (
          <SettingsView
            data={data}
            onProfileUpdated={handleProfileUpdated}
            onOpenOnboarding={() => setIsOnboardingOpen(true)}
            onBackToDashboard={() => setActiveModule('dashboard')}
          />
        )}

        {activeModule !== 'dashboard' &&
          activeModule !== 'settings' &&
          activeModule !== 'tracker' &&
          activeModule !== 'mood' &&
          activeModule !== 'pain' &&
          activeModule !== 'diet' &&
          activeModule !== 'disorders' &&
          activeModule !== 'education' && (
          <ModulePlaceholder
            module={activeModule}
            onBack={() => setActiveModule('dashboard')}
          />
        )}
      </div>

      {/* First-time Sign Up Questionnaire Modal */}
      <SignUpOnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onCompleted={handleOnboardingCompleted}
      />

      {/* Test Dialog Modal */}
      <Modal
        isOpen={testModalOpen}
        onClose={() => setTestModalOpen(false)}
        title="Phase 1 Modal Dialog Test"
        description="Demonstrating accessible modal dialog with backdrop blur and responsive bottom sheet behavior."
      >
        <div className="space-y-3">
          <p className="text-sm text-slate-600 leading-relaxed">
            This dialog is fully keyboard accessible (ESC key to dismiss), traps focus, and automatically converts to an ergonomic bottom sheet on mobile devices.
          </p>
          <div className="flex justify-end pt-3">
            <Button variant="primary" onClick={() => setTestModalOpen(false)}>
              Got it
            </Button>
          </div>
        </div>
      </Modal>

      {/* Profile & Settings Quick Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={profile}
        onProfileUpdated={handleProfileUpdated}
        onTriggerOnboarding={() => setIsOnboardingOpen(true)}
      />
    </AppShell>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
