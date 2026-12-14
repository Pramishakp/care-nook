import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_CARE_NOOK_STATE } from '../data/seedData';
import {
  BodyAreaInterval,
  CareNookState,
  DiyRecipe,
  FocusGoal,
  JournalNoteEntry,
  JournalPhotoEntry,
  ReactionTag,
  ReminderTime,
  RitualItem,
  ScreenId,
  UserProfile,
} from '../types';
import { formatNowTimeLabel, formatShortDate, getTodayIso } from '../utils/dates';

const STORAGE_KEY = 'care_nook_state_v1';

const TAB_ORDER: Partial<Record<ScreenId, number>> = {
  today: 0,
  care: 1,
  diy: 2,
  journal: 3,
};

interface CareNookContextValue {
  state: CareNookState;
  screen: ScreenId;
  navDir: 'left' | 'right';
  activeGuidedRitualId: string | null;
  toastMessage: string | null;
  journalFocusTab: 'all' | 'insights';
  setJournalFocusTab: (tab: 'all' | 'insights') => void;
  navigate: (to: ScreenId, opts?: { ritualId?: string; dir?: 'left' | 'right'; journalTab?: 'all' | 'insights' }) => void;
  showToast: (msg: string) => void;
  toggleFocusGoal: (goal: FocusGoal) => void;
  setReminderPreference: (pref: ReminderTime) => void;
  completeOnboarding: (selectedStarterTitles: string[]) => void;
  replayOnboarding: () => void;
  toggleRitualDone: (ritualId: string, reaction?: ReactionTag) => void;
  setRitualReaction: (ritualId: string, reaction: ReactionTag) => void;
  addRitual: (input: {
    title: string;
    subtitle: string;
    timeLabel: string;
    durationMin: number;
    category: 'hair' | 'face' | 'body';
    linkedRecipeId?: string;
  }) => void;
  decrementRecipeUses: (recipeId: string) => void;
  addWater: () => void;
  resetWater: () => void;
  addRecipe: (input: {
    title: string;
    category: 'face' | 'hair' | 'body';
    prepTime: string;
    ingredientsSummary: string;
    instructions: string;
    allInPantry: boolean;
  }) => void;
  toggleRecipePantryItem: (recipeId: string, ingredientIndex: number) => void;
  scheduleRecipeToday: (recipe: DiyRecipe) => void;
  addJournalPhoto: (entry: Omit<JournalPhotoEntry, 'id' | 'dateLabel' | 'isoDate'>) => void;
  addJournalNote: (entry: Omit<JournalNoteEntry, 'id' | 'timestampLabel'>) => void;
  setTrimInterval: (days: number) => void;
  toggleTrimReminder: () => void;
  logTrimToday: () => void;
  setBodyAreaMethod: (areaId: string, method: 'Shave' | 'Wax') => void;
  logBodyAreaDone: (areaId: string) => void;
  addBodyArea: (name: string, method: 'Shave' | 'Wax', days: number) => void;
  toggleShelfProduct: (productId: string) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  refreshWeather: () => Promise<void>;
  exportRnbBackup: () => void;
  importRnbBackup: (file: File) => Promise<void>;
  isAiModalOpen: boolean;
  setAiModalOpen: (open: boolean) => void;
}

const CareNookContext = createContext<CareNookContextValue | null>(null);

function loadPersistedState(): CareNookState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CARE_NOOK_STATE;
    const parsed = JSON.parse(raw) as Partial<CareNookState>;
    return {
      ...INITIAL_CARE_NOOK_STATE,
      ...parsed,
      profile: {
        ...INITIAL_CARE_NOOK_STATE.profile,
        ...(parsed.profile || {}),
      },
      hairTrim: {
        ...INITIAL_CARE_NOOK_STATE.hairTrim,
        ...(parsed.hairTrim || {}),
      },
    };
  } catch {
    return INITIAL_CARE_NOOK_STATE;
  }
}

export const CareNookProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CareNookState>(() => loadPersistedState());
  const [screen, setScreen] = useState<ScreenId>(() =>
    loadPersistedState().onboardingCompleted ? 'today' : 'onboarding',
  );
  const [navDir, setNavDir] = useState<'left' | 'right'>('right');
  const [activeGuidedRitualId, setActiveGuidedRitualId] = useState<string | null>(
    'ritual-evening-wash',
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [journalFocusTab, setJournalFocusTab] = useState<'all' | 'insights'>('all');
  const [isAiModalOpen, setAiModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.profile.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.profile.theme]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate: CareNookContextValue['navigate'] = (to, opts) => {
    const curOrder = TAB_ORDER[screen];
    const nextOrder = TAB_ORDER[to];
    let computedDir: 'left' | 'right' = opts?.dir || 'right';
    if (!opts?.dir && curOrder !== undefined && nextOrder !== undefined) {
      computedDir = nextOrder < curOrder ? 'left' : 'right';
    }
    setNavDir(computedDir);
    if (opts?.ritualId) {
      setActiveGuidedRitualId(opts.ritualId);
    }
    if (opts?.journalTab) {
      setJournalFocusTab(opts.journalTab);
    } else if (to === 'journal') {
      setJournalFocusTab('all');
    }
    setScreen(to);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const toggleFocusGoal = (goal: FocusGoal) => {
    setState((prev) => {
      const exists = prev.focusGoals.includes(goal);
      const next = exists
        ? prev.focusGoals.filter((g) => g !== goal)
        : [...prev.focusGoals, goal];
      return { ...prev, focusGoals: next };
    });
  };

  const setReminderPreference = (pref: ReminderTime) => {
    setState((prev) => ({ ...prev, reminderPreference: pref }));
  };

  const completeOnboarding = (selectedStarterTitles: string[]) => {
    setState((prev) => {
      const updatedRituals = [...prev.rituals];
      if (
        selectedStarterTitles.includes('Hair Tip Trim Reminder') &&
        !updatedRituals.some((r) => r.id === 'ritual-trim-check')
      ) {
        updatedRituals.push({
          id: 'ritual-trim-check',
          title: 'Hair Ends Moisture Check',
          subtitle: '3-month trim goal • Apply 2 drops end seal',
          timeLabel: prev.reminderPreference === 'Morning' ? '8:30 AM' : '8:00 PM',
          durationMin: 3,
          category: 'hair',
          completed: false,
        });
      }
      return {
        ...prev,
        onboardingCompleted: true,
        rituals: updatedRituals,
      };
    });
    navigate('today', { dir: 'right' });
  };

  const replayOnboarding = () => {
    setState((prev) => ({ ...prev, onboardingCompleted: false }));
    navigate('onboarding', { dir: 'left' });
  };

  const toggleRitualDone = (ritualId: string, reaction?: ReactionTag) => {
    setState((prev) => {
      const nowTime = formatNowTimeLabel();
      const rituals = prev.rituals.map((r) => {
        if (r.id !== ritualId) return r;
        const nextDone = !r.completed;
        return {
          ...r,
          completed: nextDone,
          completedAt: nextDone ? nowTime : undefined,
          reaction: nextDone ? reaction || r.reaction || 'Helped' : r.reaction,
        };
      });
      return { ...prev, rituals };
    });
  };

  const setRitualReaction = (ritualId: string, reaction: ReactionTag) => {
    setState((prev) => ({
      ...prev,
      rituals: prev.rituals.map((r) => (r.id === ritualId ? { ...r, reaction } : r)),
    }));
    showToast(`Saved reaction: ${reaction}`);
  };

  const addRitual: CareNookContextValue['addRitual'] = (input) => {
    const newItem: RitualItem = {
      id: `ritual-${Date.now()}`,
      title: input.title,
      subtitle: input.subtitle || `${input.timeLabel} • Custom ritual`,
      timeLabel: input.timeLabel || '8:00 PM',
      durationMin: input.durationMin || 5,
      category: input.category,
      completed: false,
      linkedRecipeId: input.linkedRecipeId,
      steps: [
        {
          id: `step-${Date.now()}-1`,
          badge: 'Prepare & Apply',
          title: input.title,
          instruction:
            input.subtitle ||
            'Take your time and apply gently onto clean skin or hair. Observe how it feels afterward.',
          durationSec: Math.max(60, (input.durationMin || 5) * 60),
        },
      ],
    };
    setState((prev) => ({ ...prev, rituals: [...prev.rituals, newItem] }));
    showToast(`Added "${input.title}" to Today`);
  };

  const decrementRecipeUses = (recipeId: string) => {
    setState((prev) => ({
      ...prev,
      recipes: prev.recipes.map((r) =>
        r.id === recipeId && typeof r.usesLeft === 'number'
          ? { ...r, usesLeft: Math.max(0, r.usesLeft - 1) }
          : r,
      ),
    }));
  };

  const addWater = () => {
    setState((prev) => ({
      ...prev,
      waterGlasses: prev.waterGlasses < prev.waterGoal ? prev.waterGlasses + 1 : 0,
    }));
  };

  const resetWater = () => {
    setState((prev) => ({ ...prev, waterGlasses: 0 }));
  };

  const addRecipe: CareNookContextValue['addRecipe'] = (input) => {
    const ingredientsList = input.ingredientsSummary
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((name) => ({ name, inPantry: input.allInPantry }));

    const newRecipe: DiyRecipe = {
      id: `recipe-${Date.now()}`,
      title: input.title,
      category: input.category,
      prepTime: input.prepTime || '10 min',
      ingredientsSummary: input.ingredientsSummary,
      ingredients: ingredientsList,
      instructions: input.instructions,
      statusNote: input.allInPantry ? 'Ready to make' : 'Check pantry',
      usesLeft: 4,
      reaction: 'Calm',
    };
    setState((prev) => ({ ...prev, recipes: [newRecipe, ...prev.recipes] }));
    showToast(`Saved "${input.title}" to DIY Book`);
  };

  const toggleRecipePantryItem = (recipeId: string, ingredientIndex: number) => {
    setState((prev) => ({
      ...prev,
      recipes: prev.recipes.map((r) => {
        if (r.id !== recipeId) return r;
        const updated = r.ingredients.map((ing, idx) =>
          idx === ingredientIndex ? { ...ing, inPantry: !ing.inPantry } : ing,
        );
        const missing = updated.filter((i) => !i.inPantry).map((i) => i.name);
        return {
          ...r,
          ingredients: updated,
          statusNote:
            missing.length === 0 ? 'All in pantry' : `Need ${missing[0].split('(')[0].trim()}`,
        };
      }),
    }));
  };

  const scheduleRecipeToday = (recipe: DiyRecipe) => {
    setState((prev) => {
      const alreadyExists = prev.rituals.some(
        (r) => r.linkedRecipeId === recipe.id || r.title === recipe.title,
      );
      if (alreadyExists) return prev;
      const item: RitualItem = {
        id: `ritual-from-${recipe.id}-${Date.now()}`,
        title: recipe.title,
        subtitle: `DIY • ${recipe.prepTime} • ${recipe.statusNote}`,
        timeLabel: '8:30 PM',
        durationMin: parseInt(recipe.prepTime, 10) || 10,
        category: recipe.category,
        completed: false,
        linkedRecipeId: recipe.id,
        steps: [
          {
            id: `step-mix-${Date.now()}`,
            badge: 'Mix Fresh',
            title: `Mix ${recipe.title}`,
            instruction: recipe.ingredientsSummary,
            durationSec: 120,
          },
          {
            id: `step-apply-${Date.now()}`,
            badge: 'Apply & Rest',
            title: `Apply ${recipe.title} gently`,
            instruction: recipe.instructions,
            durationSec: (parseInt(recipe.prepTime, 10) || 10) * 60,
          },
        ],
      };
      return { ...prev, rituals: [...prev.rituals, item] };
    });
    showToast(`Added "${recipe.title}" to Today's Checklist`);
  };

  const addJournalPhoto: CareNookContextValue['addJournalPhoto'] = (entry) => {
    const iso = getTodayIso();
    const newPhoto: JournalPhotoEntry = {
      ...entry,
      id: `photo-${Date.now()}`,
      isoDate: iso,
      dateLabel: formatShortDate(iso),
    };
    setState((prev) => ({
      ...prev,
      journalPhotos: [newPhoto, ...prev.journalPhotos],
    }));
    showToast('Photo saved privately on this device');
  };

  const addJournalNote: CareNookContextValue['addJournalNote'] = (entry) => {
    const newNote: JournalNoteEntry = {
      ...entry,
      id: `note-${Date.now()}`,
      timestampLabel: `Today at ${formatNowTimeLabel()}`,
    };
    setState((prev) => ({
      ...prev,
      journalNotes: [newNote, ...prev.journalNotes],
    }));
    showToast('Reaction note saved');
  };

  const setTrimInterval = (days: number) => {
    setState((prev) => ({
      ...prev,
      hairTrim: { ...prev.hairTrim, intervalDays: days },
    }));
  };

  const toggleTrimReminder = () => {
    setState((prev) => ({
      ...prev,
      hairTrim: {
        ...prev.hairTrim,
        remindThreeDaysBefore: !prev.hairTrim.remindThreeDaysBefore,
      },
    }));
  };

  const logTrimToday = () => {
    const todayIso = getTodayIso();
    setState((prev) => ({
      ...prev,
      hairTrim: { ...prev.hairTrim, lastTrimIso: todayIso },
    }));
    showToast(`Logged trim on ${formatShortDate(todayIso)}`);
  };

  const setBodyAreaMethod = (areaId: string, method: 'Shave' | 'Wax') => {
    setState((prev) => ({
      ...prev,
      bodyAreas: prev.bodyAreas.map((a) => (a.id === areaId ? { ...a, method } : a)),
    }));
  };

  const logBodyAreaDone = (areaId: string) => {
    const todayIso = getTodayIso();
    setState((prev) => ({
      ...prev,
      bodyAreas: prev.bodyAreas.map((a) =>
        a.id === areaId ? { ...a, lastDoneIso: todayIso } : a,
      ),
    }));
    showToast('Logged done today');
  };

  const addBodyArea = (name: string, method: 'Shave' | 'Wax', days: number) => {
    const newArea: BodyAreaInterval = {
      id: `area-${Date.now()}`,
      name,
      method,
      shaveDays: method === 'Shave' ? days : 4,
      waxDays: method === 'Wax' ? days : 21,
      lastDoneIso: getTodayIso(),
      reminderText: '1 day before',
    };
    setState((prev) => ({ ...prev, bodyAreas: [...prev.bodyAreas, newArea] }));
    showToast(`Added ${name} interval`);
  };

  const toggleShelfProduct = (productId: string) => {
    setState((prev) => {
      const exists = prev.shelfIds.includes(productId);
      const shelfIds = exists
        ? prev.shelfIds.filter((id) => id !== productId)
        : [...prev.shelfIds, productId];
      return { ...prev, shelfIds };
    });
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const refreshWeather = async () => {
    const city = state.profile.city.trim();
    if (!city) return;
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
      );
      if (!geoRes.ok) throw new Error('Geocoding unavailable');
      const geoData = await geoRes.json();
      const loc = geoData?.results?.[0];
      if (!loc) {
        showToast(`Could not find weather for "${city}"`);
        return;
      }
      const wxRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,relative_humidity_2m`,
      );
      if (!wxRes.ok) throw new Error('Forecast unavailable');
      const wxData = await wxRes.json();
      const tempC = Math.round(wxData?.current?.temperature_2m ?? state.profile.weatherTempC);
      const humidity = Math.round(
        wxData?.current?.relative_humidity_2m ?? state.profile.weatherHumidity,
      );

      let summary = 'Mild & balanced today';
      let tip = 'Balanced air today—stick to your regular barrier routine.';
      if (tempC <= 12 && humidity >= 65) {
        summary = 'Cool & damp today';
        tip = 'Cool & damp today—care ideas and store picks adjust to your region.';
      } else if (humidity < 40) {
        summary = 'Dry air today';
        tip = 'Low humidity today—layer extra ceramide cream on damp skin and drink water.';
      } else if (tempC >= 25) {
        summary = 'Warm & bright today';
        tip = 'Warm weather today—use lightweight gel hydration and reapply gentle mineral SPF.';
      }

      updateProfile({
        city: loc.name || city,
        country: loc.country || state.profile.country,
        weatherTempC: tempC,
        weatherHumidity: humidity,
        weatherSummary: summary,
        weatherTip: tip,
      });
      showToast(`Updated weather for ${loc.name || city}: ${tempC}°C`);
    } catch {
      showToast('Offline mode: kept saved weather conditions');
    }
  };

  const exportRnbBackup = () => {
    const payload = JSON.stringify(
      {
        app: 'CareNook',
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2,
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `care-nook-backup-${getTodayIso()}.rnb`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    updateProfile({ lastSyncedLabel: `Exported ${formatNowTimeLabel()} • Local .rnb` });
    showToast('Downloaded .rnb backup file');
  };

  const importRnbBackup = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const incoming: Partial<CareNookState> = parsed?.data ? parsed.data : parsed;
      if (!incoming || !Array.isArray(incoming.rituals) || !incoming.profile) {
        showToast('Invalid .rnb backup file');
        return;
      }
      setState({
        ...INITIAL_CARE_NOOK_STATE,
        ...incoming,
        onboardingCompleted: true,
        profile: {
          ...INITIAL_CARE_NOOK_STATE.profile,
          ...incoming.profile,
        },
        hairTrim: {
          ...INITIAL_CARE_NOOK_STATE.hairTrim,
          ...(incoming.hairTrim || {}),
        },
      });
      showToast('Restored Care Nook backup');
      navigate('today', { dir: 'right' });
    } catch {
      showToast('Could not read .rnb backup file');
    }
  };

  return (
    <CareNookContext.Provider
      value={{
        state,
        screen,
        navDir,
        activeGuidedRitualId,
        toastMessage,
        journalFocusTab,
        setJournalFocusTab,
        navigate,
        showToast,
        toggleFocusGoal,
        setReminderPreference,
        completeOnboarding,
        replayOnboarding,
        toggleRitualDone,
        setRitualReaction,
        addRitual,
        decrementRecipeUses,
        addWater,
        resetWater,
        addRecipe,
        toggleRecipePantryItem,
        scheduleRecipeToday,
        addJournalPhoto,
        addJournalNote,
        setTrimInterval,
        toggleTrimReminder,
        logTrimToday,
        setBodyAreaMethod,
        logBodyAreaDone,
        addBodyArea,
        toggleShelfProduct,
        updateProfile,
        refreshWeather,
        exportRnbBackup,
        importRnbBackup,
        isAiModalOpen,
        setAiModalOpen,
      }}
    >
      {children}
    </CareNookContext.Provider>
  );
};

export function useCareNook(): CareNookContextValue {
  const ctx = useContext(CareNookContext);
  if (!ctx) throw new Error('useCareNook must be used inside CareNookProvider');
  return ctx;
}
