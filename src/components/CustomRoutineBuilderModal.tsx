import React, { useState } from 'react';
import { BottomSheetModal, MaterialIcon } from '../components/AppPrimitives';
import { useCareNook } from '../store/useCareNookStore';
import { GuidedStepItem } from '../types';

export const CustomRoutineBuilderModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const { addRitual } = useCareNook();

  const [title, setTitle] = useState('');
  const [timeLabel, setTimeLabel] = useState('8:00 AM');
  const [category, setCategory] = useState<'face' | 'hair' | 'body'>('face');
  const [steps, setSteps] = useState<GuidedStepItem[]>([
    {
      id: 'step-1',
      badge: 'Step 1',
      title: 'Gentle Cleanse',
      instruction: 'Massage cleanser in circular motions for 30 seconds.',
      durationSec: 120,
    },
    {
      id: 'step-2',
      badge: 'Step 2',
      title: 'Hydration & Serum',
      instruction: 'Press lightweight hydrating essence or serum into damp skin.',
      durationSec: 120,
    },
  ]);

  const [newStepTitle, setNewStepTitle] = useState('');
  const [newStepInstr, setNewStepInstr] = useState('');

  const handleAddStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStepTitle.trim()) return;
    const nextIdx = steps.length + 1;
    setSteps([
      ...steps,
      {
        id: `step-${Date.now()}`,
        badge: `Step ${nextIdx}`,
        title: newStepTitle.trim(),
        instruction: newStepInstr.trim() || 'Apply gently as needed.',
        durationSec: 120,
      },
    ]);
    setNewStepTitle('');
    setNewStepInstr('');
  };

  const handleSaveRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const totalDuration = Math.round(steps.reduce((acc, s) => acc + s.durationSec, 0) / 60);

    addRitual({
      title: title.trim(),
      subtitle: `${timeLabel.trim()} • Custom multi-step routine (${steps.length} steps)`,
      timeLabel: timeLabel.trim(),
      durationMin: Math.max(3, totalDuration),
      category,
    });
    setTitle('');
    onClose();
  };

  return (
    <BottomSheetModal open={open} onClose={onClose} title="Custom Multi-Step Routine Builder">
      <form onSubmit={handleSaveRoutine} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="routine-title" className="text-[13px] font-bold">
            Routine Name (e.g. Morning Glow &amp; SPF, Evening Scalp Care)
          </label>
          <input
            id="routine-title"
            type="text"
            required
            placeholder="e.g. Morning Glow & Barrier Shield"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="routine-time" className="text-[13px] font-bold">
              Time / Schedule
            </label>
            <input
              id="routine-time"
              type="text"
              value={timeLabel}
              onChange={(e) => setTimeLabel(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[13px] font-bold">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            >
              <option value="face">Face</option>
              <option value="hair">Hair &amp; Scalp</option>
              <option value="body">Body</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <span className="text-[13px] font-bold">Routine Steps ({steps.length})</span>
          <div className="flex flex-col gap-2 max-h-44 overflow-y-auto pr-1">
            {steps.map((st, idx) => (
              <div
                key={st.id}
                className="bg-light-surface-container-low dark:bg-dark-surface-container rounded-[10px] p-2.5 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="text-[12px] font-bold text-light-primary dark:text-dark-primary block">
                    {st.badge}: {st.title}
                  </span>
                  <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant block truncate">
                    {st.instruction}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSteps(steps.filter((s) => s.id !== st.id))}
                  className="text-light-error hover:opacity-80 p-1"
                  aria-label="Remove step"
                >
                  <MaterialIcon name="delete" className="text-[16px]" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Step Mini Form */}
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[12px] p-3 flex flex-col gap-2 mt-1">
            <span className="text-[12px] font-bold text-light-on-surface dark:text-dark-on-surface">
              + Add another step
            </span>
            <input
              type="text"
              placeholder="Step title (e.g. Apply Peptide Drops)"
              value={newStepTitle}
              onChange={(e) => setNewStepTitle(e.target.value)}
              className="w-full rounded-[8px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant px-2.5 py-1.5 text-[13px]"
            />
            <input
              type="text"
              placeholder="Instructions / tips..."
              value={newStepInstr}
              onChange={(e) => setNewStepInstr(e.target.value)}
              className="w-full rounded-[8px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant px-2.5 py-1.5 text-[13px]"
            />
            <button
              type="button"
              onClick={handleAddStep}
              className="min-h-[36px] rounded-[8px] bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container text-[12px] font-bold mt-1"
            >
              Add Step
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] mt-2 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-bold text-[15px]"
        >
          Create Multi-Step Routine
        </button>
      </form>
    </BottomSheetModal>
  );
};
