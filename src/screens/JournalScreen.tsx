import React, { useState } from 'react';
import { BottomSheetModal, MaterialIcon, SafeImage } from '../components/AppPrimitives';
import { useCareNook } from '../store/useCareNookStore';
import { ReactionTag } from '../types';

export const JournalScreen: React.FC = () => {
  const { state, journalFocusTab, setJournalFocusTab, addJournalPhoto, addJournalNote } = useCareNook();

  const [photoSheet, setPhotoSheet] = useState(false);
  const [noteSheet, setNoteSheet] = useState(false);

  // New photo state
  const [photoArea, setPhotoArea] = useState<'Face' | 'Hair & Scalp' | 'Body'>('Face');
  const [photoReaction, setPhotoReaction] = useState<ReactionTag>('Helped');
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoUrlInput, setPhotoUrlInput] = useState('');

  // New note state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteArea, setNoteArea] = useState<'Face' | 'Hair & Scalp' | 'Body'>('Face');
  const [noteReaction, setNoteReaction] = useState<ReactionTag>('Helped');
  const [noteText, setNoteText] = useState('');

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoCaption.trim()) return;
    addJournalPhoto({
      area: photoArea,
      reaction: photoReaction,
      caption: photoCaption.trim(),
      imageUrl: photoUrlInput.trim() || state.journalPhotos[0]?.imageUrl || 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796',
      imageAlt: photoCaption.trim(),
    });
    setPhotoCaption('');
    setPhotoUrlInput('');
    setPhotoSheet(false);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteText.trim()) return;
    addJournalNote({
      title: noteTitle.trim(),
      area: noteArea,
      reaction: noteReaction,
      note: noteText.trim(),
    });
    setNoteTitle('');
    setNoteText('');
    setNoteSheet(false);
  };

  const reactionTags: ReactionTag[] = ['Helped', 'Calm', 'Irritated'];

  return (
    <div className="flex flex-col gap-6">
      {/* Heading + Focus Tabs */}
      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h1 className="font-headline text-[26px] leading-[32px] lg:text-[32px] lg:leading-[38px] font-semibold text-light-primary dark:text-dark-primary">
              Journal
            </h1>
            <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Private photos &amp; notes saved on your phone.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant text-[12px] shrink-0">
            <MaterialIcon name="lock" className="text-[15px]" />
            <span>Private</span>
          </span>
        </div>

        {/* Segmented Tab Switcher (All Entries vs Weekly Insights) */}
        <div className="flex items-center gap-1 p-1 bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-[14px]">
          <button
            type="button"
            onClick={() => setJournalFocusTab('all')}
            className={`flex-1 min-h-[40px] py-2 rounded-[10px] text-[13px] font-bold transition-colors ${
              journalFocusTab === 'all'
                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary shadow-sm'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
            }`}
          >
            Photos &amp; Notes
          </button>
          <button
            type="button"
            onClick={() => setJournalFocusTab('insights')}
            className={`flex-1 min-h-[40px] py-2 rounded-[10px] text-[13px] font-bold transition-colors ${
              journalFocusTab === 'insights'
                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary shadow-sm'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
            }`}
          >
            Weekly Insights
          </button>
        </div>

        {journalFocusTab === 'all' && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setPhotoSheet(true)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors"
            >
              <MaterialIcon name="photo_camera" className="text-[18px]" />
              <span className="text-[13px] font-bold whitespace-nowrap">Take Photo</span>
            </button>
            <button
              type="button"
              onClick={() => setNoteSheet(true)}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-[12px] bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low transition-colors"
            >
              <MaterialIcon name="note_add" className="text-[18px]" />
              <span className="text-[13px] font-bold whitespace-nowrap">+ Add Note</span>
            </button>
          </div>
        )}
      </section>

      {journalFocusTab === 'insights' ? (
        <section className="flex flex-col gap-4 rn-fade-up">
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-light-secondary dark:text-dark-secondary">
              <MaterialIcon name="insights" className="text-[22px]" />
              <h2 className="font-headline text-[18px] font-semibold text-light-primary dark:text-dark-primary">
                Weekly Routine Insights
              </h2>
            </div>
            <p className="text-[15px] leading-[22px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Based on your last 7 days of check-ins and reaction logs:
            </p>

            <ul className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-secondary mt-2 shrink-0" />
                <span className="text-[14px] leading-[20px] text-light-on-surface dark:text-dark-on-surface">
                  <strong>Oat &amp; Honey Mask</strong> was logged as <em>Helped</em> 4 times this week with zero irritation reported.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-secondary mt-2 shrink-0" />
                <span className="text-[14px] leading-[20px] text-light-on-surface dark:text-dark-on-surface">
                  <strong>Rosemary Scalp Mist</strong> successfully maintained root hydration through cool, damp weather in Portland.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-secondary mt-2 shrink-0" />
                <span className="text-[14px] leading-[20px] text-light-on-surface dark:text-dark-on-surface">
                  Water intake averaged <strong>7.2 glasses/day</strong>—close to your 8-glass goal.
                </span>
              </li>
            </ul>
          </div>
        </section>
      ) : (
        <>
          {/* Recent Photos Grid */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Recent Photos
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {state.journalPhotos.map((photo) => (
                <article
                  key={photo.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
                    <SafeImage
                      src={photo.imageUrl}
                      alt={photo.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={photo.area}
                    />
                  </div>
                  <div className="p-3 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
                        {photo.dateLabel}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container">
                        {photo.reaction}
                      </span>
                    </div>
                    <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
                      {photo.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Reaction Log / Notes */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Recent Notes
            </h2>
            <div className="flex flex-col gap-2">
              {state.journalNotes.map((note) => (
                <div
                  key={note.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface block truncate">
                      {note.title}
                    </span>
                    <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant block truncate">
                      {note.timestampLabel} • {note.note}
                    </span>
                  </div>
                  <span className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                    {note.reaction}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Take Photo Sheet */}
      <BottomSheetModal
        open={photoSheet}
        onClose={() => setPhotoSheet(false)}
        title="Capture Check-In Photo"
      >
        <form onSubmit={handleSavePhoto} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[13px] font-bold">Care Area</span>
            <div className="grid grid-cols-3 gap-1">
              {(['Face', 'Hair & Scalp', 'Body'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setPhotoArea(a)}
                  className={`min-h-[40px] rounded-[8px] border text-[12px] font-bold ${
                    photoArea === a
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[13px] font-bold">Reaction</span>
            <div className="grid grid-cols-3 gap-1">
              {reactionTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setPhotoReaction(tag)}
                  className={`min-h-[40px] rounded-[8px] border text-[12px] font-bold ${
                    photoReaction === tag
                      ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary border-light-secondary'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="photo-caption" className="text-[13px] font-bold">
              Caption / Note
            </label>
            <input
              id="photo-caption"
              type="text"
              required
              placeholder="e.g. Calm finish after oat mask"
              value={photoCaption}
              onChange={(e) => setPhotoCaption(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="photo-url" className="text-[13px] font-bold">
              Photo URL (optional)
            </label>
            <input
              id="photo-url"
              type="url"
              placeholder="https://..."
              value={photoUrlInput}
              onChange={(e) => setPhotoUrlInput(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] mt-1 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-light-on-primary font-bold text-[15px]"
          >
            Save Photo
          </button>
        </form>
      </BottomSheetModal>

      {/* Add Note Sheet */}
      <BottomSheetModal
        open={noteSheet}
        onClose={() => setNoteSheet(false)}
        title="Add Reaction Note"
      >
        <form onSubmit={handleSaveNote} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="note-title" className="text-[13px] font-bold">
              Routine or Product Title
            </label>
            <input
              id="note-title"
              type="text"
              required
              placeholder="e.g. Rosemary Scalp Mist"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-bold">Area</span>
              <select
                value={noteArea}
                onChange={(e) => setNoteArea(e.target.value as any)}
                className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
              >
                <option value="Face">Face</option>
                <option value="Hair & Scalp">Hair &amp; Scalp</option>
                <option value="Body">Body</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[13px] font-bold">Reaction</span>
              <select
                value={noteReaction}
                onChange={(e) => setNoteReaction(e.target.value as any)}
                className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
              >
                <option value="Helped">Helped</option>
                <option value="Calm">Calm</option>
                <option value="Irritated">Irritated</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="note-body" className="text-[13px] font-bold">
              Observation Note
            </label>
            <textarea
              id="note-body"
              rows={3}
              required
              placeholder="How did your skin or scalp feel after?"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px]"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] mt-1 rounded-[12px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-bold text-[15px]"
          >
            Save Note
          </button>
        </form>
      </BottomSheetModal>
    </div>
  );
};
