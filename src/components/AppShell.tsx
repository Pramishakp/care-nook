import React from 'react';
import { BrandMark, MaterialIcon } from './AppPrimitives';
export { MaterialIcon };
import { useCareNook } from '../store/useCareNookStore';
import { ScreenId } from '../types';
import { AiAdvisorModal } from './AiAdvisorModal';

const NAV_TABS: { id: ScreenId; label: string; icon: string }[] = [
  { id: 'today', label: 'Today', icon: 'today' },
  { id: 'care', label: 'Care', icon: 'favorite' },
  { id: 'diy', label: 'DIY Book', icon: 'menu_book' },
  { id: 'journal', label: 'Journal', icon: 'photo_library' },
];

export const MainTabShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { screen, navDir, navigate, state, isAiModalOpen, setAiModalOpen } = useCareNook();
  const doneCount = state.rituals.filter((r) => r.completed).length;

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body flex flex-col lg:flex-row">
      {/* Desktop Left Navigation Rail (lg+) */}
      <aside
        className="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-6 justify-between"
        aria-label="Desktop navigation"
      >
        <div className="flex flex-col gap-8">
          <button
            type="button"
            onClick={() => navigate('today')}
            className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-lg"
          >
            <BrandMark />
            <span className="font-headline text-[20px] leading-[26px] font-semibold text-light-primary dark:text-dark-primary whitespace-nowrap">
              Care Nook
            </span>
          </button>

          <nav className="flex flex-col gap-1.5" aria-label="Primary navigation">
            {NAV_TABS.map((tab) => {
              const active = screen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] flex items-center gap-3 text-left transition-colors duration-120 whitespace-nowrap ${
                    active
                      ? 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary font-bold'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-dark-primary'
                  }`}
                >
                  <MaterialIcon name={tab.icon} filled={active} className="text-[22px]" />
                  <span className="text-[15px]">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setAiModalOpen(true)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] flex items-center gap-3 text-left bg-light-primary/10 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary font-bold hover:opacity-90 transition-opacity whitespace-nowrap shadow-xs"
            >
              <MaterialIcon name="auto_awesome" className="text-[22px]" />
              <span className="text-[15px]">AI Care Expert</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('remedies', { dir: 'right' })}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] flex items-center gap-3 text-left text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
            >
              <MaterialIcon name="help" className="text-[22px]" />
              <span className="text-[15px]">Help &amp; Remedies</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('intervals', { dir: 'right' })}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] flex items-center gap-3 text-left text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
            >
              <MaterialIcon name="event_repeat" className="text-[22px]" />
              <span className="text-[15px]">Care Intervals</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('profile', { dir: 'right' })}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[12px] flex items-center gap-3 text-left text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap"
            >
              <MaterialIcon name="person" className="text-[22px]" />
              <span className="text-[15px]">Profile &amp; Weather</span>
            </button>
          </div>
        </div>

        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>{state.profile.city}</span>
            <span className="font-mono tabular-nums">
              {state.profile.weatherTempC}°C · {state.profile.weatherHumidity}%
            </span>
          </div>
          <p className="text-[13px] text-light-on-surface dark:text-dark-on-surface font-bold tabular-nums">
            {doneCount} / {state.rituals.length} rituals done today
          </p>
          <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Private on this device · {state.streakDays}-day streak
          </p>
        </div>
      </aside>

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top App Bar (< lg) */}
        <header className="lg:hidden sticky top-0 z-30 w-full max-w-[430px] mx-auto px-4 pt-3 pb-2.5 flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <BrandMark />
            <span className="font-headline text-[17px] leading-[23px] font-semibold text-light-primary dark:text-dark-primary whitespace-nowrap">
              Care Nook
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAiModalOpen(true)}
              className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-full bg-light-primary/10 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary border border-light-primary/20 hover:opacity-90 transition-opacity font-bold shadow-xs"
            >
              <MaterialIcon name="auto_awesome" className="text-[18px]" />
              <span className="text-[13px]">AI Expert</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('profile', { dir: 'right' })}
              aria-label="Open profile and backup"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-120"
            >
              <MaterialIcon name="person" className="text-[20px]" />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main
          key={screen}
          className={`flex-1 w-full max-w-[430px] lg:max-w-4xl mx-auto px-4 lg:px-10 pt-4 lg:pt-8 pb-24 lg:pb-12 flex flex-col gap-6 ${
            navDir === 'left' ? 'rn-enter-left' : 'rn-enter-right'
          }`}
        >
          {children}
        </main>

        {/* Mobile 4-Tab Bottom Navigation (< lg) */}
        <nav
          className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-4 py-1"
          aria-label="Primary navigation"
        >
          {NAV_TABS.map((tab) => {
            const active = screen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigate(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 min-h-[48px] transition-colors ${
                  active
                    ? 'text-light-primary dark:text-dark-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                }`}
              >
                <span
                  className={`px-3 py-0.5 rounded-full flex items-center justify-center transition-colors ${
                    active ? 'bg-light-surface-variant dark:bg-dark-surface-variant' : ''
                  }`}
                >
                  <MaterialIcon name={tab.icon} filled={active} className="text-[20px]" />
                </span>
                <span className="text-[12px] font-bold leading-[16px] whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
      <AiAdvisorModal isOpen={isAiModalOpen} onClose={() => setAiModalOpen(false)} />
    </div>
  );
};

export const ContextualShell: React.FC<{
  title: string;
  subtitle?: string;
  backLabel: string;
  onBack: () => void;
  rightSlot?: React.ReactNode;
  footerSlot?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, backLabel, onBack, rightSlot, footerSlot, children }) => {
  const { screen, navDir, isAiModalOpen, setAiModalOpen } = useCareNook();

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body flex flex-col">
      <div className="min-h-screen w-full max-w-[430px] lg:max-w-2xl mx-auto flex flex-col justify-between bg-light-surface dark:bg-dark-surface lg:border-x lg:border-light-outline-variant/50 dark:lg:border-dark-outline-variant/50">
        <header className="sticky top-0 z-30 px-4 lg:px-6 pt-3.5 pb-3 flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label={backLabel}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0"
            >
              <MaterialIcon name="arrow_back" className="text-[20px]" />
            </button>
            <div className="min-w-0">
              <span className="font-headline text-[17px] leading-[21px] font-semibold text-light-primary dark:text-dark-primary block truncate">
                {title}
              </span>
              {subtitle && (
                <span className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant block truncate">
                  {subtitle}
                </span>
              )}
            </div>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </header>

        <main
          key={screen}
          className={`flex-1 px-4 lg:px-6 pt-5 pb-8 flex flex-col gap-6 ${
            navDir === 'left' ? 'rn-enter-left' : 'rn-enter-right'
          }`}
        >
          {children}
        </main>

        {footerSlot && (
          <footer className="sticky bottom-0 z-20 px-4 lg:px-6 py-4 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            {footerSlot}
          </footer>
        )}
      </div>
      <AiAdvisorModal isOpen={isAiModalOpen} onClose={() => setAiModalOpen(false)} />
    </div>
  );
};
