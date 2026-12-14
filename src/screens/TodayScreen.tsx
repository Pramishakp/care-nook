import React, { useState } from 'react';
import { BottomSheetModal, MaterialIcon, SafeImage } from '../components/AppPrimitives';
import { STITCH_IMAGES } from '../data/seedData';
import { useCareNook } from '../store/useCareNookStore';
import { ReactionTag } from '../types';
import {
  addDaysIso,
  diffDaysFromToday,
  formatShortDate,
  getCurrentWeekday,
  getTimeGreeting,
  getTodayIso,
} from '../utils/dates';

export const TodayScreen: React.FC = () => {
  const {
    state,
    navigate,
    toggleRitualDone,
    setRitualReaction,
    addRitual,
    addWater,
    logBodyAreaDone,
  } = useCareNook();

  const [addSheetOpen, setAddSheetOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('8:30 PM');
  const [newNote, setNewNote] = useState('');
  const [newDuration, setNewDuration] = useState('8');
  const [newCategory, setNewCategory] = useState<'face' | 'hair' | 'body'>('face');

  const totalRituals = state.rituals.length;
  const doneCount = state.rituals.filter((r) => r.completed).length;
  const progressPct = totalRituals > 0 ? Math.round((doneCount / totalRituals) * 100) : 0;

  const heroRitual = state.rituals.find((r) => r.isHero) || state.rituals[0];
  const checklistRituals = state.rituals.filter((r) => r.id !== heroRitual?.id);

  // Build weekly streak calendar days (Mon - Sun of current week)
  const todayIso = getTodayIso();
  const nowDt = new Date();
  const dayOfWeek = nowDt.getDay(); // 0 is Sunday, 1 is Monday...
  const distanceToMon = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const mondayDt = new Date(nowDt);
  mondayDt.setDate(nowDt.getDate() + distanceToMon);

  const weekDays = Array.from({ length: 7 }).map((_, idx) => {
    const d = new Date(mondayDt);
    d.setDate(mondayDt.getDate() + idx);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dayNum = String(d.getDate()).padStart(2, '0');
    const iso = `${y}-${m}-${dayNum}`;
    const label = ['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx];
    const isToday = iso === todayIso;
    // Simulate past days as completed during streak, today based on progress
    const isCompleted = isToday ? progressPct >= 100 : idx < (nowDt.getDay() === 0 ? 6 : nowDt.getDay() - 1);
    return { label, dateNum: d.getDate(), iso, isToday, isCompleted };
  });

  // Trim summary
  const nextTrimIso = addDaysIso(state.hairTrim.lastTrimIso, state.hairTrim.intervalDays);
  const nextTrimLabel = formatShortDate(nextTrimIso);
  const lastTrimLabel = formatShortDate(state.hairTrim.lastTrimIso);
  const trimGoalLabel =
    state.hairTrim.intervalDays === 42
      ? '6-wk goal'
      : state.hairTrim.intervalDays === 60
        ? '2-mo goal'
        : state.hairTrim.intervalDays === 120
          ? '4-mo goal'
          : '3-mo goal';

  // Most urgent body area
  const sortedAreas = [...state.bodyAreas].sort((a, b) => {
    const aDays = a.method === 'Shave' ? a.shaveDays : a.waxDays;
    const bDays = b.method === 'Shave' ? b.shaveDays : b.waxDays;
    const aDue = diffDaysFromToday(addDaysIso(a.lastDoneIso, aDays));
    const bDue = diffDaysFromToday(addDaysIso(b.lastDoneIso, bDays));
    return aDue - bDue;
  });
  const topBodyArea = sortedAreas[0];
  const topAreaInterval = topBodyArea
    ? topBodyArea.method === 'Shave'
      ? topBodyArea.shaveDays
      : topBodyArea.waxDays
    : 3;
  const topAreaNextIso = topBodyArea ? addDaysIso(topBodyArea.lastDoneIso, topAreaInterval) : '';
  const topAreaDiff = topBodyArea ? diffDaysFromToday(topAreaNextIso) : 0;
  const topAreaDueText =
    topAreaDiff <= 0
      ? 'Due today'
      : topAreaDiff === 1
        ? 'Due tomorrow'
        : `Next ${formatShortDate(topAreaNextIso)}`;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addRitual({
      title: newTitle.trim(),
      subtitle: `${newTime.trim() || '8:30 PM'} • ${newNote.trim() || 'Gentle step'}`,
      timeLabel: newTime.trim() || '8:30 PM',
      durationMin: Number(newDuration) || 8,
      category: newCategory,
    });
    setNewTitle('');
    setNewNote('');
    setAddSheetOpen(false);
  };

  const reactionPills: ReactionTag[] = ['Helped', 'Calm', 'Irritated'];

  return (
    <>
      {/* Simple Greeting & Progress */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h1 className="font-headline text-[26px] leading-[32px] lg:text-[32px] lg:leading-[38px] font-semibold text-light-primary dark:text-dark-primary text-balance">
              {getTimeGreeting()}
            </h1>
            <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {getCurrentWeekday()} • {state.streakDays}-day care streak
            </p>
          </div>
          <span
            role="status"
            className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container tabular-nums shrink-0"
          >
            <span className="font-mono text-[12px] leading-[16px]">
              {doneCount} / {totalRituals} done
            </span>
          </span>
        </div>

        <div
          className="w-full h-2 rounded-full bg-light-surface-container-highest dark:bg-dark-surface-container-highest overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-light-secondary dark:bg-dark-secondary transition-all duration-240"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* NEW: Weekly Consistency Streak Tracker Widget */}
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-3.5 flex flex-col gap-2 mt-1 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <MaterialIcon name="local_fire_department" className="text-[18px] text-amber-600 dark:text-amber-400" />
              <span className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
                Weekly Consistency Streak
              </span>
            </div>
            <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary font-bold tabular-nums">
              {state.streakDays} days active
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 pt-1">
            {weekDays.map((wd) => (
              <div
                key={wd.iso}
                className={`flex flex-col items-center justify-center py-2 rounded-[12px] border transition-colors ${
                  wd.isToday
                    ? 'border-light-primary dark:border-dark-primary bg-light-surface-variant dark:bg-dark-surface-variant'
                    : 'border-light-outline-variant/50 dark:border-dark-outline-variant/50 bg-light-surface-container-low dark:bg-dark-surface-container-low'
                }`}
              >
                <span className="text-[11px] font-bold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {wd.label}
                </span>
                <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface my-0.5 tabular-nums">
                  {wd.dateNum}
                </span>
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                    wd.isCompleted || (wd.isToday && progressPct >= 100)
                      ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary'
                      : wd.isToday
                        ? 'border border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest opacity-40'
                  }`}
                  aria-label={wd.isCompleted ? 'Completed' : 'Missed'}
                >
                  {wd.isCompleted || (wd.isToday && progressPct >= 100) ? '✓' : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Desktop 2-col layout or Mobile stacked flow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Hero Focus Card ("Up Next") */}
        {heroRitual && (
          <section className="lg:col-span-6" aria-label="Up next ritual">
            <article
              className={`border rounded-[16px] overflow-hidden flex flex-col transition-colors duration-240 ${
                heroRitual.completed
                  ? 'bg-light-secondary-container/45 dark:bg-dark-secondary-container/35 border-light-secondary/30 dark:border-dark-secondary/30'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <div className="relative h-36 sm:h-44 w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
                <SafeImage
                  src={heroRitual.imageUrl || STITCH_IMAGES.scalpOil}
                  alt={heroRitual.imageAlt || heroRitual.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={heroRitual.title}
                />
                <div className="absolute top-2.5 left-2.5">
                  <span
                    role="status"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-bold"
                  >
                    <MaterialIcon name="schedule" className="text-[15px]" />
                    <span>Up next • {heroRitual.timeLabel}</span>
                  </span>
                </div>
                <div className="absolute top-2.5 right-2.5">
                  <span className="font-mono text-[12px] px-2.5 py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant tabular-nums">
                    {heroRitual.durationMin} min
                  </span>
                </div>
              </div>

              <div className="p-4 flex flex-col gap-3">
                <header className="flex flex-col gap-1">
                  <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-primary dark:text-dark-primary">
                    {heroRitual.title}
                  </h2>
                  <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {heroRitual.completed && heroRitual.completedAt
                      ? `Completed at ${heroRitual.completedAt} • Felt ${heroRitual.reaction || 'Helped'}`
                      : heroRitual.subtitle}
                  </p>
                </header>

                {heroRitual.completed && (
                  <div className="flex items-center gap-1.5 flex-wrap" aria-label="How did it feel?">
                    <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant mr-1">
                      How it felt:
                    </span>
                    {reactionPills.map((tag) => {
                      const active = heroRitual.reaction === tag;
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setRitualReaction(heroRitual.id, tag)}
                          className={`px-2.5 py-1 rounded-full text-[12px] font-bold transition-colors ${
                            active
                              ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary'
                              : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                )}

                <footer className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('guide', { ritualId: heroRitual.id, dir: 'right' })}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-120"
                  >
                    <MaterialIcon name="play_arrow" className="text-[18px]" />
                    <span className="text-[15px] font-bold whitespace-nowrap">Guide Me</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleRitualDone(heroRitual.id)}
                    className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[12px] border transition-colors duration-120 ${
                      heroRitual.completed
                        ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-light-secondary/30'
                        : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <MaterialIcon
                      name="check_circle"
                      filled={heroRitual.completed}
                      className="text-[18px]"
                    />
                    <span className="text-[15px] font-bold whitespace-nowrap">
                      {heroRitual.completed ? 'Completed' : 'Mark Done'}
                    </span>
                  </button>
                </footer>
              </div>
            </article>
          </section>
        )}

        {/* Right Column on Desktop: Checklist + Water + Coming Up */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* Today's Checklist + Simple Water Tracker */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Today&apos;s Checklist
              </h2>
              <button
                type="button"
                onClick={() => setAddSheetOpen(true)}
                className="min-h-[40px] px-2 text-light-primary dark:text-dark-primary hover:underline text-[13px] font-bold"
              >
                + Add ritual
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {checklistRituals.map((item) => (
                <div
                  key={item.id}
                  className={`border rounded-[16px] p-3 flex items-center justify-between gap-3 transition-colors duration-120 ${
                    item.completed
                      ? 'bg-light-secondary-container/45 dark:bg-dark-secondary-container/35 border-light-secondary/30 dark:border-dark-secondary/30'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleRitualDone(item.id)}
                    aria-pressed={item.completed}
                    className="flex items-center gap-3 text-left min-w-0 flex-1 min-h-[44px]"
                  >
                    <span
                      className={`w-6 h-6 rounded-[6px] border-2 flex items-center justify-center shrink-0 transition-colors ${
                        item.completed
                          ? 'border-light-secondary dark:border-dark-secondary bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary'
                          : 'border-light-outline dark:border-dark-outline'
                      }`}
                    >
                      {item.completed && <MaterialIcon name="check" className="text-[15px]" />}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface block truncate">
                        {item.title}
                      </span>
                      <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant block truncate">
                        {item.completed && item.completedAt
                          ? `Done at ${item.completedAt}`
                          : item.subtitle}
                      </span>
                    </div>
                  </button>

                  {item.completed ? (
                    <button
                      type="button"
                      onClick={() => {
                        const nextOrder: ReactionTag[] = ['Helped', 'Calm', 'Irritated'];
                        const idx = nextOrder.indexOf(item.reaction || 'Helped');
                        setRitualReaction(item.id, nextOrder[(idx + 1) % nextOrder.length]);
                      }}
                      title="Tap to cycle reaction"
                      className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0"
                    >
                      {item.reaction || 'Helped'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigate('guide', { ritualId: item.id, dir: 'right' })}
                      aria-label={`Guide me through ${item.title}`}
                      className="w-10 h-10 rounded-full flex items-center justify-center text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high shrink-0"
                    >
                      <MaterialIcon name="play_arrow" className="text-[20px]" />
                    </button>
                  )}
                </div>
              ))}

              {/* Simple 1-Tap Water Row */}
              <div className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-h-[40px]">
                  <MaterialIcon
                    name="water_drop"
                    className="text-[19px] text-light-secondary dark:text-dark-secondary"
                  />
                  <span className="text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    Water: {state.waterGlasses} / {state.waterGoal} glasses
                  </span>
                </div>
                <button
                  type="button"
                  onClick={addWater}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container hover:bg-light-secondary hover:text-light-on-secondary dark:hover:bg-dark-secondary dark:hover:text-dark-on-secondary transition-colors duration-120 text-[13px] font-bold whitespace-nowrap"
                >
                  {state.waterGlasses >= state.waterGoal ? 'Reset' : '+1 glass'}
                </button>
              </div>
            </div>
          </section>

          {/* Coming Up (Remembered History & Next Due) */}
          <section className="flex flex-col gap-2" aria-label="Coming up intervals">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Coming Up
              </h2>
              <button
                type="button"
                onClick={() => navigate('intervals', { dir: 'right' })}
                className="min-h-[40px] px-2 text-light-primary dark:text-dark-primary hover:underline text-[13px] font-bold"
              >
                Manage
              </button>
            </div>

            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface block truncate">
                    Hair Tip Trim ({trimGoalLabel})
                  </span>
                  <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Last: {lastTrimLabel} •{' '}
                    {state.hairTrim.remindThreeDaysBefore ? 'Reminder 3d before' : 'No reminder'}
                  </span>
                </div>
                <span className="font-mono text-[12px] px-2.5 py-1 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                  {nextTrimLabel}
                </span>
              </div>

              {topBodyArea && (
                <div className="border-t border-light-outline-variant dark:border-dark-outline-variant pt-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface block truncate">
                      {topBodyArea.name} ({topBodyArea.method})
                    </span>
                    <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Last: {formatShortDate(topBodyArea.lastDoneIso)} • {topAreaDueText}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => logBodyAreaDone(topBodyArea.id)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-full text-[13px] font-bold shrink-0 transition-colors ${
                      topAreaDiff > 0
                        ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                        : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    }`}
                  >
                    {topAreaDiff > 0 ? 'Logged' : 'Log Done'}
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Add Ritual Sheet */}
      <BottomSheetModal
        open={addSheetOpen}
        onClose={() => setAddSheetOpen(false)}
        title="Add Daily Ritual"
      >
        <form onSubmit={handleAddSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="new-ritual-title" className="text-[13px] font-bold">
              Ritual name
            </label>
            <input
              id="new-ritual-title"
              type="text"
              required
              placeholder="e.g. Chamomile Eye Compress"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="new-ritual-time" className="text-[13px] font-bold">
                Preferred time
              </label>
              <input
                id="new-ritual-time"
                type="text"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="new-ritual-dur" className="text-[13px] font-bold">
                Minutes
              </label>
              <input
                id="new-ritual-dur"
                type="number"
                min={1}
                max={90}
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] tabular-nums"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[13px] font-bold">Area</span>
            <div className="grid grid-cols-3 gap-2">
              {(['face', 'hair', 'body'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNewCategory(cat)}
                  className={`min-h-[40px] rounded-[10px] border text-[13px] font-bold capitalize ${
                    newCategory === cat
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="new-ritual-note" className="text-[13px] font-bold">
              Product or recipe note
            </label>
            <input
              id="new-ritual-note"
              type="text"
              placeholder="e.g. Warm steep • 2 cotton pads"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] mt-1 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-bold text-[15px]"
          >
            Save Ritual
          </button>
        </form>
      </BottomSheetModal>
    </>
  );
};
