export type ScreenId =
  | 'onboarding'
  | 'onboarding-step2'
  | 'today'
  | 'care'
  | 'diy'
  | 'journal'
  | 'guide'
  | 'remedies'
  | 'intervals'
  | 'profile';

export type ReactionTag = 'Helped' | 'Calm' | 'Irritated';

export type FocusGoal = 'Calm dry skin' | 'Healthy scalp' | 'DIY recipes' | 'Photo journal';

export type ReminderTime = 'Morning' | 'Evening' | 'No alert';

export interface GuidedStepItem {
  id: string;
  badge: string;
  title: string;
  instruction: string;
  durationSec: number;
}

export interface RitualItem {
  id: string;
  title: string;
  subtitle: string;
  timeLabel: string;
  durationMin: number;
  category: 'hair' | 'face' | 'body';
  completed: boolean;
  completedAt?: string;
  reaction?: ReactionTag;
  isHero?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  linkedRecipeId?: string;
  steps?: GuidedStepItem[];
}

export interface DiyRecipe {
  id: string;
  title: string;
  category: 'face' | 'hair' | 'body';
  prepTime: string;
  ingredientsSummary: string;
  ingredients: { name: string; inPantry: boolean }[];
  instructions: string;
  statusNote: string;
  badgeText?: string;
  usesLeft?: number;
  imageUrl?: string;
  imageAlt?: string;
  reaction?: ReactionTag;
}

export interface JournalPhotoEntry {
  id: string;
  dateLabel: string;
  isoDate: string;
  area: 'Face' | 'Hair & Scalp' | 'Body';
  reaction: ReactionTag;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export interface JournalNoteEntry {
  id: string;
  title: string;
  timestampLabel: string;
  note: string;
  reaction: ReactionTag;
  area: 'Face' | 'Hair & Scalp' | 'Body';
}

export interface HairTrimState {
  lastTrimIso: string;
  intervalDays: number;
  remindThreeDaysBefore: boolean;
  goalLabel: string;
}

export interface BodyAreaInterval {
  id: string;
  name: string;
  method: 'Shave' | 'Wax';
  shaveDays: number;
  waxDays: number;
  lastDoneIso: string;
  reminderText: string;
}

export interface ShelfProduct {
  id: string;
  name: string;
  detail: string;
  benefit: string;
  priceLabel: string;
  concern: string;
  sensitiveSafe: boolean;
}

export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  city: string;
  country: string;
  weatherTempC: number;
  weatherHumidity: number;
  weatherSummary: string;
  weatherTip: string;
  skinType: 'Combination' | 'Dry' | 'Oily' | 'Normal';
  hairType: 'Wavy' | 'Straight' | 'Curly' | 'Coily';
  scalpType: 'Dry / occasional flakes' | 'Balanced' | 'Oily' | 'Sensitive';
  sensitiveSkin: boolean;
  autoSync: boolean;
  lastSyncedLabel: string;
  theme: 'light' | 'dark';
}

export interface CareNookState {
  version: number;
  onboardingCompleted: boolean;
  focusGoals: FocusGoal[];
  reminderPreference: ReminderTime;
  streakDays: number;
  waterGlasses: number;
  waterGoal: number;
  rituals: RitualItem[];
  recipes: DiyRecipe[];
  journalPhotos: JournalPhotoEntry[];
  journalNotes: JournalNoteEntry[];
  hairTrim: HairTrimState;
  bodyAreas: BodyAreaInterval[];
  shelfIds: string[];
  profile: UserProfile;
}
