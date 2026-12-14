import React from 'react';
import { MainTabShell } from './components/AppShell';
import { CareNookProvider, useCareNook } from './store/useCareNookStore';
import { CareScreen } from './screens/CareScreen';
import { DiyBookScreen } from './screens/DiyBookScreen';
import { GuidedStepScreen } from './screens/GuidedStepScreen';
import { IntervalsScreen } from './screens/IntervalsScreen';
import { JournalScreen } from './screens/JournalScreen';
import { OnboardingStep1Screen, OnboardingStep2Screen } from './screens/OnboardingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { RemediesScreen } from './screens/RemediesScreen';
import { TodayScreen } from './screens/TodayScreen';

const AppRouter: React.FC = () => {
  const { state, screen, toastMessage } = useCareNook();

  let content = <TodayScreen />;

  if (!state.onboardingCompleted) {
    if (screen === 'onboarding-step2') {
      content = <OnboardingStep2Screen />;
    } else {
      content = <OnboardingStep1Screen />;
    }
  } else {
    switch (screen) {
      case 'onboarding':
      case 'onboarding-step2':
        content = <OnboardingStep1Screen />;
        break;
      case 'care':
        content = <MainTabShell><CareScreen /></MainTabShell>;
        break;
      case 'diy':
        content = <MainTabShell><DiyBookScreen /></MainTabShell>;
        break;
      case 'journal':
        content = <MainTabShell><JournalScreen /></MainTabShell>;
        break;
      case 'guide':
        content = <GuidedStepScreen />;
        break;
      case 'remedies':
        content = <RemediesScreen />;
        break;
      case 'intervals':
        content = <IntervalsScreen />;
        break;
      case 'profile':
        content = <ProfileScreen />;
        break;
      case 'today':
      default:
        content = <MainTabShell><TodayScreen /></MainTabShell>;
        break;
    }
  }

  return (
    <div className="relative min-h-screen">
      {content}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <aside
          aria-label="Notification banner"
          className="fixed bottom-16 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] sm:max-w-md px-4 py-3 rounded-[14px] bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface shadow-xl flex items-center gap-3 rn-fade-up"
        >
          <span className="text-[14px] leading-[20px] font-bold">{toastMessage}</span>
        </aside>
      )}
    </div>
  );
};

export default function App() {
  return (
    <CareNookProvider>
      <AppRouter />
    </CareNookProvider>
  );
}
