import React, { useState } from 'react';
import { BottomSheetModal, MaterialIcon } from '../components/AppPrimitives';
import { ContextualShell } from '../components/AppShell';
import { useCareNook } from '../store/useCareNookStore';
import { addDaysIso, diffDaysFromToday, formatShortDate } from '../utils/dates';

export const IntervalsScreen: React.FC = () => {
  const {
    state,
    navigate,
    setTrimInterval,
    toggleTrimReminder,
    logTrimToday,
    setBodyAreaMethod,
    logBodyAreaDone,
    addBodyArea,
  } = useCareNook();

  const [newAreaSheet, setNewAreaSheet] = useState(false);
  const [areaName, setAreaName] = useState('');
  const [areaMethod, setAreaMethod] = useState<'Shave' | 'Wax'>('Shave');
  const [areaIntervalDays, setAreaIntervalDays] = useState('7');

  const nextTrimIso = addDaysIso(state.hairTrim.lastTrimIso, state.hairTrim.intervalDays);
  const trimDiff = diffDaysFromToday(nextTrimIso);
  const trimNextLabel =
    trimDiff <= 0
      ? 'Due today'
      : trimDiff === 1
        ? 'Due tomorrow'
        : `${formatShortDate(nextTrimIso)} (${trimDiff}d left)`;

  const handleAddAreaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!areaName.trim()) return;
    addBodyArea(
      areaName.trim(),
      areaMethod,
      parseInt(areaIntervalDays, 10) || (areaMethod === 'Shave' ? 3 : 21),
    );
    setAreaName('');
    setNewAreaSheet(false);
  };

  return (
    <ContextualShell
      title="Care Intervals"
      subtitle="Last done &amp; upcoming reminders"
      backLabel="Back to Care"
      onBack={() => navigate('care', { dir: 'left' })}
      rightSlot={
        <button
          type="button"
          onClick={() => setNewAreaSheet(true)}
          className="min-h-[40px] px-3 py-1.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-bold"
        >
          + Add Interval
        </button>
      }
    >
      {/* Hair Trim & Growth Tracker */}
      <section className="flex flex-col gap-3" aria-label="Hair trim schedule">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-[20px] leading-[26px] font-semibold text-light-primary dark:text-dark-primary">
            Hair Trim &amp; Growth
          </h1>
          <span className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container">
            {state.hairTrim.goalLabel}
          </span>
        </div>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-[12px] p-3">
              <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Last Trim
              </span>
              <span className="font-headline text-[17px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {formatShortDate(state.hairTrim.lastTrimIso)}
              </span>
            </div>
            <div className="bg-light-surface-variant dark:bg-dark-surface-variant rounded-[12px] p-3">
              <span className="text-[12px] font-bold text-light-primary dark:text-dark-primary block">
                Next Trim Due
              </span>
              <span className="font-headline text-[17px] font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                {trimNextLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Trim interval
            </span>
            <div className="grid grid-cols-4 gap-2" role="group" aria-label="Select hair trim interval">
              {[
                { days: 42, label: '6 wks' },
                { days: 60, label: '2 mo' },
                { days: 90, label: '3 mo' },
                { days: 120, label: '4 mo' },
              ].map((opt) => {
                const active = state.hairTrim.intervalDays === opt.days;
                return (
                  <button
                    key={opt.days}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTrimInterval(opt.days)}
                    className={`min-h-[44px] py-2 rounded-[10px] border text-center text-[13px] font-bold transition-colors ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <label className="flex items-center gap-2.5 cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={state.hairTrim.remindThreeDaysBefore}
                onChange={toggleTrimReminder}
                className="w-5 h-5 rounded-[4px] text-light-primary dark:text-dark-primary border-light-outline focus:ring-light-primary"
              />
              <span className="text-[13px] text-light-on-surface dark:text-dark-on-surface font-bold">
                Remind 3 days before
              </span>
            </label>
            <button
              type="button"
              onClick={logTrimToday}
              className="min-h-[40px] px-4 py-2 rounded-[10px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-light-on-primary text-[13px] font-bold shrink-0"
            >
              Log Trim Today
            </button>
          </div>
        </article>
      </section>

      {/* Body Hair Removal (Shave vs Wax per Area) */}
      <section className="flex flex-col gap-3" aria-label="Body hair removal intervals">
        <div>
          <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Body Care by Area
          </h2>
          <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Each area keeps its own method and repeat interval.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {state.bodyAreas.map((area) => {
            const intervalDays = area.method === 'Shave' ? area.shaveDays : area.waxDays;
            const nextIso = addDaysIso(area.lastDoneIso, intervalDays);
            const diff = diffDaysFromToday(nextIso);
            const statusText =
              diff <= 0
                ? 'Due Today'
                : diff === 1
                  ? 'Due Tomorrow'
                  : `Next ${formatShortDate(nextIso)} (${diff}d left)`;

            return (
              <article
                key={area.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-[17px] leading-[23px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {area.name}
                    </h3>
                    <p
                      className={`text-[13px] ${
                        diff <= 0
                          ? 'text-light-primary dark:text-dark-primary font-bold'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      Last: {formatShortDate(area.lastDoneIso)} • {statusText} (every {intervalDays}d)
                    </p>
                  </div>

                  {/* Shave / Wax toggle pills */}
                  <div
                    className="inline-flex rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low p-1 border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                    role="group"
                    aria-label={`${area.name} method`}
                  >
                    {(['Shave', 'Wax'] as const).map((m) => {
                      const active = area.method === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setBodyAreaMethod(area.id, m)}
                          className={`min-h-[36px] px-3 py-1 rounded-[8px] text-[12px] font-bold transition-colors ${
                            active
                              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                          }`}
                        >
                          {m}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Reminder: {area.reminderText}
                  </span>
                  <button
                    type="button"
                    onClick={() => logBodyAreaDone(area.id)}
                    className="min-h-[40px] px-4 py-1.5 rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-bold hover:bg-light-surface-container transition-colors"
                  >
                    Log Done
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Add Body Area Bottom Sheet */}
      <BottomSheetModal
        open={newAreaSheet}
        onClose={() => setNewAreaSheet(false)}
        title="Add Care Interval Area"
      >
        <form onSubmit={handleAddAreaSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="area-name" className="text-[13px] font-bold">
              Area Name
            </label>
            <input
              id="area-name"
              type="text"
              required
              placeholder="e.g. Eyebrows, Legs, Bikini"
              value={areaName}
              onChange={(e) => setAreaName(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-bold">Preferred Method</span>
              <select
                value={areaMethod}
                onChange={(e) => setAreaMethod(e.target.value as any)}
                className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
              >
                <option value="Shave">Shave</option>
                <option value="Wax">Wax</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="area-days" className="text-[13px] font-bold">
                Interval (Days)
              </label>
              <input
                id="area-days"
                type="number"
                min={1}
                max={365}
                value={areaIntervalDays}
                onChange={(e) => setAreaIntervalDays(e.target.value)}
                className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] tabular-nums"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] mt-1 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-light-on-primary font-bold text-[15px]"
          >
            Add Interval
          </button>
        </form>
      </BottomSheetModal>
    </ContextualShell>
  );
};
