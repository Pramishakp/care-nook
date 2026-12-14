import React, { useEffect, useState } from 'react';
import { ContextualShell, MaterialIcon } from '../components/AppShell';
import { useCareNook } from '../store/useCareNookStore';

export const GuidedStepScreen: React.FC = () => {
  const { state, activeGuidedRitualId, navigate, toggleRitualDone } = useCareNook();

  const ritual =
    state.rituals.find((r) => r.id === activeGuidedRitualId) ||
    state.rituals[0];

  const steps = ritual?.steps && ritual.steps.length > 0
    ? ritual.steps
    : [
        {
          id: 'default-step-1',
          badge: 'Gentle Application',
          title: ritual?.title || 'Care Routine Step',
          instruction: ritual?.subtitle || 'Take your time and apply gently onto clean skin or hair.',
          durationSec: 300,
        },
      ];

  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const currentStep = steps[currentStepIdx] || steps[0];

  // Timer state
  const [secondsLeft, setSecondsLeft] = useState<number>(currentStep.durationSec || 300);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(currentStep.durationSec || 300);
    setTimerRunning(false);
  }, [currentStepIdx, currentStep.durationSec]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const toggleTimer = () => {
    setTimerRunning((prev) => !prev);
  };

  const minutesStr = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secondsStr = String(secondsLeft % 60).padStart(2, '0');

  const handleNextOrFinish = () => {
    if (currentStepIdx < steps.length - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
    } else {
      if (ritual) {
        toggleRitualDone(ritual.id, 'Helped');
      }
      navigate('today', { dir: 'right' });
    }
  };

  const linkedRecipe = state.recipes.find((r) => r.id === ritual?.linkedRecipeId);

  return (
    <ContextualShell
      title={ritual?.title || 'Guided Ritual'}
      subtitle={`Step ${currentStepIdx + 1} of ${steps.length}`}
      backLabel="Back to Today"
      onBack={() => navigate('today', { dir: 'left' })}
      rightSlot={
        <button
          type="button"
          onClick={() => navigate('today', { dir: 'left' })}
          className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary px-2 py-1 min-h-[40px] flex items-center text-[13px] font-bold"
        >
          Skip
        </button>
      }
      footerSlot={
        <button
          type="button"
          onClick={handleNextOrFinish}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-120"
        >
          <span className="text-[15px] font-bold">
            {currentStepIdx < steps.length - 1
              ? `Next: ${steps[currentStepIdx + 1].badge}`
              : 'Finish & Mark Done'}
          </span>
          <MaterialIcon name="arrow_forward" className="text-[18px]" />
        </button>
      }
    >
      {/* Step Progress Bar */}
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }} aria-label="Step progress">
        {steps.map((st, idx) => (
          <div
            key={st.id}
            className={`h-1.5 rounded-full transition-colors ${
              idx <= currentStepIdx
                ? 'bg-light-primary dark:bg-dark-primary'
                : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest'
            }`}
          />
        ))}
      </div>

      {/* Active Step Card */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary text-[13px] font-bold">
            <MaterialIcon name="spa" className="text-[16px]" />
            <span>{currentStep.badge}</span>
          </span>
          <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {Math.round((currentStep.durationSec || 300) / 60)} min recommended
          </span>
        </div>

        <h1 className="font-headline text-[22px] leading-[28px] lg:text-[26px] lg:leading-[32px] font-semibold text-light-primary dark:text-dark-primary text-balance">
          {currentStep.title}
        </h1>

        <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
          {currentStep.instruction}
        </p>

        {/* In-App Timer Widget */}
        <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[14px] p-3.5 flex items-center justify-between gap-3">
          <div>
            <span className="text-[12px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              Step Timer
            </span>
            <span className="font-mono text-[26px] leading-[32px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
              {minutesStr}:{secondsStr}
            </span>
          </div>
          <button
            type="button"
            onClick={toggleTimer}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-primary text-[13px] font-bold"
          >
            <MaterialIcon name={timerRunning ? 'pause' : 'timer'} className="text-[18px]" />
            <span>{timerRunning ? 'Pause' : secondsLeft < (currentStep.durationSec || 300) ? 'Resume' : 'Start Timer'}</span>
          </button>
        </div>
      </section>

      {/* Linked DIY Recipe Snapshot if any */}
      {linkedRecipe && (
        <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[14px] p-4 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-light-primary dark:text-dark-primary">
              Using: {linkedRecipe.title}
            </span>
            <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary">
              {linkedRecipe.statusNote}
            </span>
          </div>
          <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {linkedRecipe.instructions}
          </p>
        </section>
      )}
    </ContextualShell>
  );
};
