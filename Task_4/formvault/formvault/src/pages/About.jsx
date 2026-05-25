// src/pages/About.jsx
import styles from './About.module.css';

const TECH = [
  { name: 'React 18',          role: 'UI framework — functional components, hooks, Context API' },
  { name: 'Vite',              role: 'Build tool — fast HMR, optimized production builds' },
  { name: 'React Router v6',   role: 'SPA routing — nested routes, protected routes, 404 handling' },
  { name: 'React Hook Form',   role: 'Form state — performant, minimal re-renders, field arrays' },
  { name: 'Yup',               role: 'Schema validation — strongly typed rules, async support' },
  { name: 'react-hot-toast',   role: 'Notifications — non-blocking, accessible, auto-dismiss' },
  { name: 'CSS Modules',       role: 'Scoped styles — zero class name collisions, explicit imports' },
  { name: 'Context API',       role: 'Global state — theme, users, auth — no extra dependencies' },
  { name: 'localStorage',      role: 'Persistence — users and theme survive page refresh' },
];

const CONCEPTS = [
  {
    title: 'Controlled vs Uncontrolled',
    body: 'React Hook Form uses uncontrolled inputs by default (ref-based) for performance. watch() converts specific fields to controlled when reactive UI is needed — e.g. the live preview and character counter.',
  },
  {
    title: 'useFieldArray',
    body: 'React Hook Form\'s useFieldArray manages the dynamic skill list. append() and remove() handle DOM mutation; each field carries a stable id for React\'s reconciler.',
  },
  {
    title: 'Yup Schema Composition',
    body: 'The validation schema is centralized in utils/validationSchema.js. Cross-field rules (confirm password) use Yup.ref(). The schema is shared between the form resolver and the standalone getPasswordStrength utility.',
  },
  {
    title: 'Protected Route Pattern',
    body: 'ProtectedRoute wraps the component in a Navigate redirect when isAuthenticated is false. The current location is passed via state so the user returns to their intended page after "login".',
  },
  {
    title: 'CSS Custom Properties + Theming',
    body: 'All design tokens live in :root and [data-theme="dark"]. Toggling the data-theme attribute on <html> switches the entire palette. No JavaScript style manipulation needed — pure CSS.',
  },
  {
    title: 'useDebounce',
    body: 'Search input runs through a 250ms debounce before triggering the filter. useMemo then computes the filtered list only when dependencies (users, debouncedSearch, role, sort) change.',
  },
];

export default function About() {
  return (
    <main className={`page-wrapper ${styles.page}`}>
      <div className="container">
        <div className={`page-enter ${styles.hero}`}>
          <h1 className={styles.title}>About FormVault</h1>
          <p className={styles.sub}>
            A complete demonstration of production-grade form validation, dynamic DOM manipulation,
            and SPA routing built with React 18 + Vite.
          </p>
        </div>

        {/* Tech stack */}
        <section className={`page-enter ${styles.section}`}>
          <h2 className={styles.sectionTitle}>Tech Stack</h2>
          <div className={styles.techGrid}>
            {TECH.map((t, i) => (
              <div key={t.name} className={styles.techCard} style={{ animationDelay: `${i * 0.04}s` }}>
                <span className={styles.techName}>{t.name}</span>
                <span className={styles.techRole}>{t.role}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Concepts */}
        <section className={`page-enter ${styles.section}`}>
          <h2 className={styles.sectionTitle}>Key Concepts</h2>
          <div className={styles.conceptGrid}>
            {CONCEPTS.map((c, i) => (
              <div key={c.title} className={styles.conceptCard} style={{ animationDelay: `${i * 0.05}s` }}>
                <h3 className={styles.conceptTitle}>{c.title}</h3>
                <p className={styles.conceptBody}>{c.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Folder structure */}
        <section className={`page-enter ${styles.section}`}>
          <h2 className={styles.sectionTitle}>Folder Structure</h2>
          <div className={styles.codeBlock}>
            <pre>{`src/
├── components/
│   ├── layout/       # Navbar
│   └── ui/           # Button, InputField, UserCard, PasswordStrength
├── context/          # ThemeContext, UserContext, AuthContext
├── hooks/            # useLocalStorage, useDebounce
├── pages/            # Home, Register, Dashboard, About, Login, NotFound
├── routes/           # ProtectedRoute
├── styles/           # global.css
├── utils/            # validationSchema.js (Yup + strength meter)
├── App.jsx           # Router + layout shell
└── main.jsx          # Entry point + providers`}
            </pre>
          </div>
        </section>
      </div>
    </main>
  );
}
