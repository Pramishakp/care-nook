import React, { useState } from 'react';
import { MaterialIcon } from '../components/AppPrimitives';
import { CustomRoutineBuilderModal } from '../components/CustomRoutineBuilderModal';
import { useCareNook } from '../store/useCareNookStore';
import { addDaysIso, diffDaysFromToday, formatShortDate } from '../utils/dates';

export const CareScreen: React.FC = () => {
  const { state, navigate } = useCareNook();
  const [builderOpen, setBuilderOpen] = useState(false);

  // Next trim calculation
  const nextTrimIso = addDaysIso(state.hairTrim.lastTrimIso, state.hairTrim.intervalDays);
  const trimDiff = diffDaysFromToday(nextTrimIso);
  const trimDueText =
    trimDiff <= 0 ? 'Due today' : trimDiff === 1 ? 'Due tomorrow' : `Due ${formatShortDate(nextTrimIso)}`;

  // Body areas due count
  const dueBodyCount = state.bodyAreas.filter((a) => {
    const days = a.method === 'Shave' ? a.shaveDays : a.waxDays;
    const nextIso = addDaysIso(a.lastDoneIso, days);
    return diffDaysFromToday(nextIso) <= 0;
  }).length;

  return (
    <div className="flex flex-col gap-6">
      {/* Page Heading + Custom Routine Builder CTA */}
      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h1 className="font-headline text-[26px] leading-[32px] lg:text-[32px] lg:leading-[38px] font-semibold text-light-primary dark:text-dark-primary">
              Care Spaces
            </h1>
            <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Pick an area to log how your skin or hair feels today.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBuilderOpen(true)}
            className="min-h-[44px] px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors shrink-0"
          >
            <span className="text-[13px] font-bold">+ Routine Builder</span>
          </button>
        </div>
      </section>

      {/* Primary Care Areas */}
      <section className="flex flex-col gap-3" aria-label="Care areas">
        <button
          type="button"
          onClick={() => navigate('journal', { journalTab: 'all', dir: 'right' })}
          className="w-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex items-center gap-3.5 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-120 text-left"
        >
          <div className="w-11 h-11 rounded-[12px] bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="face_retouching_natural" className="text-[22px]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[17px] leading-[23px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Face Care
              </h2>
              <span className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                Calm
              </span>
            </div>
            <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              Oat Ceramide Blend • Routine on track
            </p>
          </div>
          <MaterialIcon name="chevron_right" className="text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => navigate('intervals', { dir: 'right' })}
          className="w-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex items-center gap-3.5 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-120 text-left"
        >
          <div className="w-11 h-11 rounded-[12px] bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="content_cut" className="text-[22px]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[17px] leading-[23px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Hair Trim &amp; Scalp
              </h2>
              <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary bg-light-surface-variant dark:bg-dark-surface-variant px-2.5 py-1 rounded-full tabular-nums shrink-0">
                {trimDueText}
              </span>
            </div>
            <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              Last trim {formatShortDate(state.hairTrim.lastTrimIso)} ({state.hairTrim.intervalDays / 30} mo goal) • Wash tonight
            </p>
          </div>
          <MaterialIcon name="chevron_right" className="text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => navigate('intervals', { dir: 'right' })}
          className="w-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex items-center gap-3.5 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-120 text-left"
        >
          <div className="w-11 h-11 rounded-[12px] bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="self_improvement" className="text-[22px]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[17px] leading-[23px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Body Intervals
              </h2>
              {dueBodyCount > 0 ? (
                <span className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-light-primary/10 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary shrink-0">
                  {dueBodyCount} due
                </span>
              ) : (
                <span className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                  On track
                </span>
              )}
            </div>
            <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {state.bodyAreas.map((a) => `${a.name} (${a.method})`).join(' • ')}
            </p>
          </div>
          <MaterialIcon name="chevron_right" className="text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
        </button>
      </section>

      {/* Helpful Tools */}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          Helpful Tools
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate('journal', { journalTab: 'insights', dir: 'right' })}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-120 flex flex-col gap-1"
          >
            <MaterialIcon name="insights" className="text-[24px] text-light-primary dark:text-dark-primary" />
            <span className="text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Weekly Insights
            </span>
            <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              What helped most across your routines
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('remedies', { dir: 'right' })}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-120 flex flex-col gap-1"
          >
            <MaterialIcon name="help" className="text-[24px] text-light-secondary dark:text-dark-secondary" />
            <span className="text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Help &amp; Remedies
            </span>
            <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              DIY &amp; regional store picks
            </span>
          </button>
        </div>
      </section>

      <CustomRoutineBuilderModal open={builderOpen} onClose={() => setBuilderOpen(false)} />
    </div>
  );
};
