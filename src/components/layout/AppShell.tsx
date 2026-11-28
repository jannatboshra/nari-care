import React from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { AppModule } from '../../types';

interface AppShellProps {
  activeModule: AppModule;
  setActiveModule: (module: AppModule) => void;
  onOpenProfile: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeModule,
  setActiveModule,
  onOpenProfile,
  children,
}) => {
  return (
    <div className="h-screen w-screen pastel-bg-glow text-slate-800 flex flex-col antialiased relative overflow-hidden">
      {/* Soft Dreamy Ambient Blur Blobs */}
      <div className="fixed top-[-80px] left-[-80px] w-96 h-96 bg-rose-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed top-[20%] right-[-100px] w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-[-60px] left-[30%] w-96 h-96 bg-sky-200/25 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Top Header */}
      <Navbar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        onOpenProfile={onOpenProfile}
      />

      {/* Main Two-Pane Container: Left Sidebar is 100% frozen, Right main area scrolls */}
      <div className="flex-1 flex w-full overflow-hidden">
        <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
        <main className="flex-1 min-w-0 h-full overflow-y-auto p-4 sm:p-6 lg:p-8 pb-24 md:pb-12">
          <div className="max-w-6xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>

      <MobileNav
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        onOpenProfile={onOpenProfile}
      />
    </div>
  );
};
