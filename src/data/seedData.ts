import { CareNookState, ShelfProduct } from '../types';

export const STITCH_IMAGES = {
  scalpOil:
    'https://lh3.googleusercontent.com/aida/ALJJyrBUhC7YUlNvJi0N94GiXd_N2MjtffySKavx7i_IkB0zuiLPLqN0EFwY_xEy1kgYKgRzx9UCZovpdaCe4bL77KNil2JFlsdbmC1EiZOecs1x8CRzQCyBv-5ap1c1zZOPoNvnI_77xogKe2X99ptIRh9aq7lEYu0rgtsEtNHbVZG756cx6HiwXek2znPmGObd1NYDs3yX_SxoLKSnCGi8d7A0bPa_s2bjThx4th5kLwnnyS52s9kZRMeyDdY4AAw2D5o',
  oatMask:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-JuVu7XyKayaI9ayCyCUyBAKTURQIhTDvz46ykvSna6kOTX2sTzJEpudYkWD3_f1sYHTY8o_TWUNFTfS9DGvMVvZhj37duvsgY__5ZWmf3JrAfFPT4_vdztnxUTMPbYW0x5cwhXH_WVP_D7ZhDqEmp5QbYDJRw33E9lhD8CaAS1R7lTalVFnk8FQtIGLYIHYoOdhlJS-LUuiEX3IIdYktcfJsQGK9C_iZDrybtt5flKcygEet4dUKqjfvmzVa',
  journalSkin:
    'https://lh3.googleusercontent.com/aida/ALJJyrBccWARQkjtvPue-FwFngAuA9uGO9wRtirGeFcbIEeuKTzsDtSXViI-oslDOs02RQuvYqbUqJt6pdxz-gq-t5An6zbRrAs-5P3xOBRnc4A0ptWup6R6VySZyXGWyABadc4mt5AOsUAJyU92_HlFm60UAnVV-DfHGycvVd6onUlpUPGDx_S6fo2TEydijwqBxSrv212A6OjZUIvsYvaTpEJE2t1CrhQ0ijty1WeSIoPArdSw81McR29FDghyVLhKdfcQD2o',
};

export interface RemedyItem {
  id: string;
  concern: 'Dandruff & Flakes' | 'Dry Skin' | 'Hair Fall' | 'Trim Reminder';
  title: string;
  meta: string;
  description: string;
  caution: string;
  category: 'face' | 'hair' | 'body';
  prepTime: string;
  ingredients: { name: string; inPantry: boolean }[];
}

export const REMEDIES_CATALOG: RemedyItem[] = [
  {
    id: 'rem-aloe-tea-tree',
    concern: 'Dandruff & Flakes',
    title: 'Aloe & Diluted Tea Tree Rinse',
    meta: '10 min pre-wash • Safe for wavy hair',
    description:
      '2 tbsp pure aloe gel, 1/4 cup warm water, 2 drops tea tree oil. Rinse cleanly before shampoo.',
    caution: 'Patch-test first if sensitive',
    category: 'hair',
    prepTime: '10 min',
    ingredients: [
      { name: 'Pure aloe gel (2 tbsp)', inPantry: true },
      { name: 'Warm water (1/4 cup)', inPantry: true },
      { name: 'Tea tree oil (2 drops)', inPantry: true },
    ],
  },
  {
    id: 'rem-oat-honey',
    concern: 'Dry Skin',
    title: 'Colloidal Oat & Raw Honey Soother',
    meta: '10 min calm mask • Fragrance-free',
    description:
      '2 tbsp finely ground oats, 1 tsp raw honey, 1 tbsp warm chamomile tea. Rinse with lukewarm water.',
    caution: 'Avoid hot water when rinsing',
    category: 'face',
    prepTime: '10 min',
    ingredients: [
      { name: 'Ground rolled oats (2 tbsp)', inPantry: true },
      { name: 'Raw honey (1 tsp)', inPantry: true },
      { name: 'Warm chamomile tea (1 tbsp)', inPantry: true },
    ],
  },
  {
    id: 'rem-rosemary-massage',
    concern: 'Hair Fall',
    title: 'Warm Rosemary & Jojoba Scalp Infusion',
    meta: '5 min massage • Lightweight slip',
    description:
      'Steep 2 fresh rosemary sprigs in 1/2 cup boiled water, cool, and blend with 4 drops jojoba oil before massaging.',
    caution: 'Keep away from eyes; massage with fingertips only',
    category: 'hair',
    prepTime: '12 min',
    ingredients: [
      { name: 'Fresh rosemary sprigs', inPantry: true },
      { name: 'Filtered water (1/2 cup)', inPantry: true },
      { name: 'Jojoba oil (4 drops)', inPantry: false },
    ],
  },
  {
    id: 'rem-split-end-dusting',
    concern: 'Trim Reminder',
    title: 'Micro-Dusting & Silk Leave-In Seal',
    meta: 'Every 3 months • Protects ends',
    description:
      'Smooth 2 drops squalane or argan oil onto damp ends after showering, and trim the lowest 1/4 inch every 12 weeks.',
    caution: 'Use sharp hair shears only—never household scissors',
    category: 'hair',
    prepTime: '15 min',
    ingredients: [
      { name: 'Squalane or argan oil (2 drops)', inPantry: true },
      { name: 'Wide-tooth wooden comb', inPantry: true },
    ],
  },
];

export const STORE_PRODUCTS_CATALOG: ShelfProduct[] = [
  {
    id: 'prod-nizoral',
    name: 'Nizoral 1% Shampoo',
    detail: 'Ketoconazole 1% • Use 2x weekly',
    benefit: 'Targets yeast-driven flakes',
    priceLabel: '~$16',
    concern: 'Dandruff & Flakes',
    sensitiveSafe: false,
  },
  {
    id: 'prod-vanicream',
    name: 'Vanicream Shampoo',
    detail: 'Zinc Pyrithione 2% • Fragrance-free',
    benefit: 'Matched to your sensitive skin',
    priceLabel: '~$14',
    concern: 'Dandruff & Flakes',
    sensitiveSafe: true,
  },
  {
    id: 'prod-aveeno-calm',
    name: 'Aveeno Calm + Restore Oat Gel',
    detail: 'Prebiotic oat & feverfew • Fragrance-free',
    benefit: 'Cools tight, dry cheeks',
    priceLabel: '~$21',
    concern: 'Dry Skin',
    sensitiveSafe: true,
  },
  {
    id: 'prod-cerave-cream',
    name: 'CeraVe Moisturizing Cream',
    detail: '3 essential ceramides • Hyaluronic acid',
    benefit: 'Locks barrier moisture in damp air',
    priceLabel: '~$18',
    concern: 'Dry Skin',
    sensitiveSafe: true,
  },
  {
    id: 'prod-ordinary-peptide',
    name: 'The Ordinary Multi-Peptide Serum',
    detail: 'Leave-in scalp drops • Lightweight water base',
    benefit: 'Supports denser-looking roots',
    priceLabel: '~$23',
    concern: 'Hair Fall',
    sensitiveSafe: true,
  },
  {
    id: 'prod-klorane-quinine',
    name: 'Klorane Strengthening Serum',
    detail: 'Quinine & Edelweiss • Non-greasy mist',
    benefit: 'Gentle root vitality support',
    priceLabel: '~$26',
    concern: 'Hair Fall',
    sensitiveSafe: false,
  },
  {
    id: 'prod-olaplex-7',
    name: 'Jojoba & Squalane End Seal Drops',
    detail: 'Cold-pressed lightweight lipid blend',
    benefit: 'Keeps tips soft between trims',
    priceLabel: '~$15',
    concern: 'Trim Reminder',
    sensitiveSafe: true,
  },
];

export const INITIAL_CARE_NOOK_STATE: CareNookState = {
  version: 1,
  onboardingCompleted: false,
  focusGoals: ['Calm dry skin'],
  reminderPreference: 'Evening',
  streakDays: 4,
  waterGlasses: 4,
  waterGoal: 8,
  rituals: [
    {
      id: 'ritual-evening-wash',
      title: 'Evening Wash & Scalp Oil',
      subtitle: 'Using Rosemary Scalp Mist • Calm last time',
      timeLabel: '7:30 PM',
      durationMin: 12,
      category: 'hair',
      completed: false,
      isHero: true,
      imageUrl: STITCH_IMAGES.scalpOil,
      imageAlt: 'Amber glass dropper bottle with fresh rosemary sprigs and wooden comb on warm stone',
      linkedRecipeId: 'recipe-rosemary-mist',
      steps: [
        {
          id: 'step-1',
          badge: 'Scalp Massage',
          title: 'Part hair into 4 sections and mist scalp gently',
          instruction:
            'Use fingertips—never nails—to massage in slow circles from temples to crown for 5 minutes.',
          durationSec: 300,
        },
        {
          id: 'step-2',
          badge: 'Gentle Shampoo Wash',
          title: 'Lather lukewarm water at the roots only',
          instruction:
            'Focus your gentle sulfate-free cleanser along the scalp line and let the suds glide over lengths without scrubbing ends.',
          durationSec: 240,
        },
        {
          id: 'step-3',
          badge: 'Cool Rinse & Blot',
          title: 'Finish with a cool rinse and soft cotton blot',
          instruction:
            'Rinse clean with cool-warm water for 60 seconds, then gently press out moisture with a soft microfiber or cotton tee.',
          durationSec: 180,
        },
      ],
    },
    {
      id: 'ritual-pm-barrier',
      title: 'PM Barrier Cream & Lip Balm',
      subtitle: '9:30 PM • Oat Ceramide Blend',
      timeLabel: '9:30 PM',
      durationMin: 4,
      category: 'face',
      completed: false,
      steps: [
        {
          id: 'pm-step-1',
          badge: 'Damp Press',
          title: 'Press oat ceramide cream onto slightly damp skin',
          instruction:
            'Warm a pea-sized amount between palms and press slowly across cheeks and forehead while skin still feels dewy.',
          durationSec: 120,
        },
        {
          id: 'pm-step-2',
          badge: 'Barrier Seal',
          title: 'Seal lips and dry corners with plain balm',
          instruction:
            'Apply a thin comforting layer over lips and around nostrils before sleep to guard against cool night air.',
          durationSec: 120,
        },
      ],
    },
    {
      id: 'ritual-am-cleanse',
      title: 'AM Gentle Cleanse & SPF',
      subtitle: 'Done at 8:15 AM',
      timeLabel: '8:00 AM',
      durationMin: 5,
      category: 'face',
      completed: true,
      completedAt: '8:15 AM',
      reaction: 'Helped',
      steps: [
        {
          id: 'am-step-1',
          badge: 'Lukewarm Splash',
          title: 'Rinse face with lukewarm water or milky cleanser',
          instruction:
            'Skip harsh foaming scrubs in the morning—use gentle finger strokes for 30 seconds and pat dry with a clean towel.',
          durationSec: 90,
        },
        {
          id: 'am-step-2',
          badge: 'Mineral Shield',
          title: 'Apply two finger-lengths of fragrance-free SPF',
          instruction:
            'Smooth evenly over face, ears, and neck so your skin barrier stays protected even on overcast days.',
          durationSec: 120,
        },
      ],
    },
  ],
  recipes: [
    {
      id: 'recipe-oat-honey',
      title: 'Oat & Honey Mask',
      category: 'face',
      prepTime: '10 min',
      ingredientsSummary: '2 tbsp ground oats, 1 tsp raw honey, 1 tbsp warm chamomile tea.',
      ingredients: [
        { name: 'Ground oats (2 tbsp)', inPantry: true },
        { name: 'Raw honey (1 tsp)', inPantry: true },
        { name: 'Warm chamomile tea (1 tbsp)', inPantry: true },
      ],
      instructions:
        'Whisk ground oats with warm chamomile tea until creamy, stir in raw honey, and leave on clean skin for 10 minutes before rinsing gently.',
      statusNote: 'Worked well last time',
      usesLeft: 5,
      imageUrl: STITCH_IMAGES.oatMask,
      imageAlt: 'Ceramic bowl of rolled oats with raw honey jar and wooden spoon',
      reaction: 'Helped',
    },
    {
      id: 'recipe-rosemary-mist',
      title: 'Rosemary Scalp Mist',
      category: 'hair',
      prepTime: '12 min',
      ingredientsSummary: 'Steeped fresh rosemary sprig infusion with 4 drops jojoba oil.',
      ingredients: [
        { name: 'Fresh rosemary sprigs', inPantry: true },
        { name: 'Filtered boiled water', inPantry: true },
        { name: 'Jojoba oil (4 drops)', inPantry: false },
      ],
      instructions:
        'Steep fresh rosemary sprigs in warm water for 15 minutes, strain into an amber dropper or mist bottle, and add 4 drops jojoba oil. Shake gently before each use.',
      statusNote: 'Need Jojoba oil',
      usesLeft: 3,
      reaction: 'Helped',
    },
  ],
  journalPhotos: [
    {
      id: 'photo-dec-13',
      dateLabel: 'Dec 13',
      isoDate: '2026-12-13',
      area: 'Face',
      reaction: 'Helped',
      caption: 'Oat mask calm finish',
      imageUrl: STITCH_IMAGES.journalSkin,
      imageAlt: 'Morning skin check-in photo',
    },
    {
      id: 'photo-dec-9',
      dateLabel: 'Dec 9',
      isoDate: '2026-12-09',
      area: 'Hair & Scalp',
      reaction: 'Helped',
      caption: 'Less scalp tightness',
      imageUrl: STITCH_IMAGES.scalpOil,
      imageAlt: 'Evening scalp routine entry',
    },
  ],
  journalNotes: [
    {
      id: 'note-am-cleanse',
      title: 'AM Gentle Cleanse & SPF',
      timestampLabel: 'Today at 8:15 AM • No irritation',
      note: 'Skin felt soft and balanced without tight cheeks.',
      reaction: 'Helped',
      area: 'Face',
    },
    {
      id: 'note-oat-evening',
      title: 'Oat & Honey Mask',
      timestampLabel: 'Dec 13 • Calm overnight barrier',
      note: 'Redness around nose settled within an hour.',
      reaction: 'Calm',
      area: 'Face',
    },
  ],
  hairTrim: {
    lastTrimIso: '2026-10-10',
    intervalDays: 90,
    remindThreeDaysBefore: true,
    goalLabel: 'Goal: Grow out',
  },
  bodyAreas: [
    {
      id: 'underarm',
      name: 'Underarms',
      method: 'Shave',
      shaveDays: 3,
      waxDays: 14,
      lastDoneIso: '2026-12-11',
      reminderText: 'Morning 8:00 AM',
    },
    {
      id: 'arms',
      name: 'Arms',
      method: 'Wax',
      shaveDays: 5,
      waxDays: 21,
      lastDoneIso: '2026-11-28',
      reminderText: '1 day before',
    },
    {
      id: 'legs',
      name: 'Legs',
      method: 'Wax',
      shaveDays: 4,
      waxDays: 28,
      lastDoneIso: '2026-11-25',
      reminderText: '1 day before',
    },
  ],
  shelfIds: ['prod-aveeno-calm'],
  profile: {
    name: 'Maya Lin',
    age: 28,
    gender: 'Woman',
    city: 'Portland',
    country: 'United States',
    weatherTempC: 9,
    weatherHumidity: 78,
    weatherSummary: 'Cool & damp today',
    weatherTip: 'Cool & damp today—care ideas and store picks adjust to your region.',
    skinType: 'Combination',
    hairType: 'Wavy',
    scalpType: 'Dry / occasional flakes',
    sensitiveSkin: true,
    autoSync: true,
    lastSyncedLabel: 'Last backed up today • Encrypted',
    theme: 'light',
  },
};
