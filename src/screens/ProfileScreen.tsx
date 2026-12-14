import React, { useRef } from 'react';
import { MaterialIcon } from '../components/AppPrimitives';
import { ContextualShell } from '../components/AppShell';
import { useCareNook } from '../store/useCareNookStore';

export const ProfileScreen: React.FC = () => {
  const { state, navigate, updateProfile, refreshWeather, exportRnbBackup, importRnbBackup, replayOnboarding } =
    useCareNook();

  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <ContextualShell
      title="Profile"
      subtitle="Preferences, weather &amp; backup"
      backLabel="Back to Today"
      onBack={() => navigate('today', { dir: 'left' })}
      rightSlot={
        <button
          type="button"
          onClick={() => {
            void refreshWeather();
          }}
          className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-primary text-[13px] font-bold"
        >
          Save
        </button>
      }
    >
      {/* About You */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-4">
        <h2 className="font-headline text-[17px] leading-[23px] font-semibold text-light-primary dark:text-dark-primary">
          About You
        </h2>

        <div className="flex flex-col gap-1">
          <label htmlFor="profile-name" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
            Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={state.profile.name}
            onChange={(e) => updateProfile({ name: e.target.value })}
            className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="profile-age" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Age
            </label>
            <input
              id="profile-age"
              type="number"
              value={state.profile.age}
              onChange={(e) => updateProfile({ age: parseInt(e.target.value, 10) || 28 })}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface tabular-nums"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="profile-gender" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Gender
            </label>
            <select
              id="profile-gender"
              value={state.profile.gender}
              onChange={(e) => updateProfile({ gender: e.target.value })}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface"
            >
              <option value="Woman">Woman</option>
              <option value="Man">Man</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        </div>
      </section>

      {/* Region & Live Weather */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-[17px] leading-[23px] font-semibold text-light-primary dark:text-dark-primary">
            Region &amp; Weather
          </h2>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container">
            <MaterialIcon name="partly_cloudy_day" className="text-[16px]" />
            <span className="font-mono text-[12px] tabular-nums">
              {state.profile.weatherTempC}°C • {state.profile.weatherHumidity}%
            </span>
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="profile-city" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              City
            </label>
            <input
              id="profile-city"
              type="text"
              value={state.profile.city}
              onChange={(e) => updateProfile({ city: e.target.value })}
              onBlur={() => void refreshWeather()}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="profile-country" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Country
            </label>
            <input
              id="profile-country"
              type="text"
              value={state.profile.country}
              onChange={(e) => updateProfile({ country: e.target.value })}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface"
            />
          </div>
        </div>

        <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-balance">
          {state.profile.weatherTip}
        </p>
      </section>

      {/* Skin, Face, Hair & Scalp */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-4">
        <h2 className="font-headline text-[17px] leading-[23px] font-semibold text-light-primary dark:text-dark-primary">
          Skin, Hair &amp; Scalp
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="profile-skin" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Face / Skin
            </label>
            <select
              id="profile-skin"
              value={state.profile.skinType}
              onChange={(e) => updateProfile({ skinType: e.target.value as any })}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface"
            >
              <option value="Combination">Combination</option>
              <option value="Dry">Dry</option>
              <option value="Oily">Oily</option>
              <option value="Normal">Normal</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="profile-hair" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
              Hair Type
            </label>
            <select
              id="profile-hair"
              value={state.profile.hairType}
              onChange={(e) => updateProfile({ hairType: e.target.value as any })}
              className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface"
            >
              <option value="Wavy">Wavy</option>
              <option value="Straight">Straight</option>
              <option value="Curly">Curly</option>
              <option value="Coily">Coily</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="profile-scalp" className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
            Scalp
          </label>
          <select
            id="profile-scalp"
            value={state.profile.scalpType}
            onChange={(e) => updateProfile({ scalpType: e.target.value as any })}
            className="w-full rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2.5 text-[15px] text-light-on-surface dark:text-dark-on-surface"
          >
            <option value="Dry / occasional flakes">Dry / occasional flakes</option>
            <option value="Balanced">Balanced</option>
            <option value="Oily">Oily</option>
            <option value="Sensitive">Sensitive</option>
          </select>
        </div>

        <label className="flex items-center justify-between gap-3 pt-1 cursor-pointer min-h-[44px]">
          <span className="text-[15px] text-light-on-surface dark:text-dark-on-surface">
            Sensitive skin (avoid strong fragrance)
          </span>
          <input
            type="checkbox"
            checked={state.profile.sensitiveSkin}
            onChange={(e) => updateProfile({ sensitiveSkin: e.target.checked })}
            className="w-5 h-5 rounded-[4px] text-light-primary dark:text-dark-primary border-light-outline focus:ring-light-primary shrink-0"
          />
        </label>
      </section>

      {/* Appearance & Theme Switcher */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-3">
        <h2 className="font-headline text-[17px] leading-[23px] font-semibold text-light-primary dark:text-dark-primary">
          Appearance
        </h2>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[15px] text-light-on-surface dark:text-dark-on-surface">Dark Mode</span>
          <button
            type="button"
            onClick={() => updateProfile({ theme: state.profile.theme === 'dark' ? 'light' : 'dark' })}
            className="min-h-[40px] px-4 py-2 rounded-[10px] bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-bold text-light-primary dark:text-dark-primary"
          >
            {state.profile.theme === 'dark' ? 'Dark Enabled' : 'Light Enabled'}
          </button>
        </div>
      </section>

      {/* Backup & Restore (Cloud + Offline .rnb) */}
      <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-headline text-[17px] leading-[23px] font-semibold text-light-primary dark:text-dark-primary block">
              Backup &amp; Restore
            </span>
            <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Keep your rituals if you switch phones or reinstall
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0 text-[12px] font-bold">
            <MaterialIcon name="cloud_done" className="text-[16px]" />
            <span>Synced</span>
          </span>
        </div>

        <label className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-[12px] p-3 flex items-center justify-between gap-3 cursor-pointer">
          <div>
            <span className="text-[14px] font-bold text-light-on-surface dark:text-dark-on-surface block">
              Auto-sync to Google Drive / iCloud
            </span>
            <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant block">
              {state.profile.lastSyncedLabel}
            </span>
          </div>
          <input
            type="checkbox"
            checked={state.profile.autoSync}
            onChange={(e) => updateProfile({ autoSync: e.target.checked })}
            className="w-5 h-5 rounded-[4px] text-light-primary dark:text-dark-primary border-light-outline focus:ring-light-primary shrink-0"
          />
        </label>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Offline .rnb file copy
          </span>
          <div className="flex items-center gap-2 shrink-0">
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
              onClick={exportRnbBackup}
              className="min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-bold"
            >
              Export .rnb
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[40px] px-3.5 py-1.5 rounded-[10px] bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-bold"
            >
              Restore
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between">
          <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Onboarding tour
          </span>
          <button
            type="button"
            onClick={replayOnboarding}
            className="min-h-[36px] px-3 py-1 rounded-[8px] bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant text-[12px] font-bold"
          >
            Replay Welcome
          </button>
        </div>
      </section>

      {/* Share & Play Store Readiness */}
      <section className="bg-light-primary/5 dark:bg-dark-primary/10 border border-light-primary/20 dark:border-dark-primary/20 rounded-[16px] p-4 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-light-primary dark:text-dark-primary">
          <MaterialIcon name="share" className="text-[20px]" />
          <h2 className="font-headline text-[17px] leading-[23px] font-semibold">
            Share Care Nook
          </h2>
        </div>
        <p className="text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Spread the word on Instagram, TikTok, or WhatsApp to help friends build consistent skin and hair rituals!
        </p>
        <button
          type="button"
          onClick={() => {
            const text = `🌿 I'm keeping my skin and hair care habits on track with Care Nook! Check out my ${state.streakDays}-day streak and custom rituals. ✨`;
            if (navigator.clipboard) {
              navigator.clipboard.writeText(text);
              alert('Copied share message to clipboard!');
            }
          }}
          className="w-full min-h-[44px] rounded-[12px] bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-bold text-[15px] flex items-center justify-center gap-2 shadow-xs hover:opacity-90 transition-opacity"
        >
          <MaterialIcon name="content_copy" className="text-[18px]" />
          <span>Copy Share Message for Social</span>
        </button>
      </section>
    </ContextualShell>
  );
};
