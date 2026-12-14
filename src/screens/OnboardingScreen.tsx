import React, { useRef, useState } from 'react';
import { BrandMark, MaterialIcon, SafeImage } from '../components/AppPrimitives';
import { STITCH_IMAGES } from '../data/seedData';
import { useCareNook } from '../store/useCareNookStore';
import { FocusGoal, ReminderTime } from '../types';

const FOCUS_OPTIONS: { goal: FocusGoal; icon: string; tone: 'primary' | 'secondary' }[] = [
  { goal: 'Calm dry skin', icon: 'face_retouching_natural', tone: 'primary' },
  { goal: 'Healthy scalp', icon: 'shower', tone: 'secondary' },
  { goal: 'DIY recipes', icon: 'menu_book', tone: 'primary' },
  { goal: 'Photo journal', icon: 'photo_library', tone: 'secondary' },
];

const STARTER_RITUALS = [
  {
    title: 'Evening Wash & Scalp Oil',
    meta: 'Every 3 days • 7:30 PM',
    icon: 'shower',
  },
  {
    title: 'AM Gentle Cleanse & SPF',
    meta: 'Daily • 8:00 AM',
    icon: 'face_retouching_natural',
  },
  {
    title: 'Hair Tip Trim Reminder',
    meta: 'Every 3 months • Growth goal',
    icon: 'content_cut',
  },
  {
    title: 'Body Shave / Wax Intervals',
    meta: 'Underarms, arms & legs',
    icon: 'self_improvement',
  },
];

const REMINDER_TIMES: ReminderTime[] = ['Morning', 'Evening', 'No alert'];

export const OnboardingStep1Screen: React.FC = () => {
  const { state, toggleFocusGoal, navigate, completeOnboarding, importRnbBackup } = useCareNook();
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body flex flex-col">
      <div className="min-h-screen w-full max-w-[430px] lg:max-w-xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-6 lg:py-8">
        <header className="px-4 pt-4 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrandMark size="sm" />
            <span className="text-[13px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Step 1 of 2
            </span>
          </div>

          <button
            type="button"
            onClick={() => completeOnboarding([])}
            className="text-light-primary dark:text-dark-primary hover:underline px-2 py-2 min-h-[44px] flex items-center text-[13px] font-bold"
          >
            Explore the app
          </button>
        </header>

        <main className="flex-1 px-4 pt-2 flex flex-col gap-5 rn-enter-right">
          <div className="relative h-44 sm:h-52 w-full rounded-[16px] overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant">
            <SafeImage
              src={STITCH_IMAGES.oatMask}
              alt="Warm apothecary oat and honey bowl on stone surface"
              className="w-full h-full object-cover"
              fallbackLabel="Oat & Honey Apothecary"
            />
            <div className="absolute bottom-2.5 left-2.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant text-[12px]">
                <MaterialIcon name="lock" className="text-[15px]" />
                <span>Private • No account required</span>
              </span>
            </div>
          </div>

          <section className="flex flex-col gap-1.5">
            <h1 className="font-headline text-[26px] leading-[32px] lg:text-[32px] lg:leading-[38px] font-semibold text-light-primary dark:text-dark-primary text-balance">
              Build calm skin &amp; hair rituals that stick.
            </h1>
            <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Keep your DIY recipes, daily reminders, and reaction notes in one private place on your phone.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <span className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              What brings you here today?
            </span>
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select focus areas">
              {FOCUS_OPTIONS.map(({ goal, icon, tone }) => {
                const active = state.focusGoals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFocusGoal(goal)}
                    className={`min-h-[52px] p-3 rounded-[16px] border text-left flex items-center gap-2 transition-colors duration-120 ${
                      active
                        ? 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <MaterialIcon
                      name={icon}
                      className={`text-[18px] ${
                        active
                          ? 'text-light-primary dark:text-dark-primary'
                          : tone === 'secondary'
                            ? 'text-light-secondary dark:text-dark-secondary'
                            : 'text-light-primary dark:text-dark-primary'
                      }`}
                    />
                    <span className="text-[13px] font-bold leading-[18px]">{goal}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </main>

        <footer className="px-4 pt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => navigate('onboarding-step2', { dir: 'right' })}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-120"
          >
            <span className="text-[15px] font-bold">Add my first ritual</span>
            <MaterialIcon name="arrow_forward" className="text-[18px]" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".rnb,.json,application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void importRnbBackup(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full min-h-[40px] py-1 text-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
          >
            <span className="text-[13px] underline">Restore from Google Drive, iCloud, or .rnb</span>
          </button>
        </footer>
      </div>
    </div>
  );
};

export const OnboardingStep2Screen: React.FC = () => {
  const { state, setReminderPreference, completeOnboarding, navigate } = useCareNook();
  const [selected, setSelected] = useState<string[]>(['Evening Wash & Scalp Oil']);

  const toggleItem = (title: string) => {
    setSelected((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title],
    );
  };

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body flex flex-col">
      <div className="min-h-screen w-full max-w-[430px] lg:max-w-xl mx-auto bg-light-surface dark:bg-dark-surface flex flex-col justify-between pb-6 lg:py-8">
        <header className="px-4 pt-4 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('onboarding', { dir: 'left' })}
              aria-label="Back to Step 1"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <MaterialIcon name="arrow_back" className="text-[18px]" />
            </button>
            <BrandMark size="sm" />
            <span className="text-[13px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Step 2 of 2
            </span>
          </div>

          <button
            type="button"
            onClick={() => completeOnboarding([])}
            className="text-light-primary dark:text-dark-primary hover:underline px-2 py-2 min-h-[44px] flex items-center text-[13px] font-bold"
          >
            Skip
          </button>
        </header>

        <main className="flex-1 px-4 pt-2 flex flex-col gap-5 rn-enter-right">
          <section className="flex flex-col gap-1">
            <h1 className="font-headline text-[26px] leading-[32px] font-semibold text-light-primary dark:text-dark-primary text-balance">
              Pick your first ritual
            </h1>
            <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Start with one gentle habit—you can add more or adjust intervals anytime.
            </p>
          </section>

          <section className="flex flex-col gap-2" role="group" aria-label="Starter rituals">
            {STARTER_RITUALS.map((item) => {
              const active = selected.includes(item.title);
              return (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(item.title)}
                  className={`p-3 rounded-[16px] border flex items-center justify-between gap-3 text-left transition-colors duration-120 ${
                    active
                      ? 'bg-light-surface-variant dark:bg-dark-surface-variant border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                          : 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary'
                      }`}
                    >
                      <MaterialIcon name={item.icon} className="text-[19px]" />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`text-[15px] font-bold block truncate ${
                          active
                            ? 'text-light-primary dark:text-dark-primary'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                        {item.meta}
                      </span>
                    </div>
                  </div>
                  <MaterialIcon
                    name={active ? 'check_circle' : 'radio_button_unchecked'}
                    filled={active}
                    className={`text-[20px] shrink-0 ${
                      active
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-outline dark:text-dark-outline'
                    }`}
                  />
                </button>
              );
            })}
          </section>

          <section className="flex flex-col gap-2">
            <span className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Best time to remind you?
            </span>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Reminder time">
              {REMINDER_TIMES.map((pref) => {
                const active = state.reminderPreference === pref;
                return (
                  <button
                    key={pref}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setReminderPreference(pref)}
                    className={`min-h-[44px] py-2 px-2 rounded-[12px] border text-center text-[13px] font-bold transition-colors ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary border-light-primary dark:border-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {pref}
                  </button>
                );
              })}
            </div>
          </section>
        </main>

        <footer className="px-4 pt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => completeOnboarding(selected)}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-120"
          >
            <span className="text-[15px] font-bold">Start My Nook</span>
            <MaterialIcon name="check" className="text-[18px]" />
          </button>
        </footer>
      </div>
    </div>
  );
};
