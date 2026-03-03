import React, { useEffect, useMemo, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const API = axios.create({
  baseURL: "/api"
});

function useAuth() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("flowtype_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("flowtype_token") || "");

  const saveSession = (payload) => {
    if (!payload) {
      setUser(null);
      setToken("");
      localStorage.removeItem("flowtype_user");
      localStorage.removeItem("flowtype_token");
      return;
    }
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem("flowtype_user", JSON.stringify(payload.user));
    localStorage.setItem("flowtype_token", payload.token);
  };

  const isAuthenticated = !!user && !!token;

  const authHeader = useMemo(
    () => (token ? { Authorization: `Bearer ${token}` } : {}),
    [token]
  );

  return { user, token, isAuthenticated, saveSession, authHeader };
}

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("home");
  const [showMobileNav, setShowMobileNav] = useState(false);
  const auth = useAuth();

  useEffect(() => {
    if (location.pathname.startsWith("/lessons")) setActiveNav("lessons");
    else if (location.pathname.startsWith("/test")) setActiveNav("test");
    else if (location.pathname.startsWith("/games")) setActiveNav("games");
    else if (location.pathname.startsWith("/dashboard")) setActiveNav("dashboard");
    else if (location.pathname.startsWith("/leaderboard")) setActiveNav("leaderboard");
    else if (location.pathname.startsWith("/certificate")) setActiveNav("certificate");
    else setActiveNav("home");
  }, [location.pathname]);

  const initials = auth.user?.name
    ? auth.user.name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "TT";

  const navItems = [
    { id: "home", label: "Home", icon: "◎", path: "/" },
    { id: "lessons", label: "Lessons", icon: "⌨", path: "/lessons" },
    { id: "test", label: "Typing Test", icon: "⏱", path: "/test" },
    { id: "games", label: "Games", icon: "★", path: "/games" },
    { id: "dashboard", label: "Progress", icon: "📈", path: "/dashboard" },
    { id: "leaderboard", label: "Leaderboard", icon: "🏆", path: "/leaderboard" },
    { id: "certificate", label: "Certificate", icon: "📄", path: "/certificate" }
  ];

  const handleNavClick = (item) => {
    setActiveNav(item.id);
    navigate(item.path);
    setShowMobileNav(false);
  };

  return (
    <>
      <header className="mobile-header">
        <div className="mobile-header-inner">
          <div className="sidebar-brand">
            <div className="brand-orb">
              <div className="brand-orb-inner" />
            </div>
            <div>
              <div className="brand-text-main">FlowType Tutor</div>
              <div className="brand-text-sub">Touch typing, leveled up.</div>
            </div>
          </div>
          <button
            className="mobile-menu-toggle"
            onClick={() => setShowMobileNav((v) => !v)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>
        {showMobileNav && (
          <nav className="nav-links" style={{ marginTop: "0.8rem" }}>
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${activeNav === item.id ? "active" : ""}`}
                onClick={() => handleNavClick(item)}
              >
                <span className="icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        )}
      </header>

      <div className="app-shell">
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-orb">
              <div className="brand-orb-inner" />
            </div>
            <div>
              <div className="brand-text-main">FlowType Tutor</div>
              <div className="brand-text-sub">Ratatype-style, reimagined.</div>
            </div>
          </div>

          <nav className="nav-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${activeNav === item.id ? "active" : ""}`}
                onClick={() => handleNavClick(item)}
              >
                <span className="icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div>Track WPM, accuracy, and streaks across tests.</div>
            <div style={{ marginTop: "0.3rem" }}>
              <strong>Tip:</strong> Aim for steady accuracy first, then speed.
            </div>
          </div>
        </aside>

        <main className="main-panel">
          <div className="top-bar">
            <div className="top-bar-left">
              <div className="top-title">
                {activeNav === "home" && "Welcome to FlowType Tutor"}
                {activeNav === "lessons" && "Typing Lessons"}
                {activeNav === "test" && "Typing Test"}
                {activeNav === "games" && "Typing Games & Challenges"}
                {activeNav === "dashboard" && "Your Progress Dashboard"}
                {activeNav === "leaderboard" && "Global Leaderboard"}
                {activeNav === "certificate" && "Typing Certificate"}
              </div>
              <div className="top-subtitle">
                {activeNav === "home" &&
                  "Learn touch typing with guided lessons, real-time metrics, and gamified progress."}
                {activeNav === "lessons" &&
                  "Follow home-row-first lessons with finger hints and smooth transitions."}
                {activeNav === "test" &&
                  "Measure your WPM and accuracy in real-time with visual feedback."}
                {activeNav === "games" &&
                  "Turn practice into play with focused mini-challenges."}
                {activeNav === "dashboard" &&
                  "Explore charts, streaks, and achievements that show your growth."}
                {activeNav === "leaderboard" &&
                  "Climb the ranks and compare your stats with other typists."}
                {activeNav === "certificate" &&
                  "Hit milestones to unlock and download your personalized certificate."}
              </div>
            </div>

            <div className="user-pill">
              <div
                className="user-avatar"
                style={{ background: auth.user?.avatarColor || "#4f46e5" }}
              >
                {initials}
              </div>
              <div className="user-meta">
                <div className="user-name">
                  {auth.user?.name || "Guest"}
                  {auth.isAuthenticated && <span> ·</span>}
                </div>
                <div className="user-tagline">
                  {auth.isAuthenticated
                    ? "Keep your streak alive."
                    : "Sign in to save your stats."}
                </div>
              </div>
              {auth.isAuthenticated ? (
                <span className="badge-pill">Signed in</span>
              ) : (
                <span className="badge-pill">Guest mode</span>
              )}
            </div>
          </div>

          <Routes>
            <Route path="/" element={<HomePage api={API} auth={auth} />} />
            <Route path="/lessons" element={<LessonsPage api={API} auth={auth} />} />
            <Route path="/test" element={<TestPage api={API} auth={auth} />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/dashboard" element={<DashboardPage api={API} auth={auth} />} />
            <Route
              path="/leaderboard"
              element={<LeaderboardPage api={API} auth={auth} />}
            />
            <Route
              path="/certificate"
              element={<CertificatePage api={API} auth={auth} />}
            />
          </Routes>
        </main>
      </div>
    </>
  );
}

function HomePage({ api, auth }) {
  const navigate = useNavigate();

  return (
    <div className="content-grid">
      <section className="card">
        <div className="hero-banner">
          <div>
            <h1 className="hero-title">
              Train your{" "}
              <span className="hero-gradient">
                flow-state typing
              </span>{" "}
              with real-time feedback.
            </h1>
            <p className="hero-copy">
              FlowType Tutor blends Ratatype-style drills with a modern, focused layout. Learn
              touch typing with finger-guided lessons, live accuracy, and rewarding milestones.
            </p>
            <div className="hero-pills">
              <span className="hero-pill">Live WPM & accuracy</span>
              <span className="hero-pill">Finger placement hints</span>
              <span className="hero-pill">Progressive difficulty</span>
              <span className="hero-pill">Gamified badges</span>
            </div>
            <div className="hero-actions">
              <button
                className="btn-primary"
                onClick={() => navigate("/test")}
              >
                Start a 1‑minute test
              </button>
              <button
                className="btn-ghost"
                onClick={() => navigate("/lessons")}
              >
                Explore lessons & games
              </button>
            </div>
          </div>
          <div className="keyboard-orbit">
            <div className="planet" />
            <div className="orbit-ring">
              <div className="orbit-dot" />
              <div>
                <div className="metric-tag">Today&apos;s focus</div>
                <div className="metric-value">Smooth home-row precision</div>
              </div>
              <span className="kbd">ASDF · JKL;</span>
            </div>
            <div className="metrics-row">
              <div className="metric-card">
                <div className="metric-label">Personal best</div>
                <div className="metric-main">
                  {auth.user?.bestWpm || 0} WPM
                </div>
                <div className="metric-sub">
                  Accuracy {auth.user?.bestAccuracy || 0}%
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-label">Daily streak</div>
                <div className="metric-main">
                  {auth.user?.streakDays || 0} days
                </div>
                <div className="metric-sub">Consistency journey</div>
              </div>
              <div className="metric-card">
                <div className="metric-label">Session mode</div>
                <div className="metric-main">Guided Tutor</div>
                <div className="metric-sub">Adaptive hints on</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Sign in & save your stats</div>
            <div className="card-subtitle">
              Create a free account to sync your history, badges, and leaderboard rank.
            </div>
          </div>
        </div>
        <AuthPanel api={api} auth={auth} />
      </section>
    </div>
  );
}

function AuthPanel({ api, auth }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        const res = await api.post("/auth/register", { name, email, password });
        auth.saveSession(res.data);
      } else {
        const res = await api.post("/auth/login", { email, password });
        auth.saveSession(res.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    auth.saveSession(null);
  };

  if (auth.isAuthenticated) {
    return (
      <div className="auth-panel">
        <div>Welcome back, <strong>{auth.user.name}</strong>.</div>
        <div className="badge-row">
          <span className="badge highlight">WPM best: {auth.user.bestWpm}</span>
          <span className="badge">Accuracy best: {auth.user.bestAccuracy}%</span>
          <span className="badge">Streak: {auth.user.streakDays} days</span>
        </div>
        <div className="auth-footer">
          <span>Ready to continue where you left off.</span>
          <button className="btn-ghost" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="auth-panel" onSubmit={handleSubmit}>
      <div className="auth-toggle">
        <button
          type="button"
          className={mode === "login" ? "active" : ""}
          onClick={() => setMode("login")}
        >
          Login
        </button>
        <button
          type="button"
          className={mode === "register" ? "active" : ""}
          onClick={() => setMode("register")}
        >
          Register
        </button>
      </div>

      <div className="auth-fields">
        {mode === "register" && (
          <label className="field-label">
            Name
            <input
              className="field-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
            />
          </label>
        )}
        <label className="field-label">
          Email
          <input
            className="field-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>
        <label className="field-label">
          Password
          <input
            className="field-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 characters"
            required
          />
          <div className="field-hint">
            {mode === "register"
              ? "We encrypt your password using bcrypt."
              : "Use the password you registered with."}
          </div>
        </label>
      </div>

      {error && <div className="error-text">{error}</div>}

      <div className="auth-footer">
        <span>{mode === "login" ? "New here? Switch to register." : "Already have an account? Switch to login."}</span>
        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
        </button>
      </div>
    </form>
  );
}

function LessonsPage({ api, auth }) {
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.isAuthenticated) return;
    let cancelled = false;
    api
      .get("/typing/lessons", { headers: auth.authHeader })
      .then((res) => {
        if (!cancelled) {
          setLessons(res.data);
          setSelectedLesson(res.data[0] || null);
        }
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Could not load lessons.");
      });
    return () => {
      cancelled = true;
    };
  }, [api, auth.isAuthenticated, auth.authHeader]);

  return (
    <div className="layout-columns">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Lessons roadmap</div>
            <div className="card-subtitle">
              Start with home row, then unlock top/bottom-row mastery.
            </div>
          </div>
        </div>
        <div className="list">
          {lessons.map((lesson) => (
            <button
              key={lesson._id}
              className="list-item"
              onClick={() => setSelectedLesson(lesson)}
            >
              <div className="list-item-main">
                <div className="list-item-title">{lesson.title}</div>
                <div className="list-item-sub">{lesson.description}</div>
              </div>
              <div>
                <span className="list-item-tag">
                  {lesson.difficulty === "beginner" && "Beginner"}
                  {lesson.difficulty === "intermediate" && "Intermediate"}
                  {lesson.difficulty === "advanced" && "Advanced"}
                </span>
              </div>
            </button>
          ))}
          {!lessons.length && (
            <div className="card-subtitle">
              {auth.isAuthenticated
                ? "No lessons loaded yet. Run the backend seed script to add demo lessons."
                : "Sign in to load personalized lesson plans."}
            </div>
          )}
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              {selectedLesson ? selectedLesson.title : "Select a lesson"}
            </div>
            <div className="card-subtitle">
              Focus on relaxed hand position. Don&apos;t look at the keyboard.
            </div>
          </div>
        </div>
        {selectedLesson ? (
          <LessonPractice lesson={selectedLesson} />
        ) : (
          <div className="card-subtitle">
            Choose a lesson on the left to see its guidance and practice text.
          </div>
        )}
        {error && <div className="error-text">{error}</div>}
      </section>
    </div>
  );
}

function LessonPractice({ lesson }) {
  const { input, stats, handleChange } = useTypingEngine(lesson.content || "", null);

  return (
    <>
      <div className="chip-row">
        {lesson.fingerHints?.map((hint, idx) => (
          <span key={idx} className="chip">
            {hint}
          </span>
        ))}
      </div>
      <div className="typing-shell" style={{ marginTop: "0.7rem" }}>
        <div className="typing-target">
          {lesson.content.split("").map((ch, idx) => {
            const typed = input[idx];
            const isCurrent = idx === input.length;
            let className = "char";
            if (typed != null) {
              className += typed === ch ? " correct" : " incorrect";
            } else if (isCurrent) {
              className += " current";
            }
            return (
              <span key={idx} className={className}>
                {ch}
              </span>
            );
          })}
        </div>
        <textarea
          className="typing-input"
          rows={3}
          placeholder="Type the lesson text here without looking at the keyboard..."
          value={input}
          onChange={(e) => handleChange(e.target.value)}
        />
        <div className="status-row">
          <span className="status-pill">
            <span className="status-dot" />
            <span>{stats.wpm} WPM</span>
          </span>
          <span className="status-pill">Accuracy {stats.accuracy}%</span>
          <span className="status-pill">
            {stats.typedChars}/{stats.totalChars} characters
          </span>
        </div>
      </div>
    </>
  );
}

function useTypingEngine(text, onFinish) {
  const [input, setInput] = useState("");
  const [startedAt, setStartedAt] = useState(null);
  const [endedAt, setEndedAt] = useState(null);

  const stats = useMemo(() => {
    const totalChars = text.length;
    const typedChars = input.length;
    let correctChars = 0;
    for (let i = 0; i < typedChars; i++) {
      if (input[i] === text[i]) correctChars++;
    }
    const accuracy = typedChars ? Math.round((correctChars / typedChars) * 100) : 100;

    const minutes =
      startedAt && (endedAt || input.length > 0)
        ? ((endedAt || Date.now()) - startedAt) / 1000 / 60
        : 0;
    const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;

    return {
      totalChars,
      typedChars,
      correctChars,
      accuracy,
      wpm,
      finished: typedChars >= totalChars
    };
  }, [text, input, startedAt, endedAt]);

  useEffect(() => {
    if (stats.finished && !endedAt) {
      setEndedAt(Date.now());
      onFinish?.(stats);
    }
  }, [stats, endedAt, onFinish]);

  const handleChange = (value) => {
    if (!startedAt && value.length > 0) {
      setStartedAt(Date.now());
    }
    if (stats.finished) return;
    setInput(value);
  };

  return { input, stats, handleChange };
}

function TestPage({ api, auth }) {
  const sampleText =
    "Practice typing with calm, even keystrokes. Focus on accuracy first, then let speed follow.";

  const [difficulty, setDifficulty] = useState("beginner");
  const [status, setStatus] = useState("");
  const [lastResult, setLastResult] = useState(null);

  const { input, stats, handleChange } = useTypingEngine(sampleText, async (s) => {
    setLastResult(s);
    setStatus("Saving test result...");
    if (!auth.isAuthenticated) {
      setStatus("Sign in to save this result to your dashboard.");
      return;
    }
    try {
      await api.post(
        "/typing/test",
        {
          wpm: s.wpm,
          accuracy: s.accuracy,
          difficulty,
          lessonId: null
        },
        { headers: auth.authHeader }
      );
      setStatus("Result saved! Check your dashboard for updated charts.");
    } catch (err) {
      setStatus(err.response?.data?.message || "Could not save result.");
    }
  });

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Live typing test</div>
          <div className="card-subtitle">
            Type the passage below. We&apos;ll track WPM and accuracy in real time.
          </div>
        </div>
        <div className="pill-toolbar">
          <button
            className={`pill-button ${difficulty === "beginner" ? "active" : ""}`}
            onClick={() => setDifficulty("beginner")}
          >
            Beginner
          </button>
          <button
            className={`pill-button ${difficulty === "intermediate" ? "active" : ""}`}
            onClick={() => setDifficulty("intermediate")}
          >
            Intermediate
          </button>
          <button
            className={`pill-button ${difficulty === "advanced" ? "active" : ""}`}
            onClick={() => setDifficulty("advanced")}
          >
            Advanced
          </button>
        </div>
      </div>

      <div className="typing-shell">
        <div className="typing-target">
          {sampleText.split("").map((ch, idx) => {
            const typed = input[idx];
            const isCurrent = idx === input.length;
            let className = "char";
            if (typed != null) {
              className += typed === ch ? " correct" : " incorrect";
            } else if (isCurrent) {
              className += " current";
            }
            return (
              <span key={idx} className={className}>
                {ch}
              </span>
            );
          })}
        </div>
        <textarea
          className="typing-input"
          rows={3}
          placeholder="Start typing here..."
          value={input}
          onChange={(e) => handleChange(e.target.value)}
        />
        <div className="status-row">
          <span className="status-pill">
            <span className="status-dot" />
            <span>{stats.wpm} WPM</span>
          </span>
          <span className="status-pill">
            Accuracy {stats.accuracy}%
          </span>
          <span className="status-pill">
            {stats.typedChars}/{stats.totalChars} characters
          </span>
          {stats.finished && <span className="status-pill">Completed!</span>}
        </div>
        {status && <div className="card-subtitle" style={{ marginTop: "0.4rem" }}>{status}</div>}
      </div>

      {lastResult && (
        <div className="chart-placeholder">
          Latest test: <strong>{lastResult.wpm} WPM</strong> at{" "}
          <strong>{lastResult.accuracy}% accuracy</strong>. Keep going to push this higher!
        </div>
      )}
    </div>
  );
}

function GamesPage() {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Typing games & challenges</div>
          <div className="card-subtitle">
            Turn drills into quick games that sharpen precision under light pressure.
          </div>
        </div>
      </div>
      <div className="gamemode-grid">
        <div className="gamemode-card" onClick={() => navigate("/test")}>
          <div className="gamemode-header">
            <span className="gamemode-icon">⚡</span>
            <span className="gamemode-difficulty">Burst mode</span>
          </div>
          <div className="gamemode-copy">
            Type as many words as you can in short, 15‑second bursts. Great for warming up.
          </div>
          <div className="gamemode-footer">
            <span className="tag-soft">Micro-sprints</span>
            <span className="kbd">Coming soon</span>
          </div>
        </div>
        <div className="gamemode-card" onClick={() => navigate("/test")}>
          <div className="gamemode-header">
            <span className="gamemode-icon">🎯</span>
            <span className="gamemode-difficulty">Accuracy lock</span>
          </div>
          <div className="gamemode-copy">
            Maintain 97%+ accuracy; one big mistake and the round ends. Ideal for perfection drills.
          </div>
          <div className="gamemode-footer">
            <span className="tag-soft">Precision mode</span>
            <span className="kbd">Prototype</span>
          </div>
        </div>
        <div className="gamemode-card" onClick={() => navigate("/test")}>
          <div className="gamemode-header">
            <span className="gamemode-icon">🏁</span>
            <span className="gamemode-difficulty">Race the ghost</span>
          </div>
          <div className="gamemode-copy">
            Race against your previous best run as a ghost progress bar.
          </div>
          <div className="gamemode-footer">
            <span className="tag-soft">Ghost replay</span>
            <span className="kbd">Planned</span>
          </div>
        </div>
        <div className="gamemode-card" onClick={() => navigate("/test")}>
          <div className="gamemode-header">
            <span className="gamemode-icon">🌊</span>
            <span className="gamemode-difficulty">Flow marathon</span>
          </div>
          <div className="gamemode-copy">
            Longer passages that reward steady rhythm over raw speed spikes.
          </div>
          <div className="gamemode-footer">
            <span className="tag-soft">Endurance</span>
            <span className="kbd">Concept</span>
          </div>
        </div>
      </div>
      <div className="chart-placeholder">
        These game modes are UI-ready concepts. You can progressively wire them up to additional
        backend endpoints if you want fully separate scoring logic per mode.
      </div>
    </div>
  );
}

function DashboardPage({ api, auth }) {
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.isAuthenticated) return;
    let cancelled = false;
    api
      .get("/typing/progress", { headers: auth.authHeader })
      .then((res) => {
        if (!cancelled) setProgress(res.data);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Could not load progress.");
      });
    return () => {
      cancelled = true;
    };
  }, [api, auth.isAuthenticated, auth.authHeader]);

  const tests = progress?.tests || [];
  const lastTests = tests.slice(-4).reverse();

  return (
    <div className="layout-columns">
      <section className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Trend snapshot</div>
            <div className="card-subtitle">
              Recent tests mapped into a simple mini-chart for quick at-a-glance insight.
            </div>
          </div>
        </div>
        {auth.isAuthenticated ? (
          <>
            <div className="chart-row">
              {lastTests.map((t, idx) => (
                <div key={idx}>
                  <div className="chart-bar">
                    <div
                      className="chart-bar-fill"
                      style={{ height: `${Math.min(t.wpm, 80) + 10}%` }}
                    />
                  </div>
                  <div className="chart-bar-label">{t.wpm} WPM</div>
                </div>
              ))}
              {!lastTests.length && (
                <div className="chart-placeholder">
                  No tests yet. Run your first typing test to populate this chart.
                </div>
              )}
            </div>
            <div className="list" style={{ marginTop: "0.7rem" }}>
              {lastTests.map((t, idx) => (
                <div key={idx} className="list-item">
                  <div className="list-item-main">
                    <div className="list-item-title">
                      {t.wpm} WPM · {t.accuracy}% accuracy
                    </div>
                    <div className="list-item-sub">
                      {t.difficulty} · {new Date(t.date).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="card-subtitle">
            Sign in to unlock charts and a full history of your test runs.
          </div>
        )}
        {error && <div className="error-text">{error}</div>}
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Achievements & badges</div>
            <div className="card-subtitle">
              Hit speed, accuracy, and streak milestones to collect glowing badges.
            </div>
          </div>
        </div>
        {auth.isAuthenticated ? (
          <>
            <div className="achievements-grid">
              {progress?.achievements?.map((a) => (
                <div key={a.code} className="achievement">
                  <div className="achievement-title">{a.name}</div>
                  <div className="achievement-desc">{a.description}</div>
                  <div className="achievement-pill">Unlocked</div>
                </div>
              ))}
              {!progress?.achievements?.length && (
                <div className="card-subtitle">
                  Start completing tests to unlock your first achievement.
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="card-subtitle">
            Create an account to start earning persistent badges tied to your profile.
          </div>
        )}
      </section>
    </div>
  );
}

function LeaderboardPage({ api, auth }) {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.isAuthenticated) return;
    let cancelled = false;
    api
      .get("/typing/leaderboard", { headers: auth.authHeader })
      .then((res) => {
        if (!cancelled) setRows(res.data);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Could not load leaderboard.");
      });
    return () => {
      cancelled = true;
    };
  }, [api, auth.isAuthenticated, auth.authHeader]);

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Top typists</div>
          <div className="card-subtitle">
            See how you compare once you&apos;ve logged a few runs.
          </div>
        </div>
      </div>
      <div className="list">
        {rows.map((row, idx) => (
          <div key={row._id} className="list-item">
            <div className="list-item-main">
              <div className="list-item-title">
                #{idx + 1} {row.name}
              </div>
              <div className="list-item-sub">
                Best {row.bestWpm} WPM · {row.bestAccuracy}% accuracy · streak {row.streakDays} days
              </div>
            </div>
            <div className="chip-row">
              {idx === 0 && <span className="chip gold">Gold rank</span>}
              {idx === 1 && <span className="chip silver">Silver rank</span>}
              {idx === 2 && <span className="chip bronze">Bronze rank</span>}
            </div>
          </div>
        ))}
        {!rows.length && (
          <div className="card-subtitle">
            Once users have saved test scores, top performers will appear here ranked by WPM and
            accuracy.
          </div>
        )}
      </div>
      {error && <div className="error-text">{error}</div>}
    </section>
  );
}

function CertificatePage({ api, auth }) {
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");

  const fetchCertificate = async () => {
    setError("");
    try {
      const res = await api.get("/typing/certificate", { headers: auth.authHeader });
      setCertificate(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not generate certificate.");
      setCertificate(null);
    }
  };

  const downloadCertificate = () => {
    if (!certificate) return;
    const lines = [
      "FlowType Tutor – Typing Certificate",
      "-----------------------------------",
      `Awarded to: ${certificate.user.name}`,
      `Best speed: ${certificate.user.bestWpm} WPM`,
      `Best accuracy: ${certificate.user.bestAccuracy}%`,
      `Issued at: ${new Date(certificate.issuedAt).toLocaleString()}`,
      "",
      "This certifies that the above user has completed key typing milestones in FlowType Tutor."
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "flowtype-typing-certificate.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Download your certificate</div>
          <div className="card-subtitle">
            Hit at least 40 WPM, 90% accuracy, and 10 saved tests to unlock a certificate.
          </div>
        </div>
      </div>
      {auth.isAuthenticated ? (
        <>
          <div className="certificate-panel">
            <div>Certificate status</div>
            <div className="certificate-body">
              <div className="certificate-copy">
                When you meet the milestones, we&apos;ll generate a text-based certificate file you
                can download immediately.
              </div>
              <button className="btn-certificate" onClick={fetchCertificate}>
                Check eligibility
              </button>
            </div>
          </div>
          {certificate && (
            <div className="certificate-panel" style={{ marginTop: "0.6rem" }}>
              <div>
                <strong>Congrats, {certificate.user.name}!</strong>
              </div>
              <div className="certificate-copy">
                You&apos;ve unlocked the FlowType Tutor milestone certificate.
              </div>
              <div style={{ marginTop: "0.4rem" }}>
                <button className="btn-certificate" onClick={downloadCertificate}>
                  Download certificate
                </button>
              </div>
            </div>
          )}
          {error && <div className="error-text" style={{ marginTop: "0.4rem" }}>{error}</div>}
        </>
      ) : (
        <div className="card-subtitle">
          Sign in and start logging tests to work toward your certificate milestones.
        </div>
      )}
    </section>
  );
}

export default AppShell;

