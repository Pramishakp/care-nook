# Care Nook 🌿

Care Nook is a privacy-first, full-stack mobile web application designed to help users track personal skin, scalp, hair, and body care rituals, create natural DIY apothecary remedies, monitor weather-based skin tips, and receive intelligent recommendations from an integrated AI Care Expert.

---

## ✨ Key Features

- **Today Ritual Checklist**: Track morning, afternoon, and evening skin/hair care routines with 1-tap completion, reaction notes, and duration timers.
- **Consistency Streak Calendar**: Visual weekly streak tracker celebrating completed care days.
- **Custom Routine Builder**: Personalized multi-step checklist creator for tailored morning and evening regimens.
- **DIY Apothecary Book**: Natural mask and serum recipes with pantry ingredient checkers and batch-use counters.
- **Guided Step Timers**: Immersive step-by-step timers with haptic-friendly pacing for masks and treatments.
- **Private Photo & Note Journal**: Track skin and hair progress over time with encrypted local storage and photo logs.
- **Live Weather Integration**: Real-time Open-Meteo weather sync for city-specific humidity and temperature care tips.
- **AI Care Expert**: Powered by the Google GenAI SDK (`@google/genai` and `gemini-4-hydrogen`), offering personalized skincare and hair care advice.
- **Backup & Restore**: Offline-first `.rnb` file export/import support.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Vite.
- **Backend**: Node.js, Express, TypeScript (`tsx`).
- **AI Integration**: `@google/genai` (Server-side Gemini API integration).
- **Persistence**: LocalStorage with offline-first local state management.

---

## 🚀 Getting Started Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/care-nook.git
   cd care-nook
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY="your-gemini-api-key"
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```
