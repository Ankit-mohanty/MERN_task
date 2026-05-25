// client/src/pages/About.jsx
import styles from './About.module.css';

const STACK = [
  { layer: 'Frontend',   items: [
    { name: 'React 18',         role: 'UI framework — functional components, hooks, Context API' },
    { name: 'Vite 5',           role: 'Build tool — fast HMR, optimised bundles, dev proxy' },
    { name: 'React Router v6',  role: 'SPA routing — nested routes, protected routes, URL params' },
    { name: 'Axios',            role: 'HTTP client — interceptors, base URL, timeout, error normalisation' },
    { name: 'react-hot-toast',  role: 'Toast notifications — non-blocking, accessible feedback' },
    { name: 'CSS Modules',      role: 'Scoped styles — zero class name collisions, explicit imports' },
  ]},
  { layer: 'Backend',    items: [
    { name: 'Node.js',          role: 'JavaScript runtime — ES Modules, async/await throughout' },
    { name: 'Express 4',        role: 'HTTP framework — routing, middleware chain, error handling' },
    { name: 'MongoDB',          role: 'NoSQL database — flexible documents, compound indexes' },
    { name: 'Mongoose 8',       role: 'ODM — schema validation, virtuals, lean queries' },
    { name: 'Joi',              role: 'Request body validation — schema-based, detailed error messages' },
    { name: 'Helmet',           role: 'Security headers — XSS, clickjacking, MIME-sniffing protection' },
    { name: 'CORS',             role: 'Cross-origin policy — configured per environment' },
    { name: 'Morgan',           role: 'HTTP request logger — dev/combined formats' },
  ]},
];

const ARCH = [
  { title: 'MVC on the Server', body: 'Routes → Controllers → Services → Models. Controllers are thin — they only call a service method and send the response. All business logic lives in the service layer. Models define only the data shape.' },
  { title: 'Service Layer (Client)', body: 'taskService.js is the single point of contact with the API. Pages and hooks never call Axios directly — they go through the service. This means swapping the API URL or auth scheme is a one-file change.' },
  { title: 'Custom useTasks Hook', body: 'Encapsulates loading state, error state, and all CRUD operations. The Dashboard passes filter params; the hook re-fetches automatically when they change via JSON.stringify deps comparison.' },
  { title: 'Vite Proxy', body: 'During development, /api/* is proxied to localhost:5000. No CORS headaches in dev. In production you\'d configure Nginx or a cloud gateway to do the same.' },
  { title: 'Centralised Error Handling', body: 'Express\'s 4-arg error middleware catches all async throws (via next(err)). It maps Mongoose CastError, duplicate-key, and ValidationError to correct HTTP codes. The frontend interceptor normalises the message shape.' },
  { title: 'Environment Variables', body: 'The server never has secrets in code — MONGO_URI, PORT, and CLIENT_ORIGIN all come from .env via dotenv/config. The .env.example documents every key required.' },
];

export default function About() {
  return (
    <main className={styles.page}>
      <div className="container">
        <div className={`page-enter ${styles.hero}`}>
          <h1 className={styles.title}>About TaskFlow</h1>
          <p className={styles.sub}>
            A production-grade MERN stack application demonstrating full-stack API integration,
            RESTful CRUD operations, MVC architecture, and a professional React dashboard.
          </p>
        </div>

        {/* Stack */}
        {STACK.map(s => (
          <section key={s.layer} className={`page-enter ${styles.section}`}>
            <h2 className={styles.secTitle}>{s.layer}</h2>
            <div className={styles.stackGrid}>
              {s.items.map(item => (
                <div key={item.name} className={styles.stackCard}>
                  <span className={styles.stackName}>{item.name}</span>
                  <span className={styles.stackRole}>{item.role}</span>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Architecture */}
        <section className={`page-enter ${styles.section}`}>
          <h2 className={styles.secTitle}>Architecture Decisions</h2>
          <div className={styles.archGrid}>
            {ARCH.map(a => (
              <div key={a.title} className={styles.archCard}>
                <h3 className={styles.archTitle}>{a.title}</h3>
                <p className={styles.archBody}>{a.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Data flow */}
        <section className={`page-enter ${styles.section}`}>
          <h2 className={styles.secTitle}>Request Flow</h2>
          <div className={styles.flow}>
            {[
              'React Component',
              'taskService (Axios)',
              'Vite Proxy / CORS',
              'Express Router',
              'Joi Middleware',
              'Controller',
              'Service',
              'Mongoose / MongoDB',
            ].map((step, i, arr) => (
              <div key={step} className={styles.flowRow}>
                <div className={styles.flowStep}>{step}</div>
                {i < arr.length - 1 && (
                  <svg className={styles.flowArrow} width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 2v12M4 10l4 4 4-4" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
