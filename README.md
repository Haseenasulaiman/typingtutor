## FlowType Tutor – Typing Tutor Web App

FlowType Tutor is a full‑stack typing tutor inspired by Ratatype, with a modern, gamified UI.  
It includes guided lessons, real‑time typing tests, a progress dashboard, achievements, leaderboard, and certificate export.

### Project structure

- **backend** – Node.js/Express API with MongoDB (Mongoose)
  - `index.js` – Express app bootstrap and MongoDB connection
  - `models/User.js` – user, tests, achievements, streaks
  - `models/Lesson.js` – typing lessons content and finger hints
  - `routes/auth.js` – email/password registration and login (JWT)
  - `routes/typing.js` – lessons, test results, progress, leaderboard, certificate
  - `seedDemoData.js` – demo lessons + demo user seeding
- **frontend** – React SPA with Vite
  - `index.html`, `vite.config.mjs`
  - `src/main.jsx` – React/Vite entry
  - `src/App.jsx` – main shell & all pages (home, lessons, tests, games, dashboard, leaderboard, certificate)
  - `src/index.css` – modern, responsive, dark glass UI theme

### Prerequisites

- Node.js 18+ and npm
- MongoDB running locally (or a cloud MongoDB URI)

### Backend – setup & run

1. Open a terminal in the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies (already done if you ran the scaffold commands, but safe to repeat):

   ```bash
   npm install
   ```

3. Configure environment (optional). Create a `.env` file in `backend` if you want to override defaults:

   ```bash
   MONGO_URI=mongodb://localhost:27017/typing_tutor
   JWT_SECRET=your_long_random_secret_here
   PORT=5000
   ```

   If you skip this step, the app falls back to:

   - `MONGO_URI=mongodb://localhost:27017/typing_tutor`
   - `JWT_SECRET=typing_tutor_secret`
   - `PORT=5000`

4. Seed demo data (demo lessons + a sample user):

   ```bash
   npm run seed
   ```

   This will:

   - Clear existing `users` and `lessons` collections in the `typing_tutor` database
   - Insert:
     - 3 demo lessons (home row, top row, bottom row)
     - 1 demo user: `demo@typetutor.test` with a fake placeholder hash

   You can then register/login with your own email/password in the UI; the demo user is only for pre‑filled leaderboard/progress while you develop.

5. Start the backend API:

   ```bash
   npm run dev
   ```

   The API will be available at `http://localhost:5000` with routes:

   - `GET /` – health check
   - `POST /api/auth/register` – register (name, email, password)
   - `POST /api/auth/login` – login (email, password)
   - `GET /api/typing/lessons` – list lessons (auth required)
   - `GET /api/typing/progress` – user progress, tests, achievements (auth required)
   - `POST /api/typing/test` – save a typing test result (auth required)
   - `GET /api/typing/leaderboard` – top users by WPM/accuracy (auth required)
   - `GET /api/typing/certificate` – certificate eligibility + data (auth required)

### Frontend – setup & run

1. Open another terminal in the frontend folder:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite dev server:

   ```bash
   npm run dev
   ```

4. Open the URL printed by Vite (typically `http://localhost:5173`).  
   The Vite dev server proxies `/api` requests to `http://localhost:5000`, so backend and frontend work together automatically.

### Frontend pages & features

- **Home**
  - Hero section introducing FlowType Tutor.
  - Highlight chips: live WPM/accuracy, finger hints, progressive difficulty, gamified badges.
  - Metrics capsule (best WPM, best accuracy, streak) pulled from the logged‑in user.
  - Auth card with **Login/Register** toggle, bcrypt‑secured email/password auth.

- **Lessons**
  - Lesson list with difficulty tags (beginner/intermediate/advanced).
  - When you select a lesson, the right pane shows:
    - Lesson title + description
    - Finger placement hints (e.g. `Left pinky: A`, `Right index: J`)
    - Practice content text for that lesson

- **Typing Test**
  - Single‑passage typing test with:
    - Real‑time WPM calculation based on correct characters and elapsed time
    - Real‑time accuracy percentage
    - Character‑level highlighting:
      - Green for correct
      - Red + underline for incorrect
      - Underline caret for the current character
  - Difficulty selector (Beginner/Intermediate/Advanced) attached to saved test metadata.
  - Authenticated users automatically persist their results via `/api/typing/test`.

- **Games & Challenges**
  - UI for several gamified modes (Burst mode, Accuracy lock, Race the ghost, Flow marathon).
  - Each card describes the mechanic and is ready to wire to custom endpoints later.

- **Dashboard**
  - Simple mini‑chart (bar style) of recent WPM values.
  - List of your latest tests with time, difficulty, WPM, and accuracy.
  - Achievements section showing unlocked badges (e.g. 40 WPM, 60 WPM, 95% accuracy, 7‑day streak).

- **Leaderboard**
  - Top users ranked by `bestWpm` and `bestAccuracy`.
  - Gold/Silver/Bronze chips for the first three ranks.

- **Certificate**
  - Milestone requirement:
    - ≥ 40 WPM
    - ≥ 90% accuracy
    - ≥ 10 completed tests
  - If unlocked, you can download a text‑based certificate file summarizing your stats and issuance time.

### Demo dataset

Run:

```bash
cd backend
npm run seed
```

This populates:

- Lessons:
  - **Home Row Basics** – ASDF/J; finger hints
  - **Top Row Expansion** – QWER/UIOP focus
  - **Bottom Row Mastery** – ZXCV + M,./ focus
- Demo user:
  - Email: `demo@typetutor.test`
  - Password: (placeholder hash only; register your own user via UI for real logins)
  - 3 pre‑filled tests for realistic dashboard/leaderboard testing

### Notes & customization

- Update the color palette or typography in `frontend/src/index.css` to match your branding.
- The `Games` page currently presents conceptual modes. You can:
  - Add dedicated MongoDB models for game runs.
  - Extend `routes/typing.js` with separate endpoints per game mode.
- For production, configure:
  - Strong `JWT_SECRET`
  - Real password hashes (created via registration or a secure seed script)
  - CORS settings as appropriate

