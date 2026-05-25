import Navbar from '../components/layout/Navbar.jsx';
import { Code2, Shield, Database, Zap } from 'lucide-react';

const stack = [
  { icon: Code2, title: 'Frontend', items: ['React 18 + Vite', 'Tailwind CSS', 'React Router v6', 'Zustand', 'React Hook Form + Zod', 'Axios'] },
  { icon: Zap, title: 'Backend', items: ['Node.js + Express', 'MVC Architecture', 'REST API', 'Centralized Error Handling', 'Rate Limiting', 'Helmet Security'] },
  { icon: Database, title: 'Database', items: ['MongoDB (Local)', 'Mongoose ODM', 'Indexed Queries', 'Data Validation', 'Aggregation Pipeline'] },
  { icon: Shield, title: 'Auth & Security', items: ['JWT Authentication', 'bcryptjs Hashing', 'HTTP-only Cookies', 'Role-Based Access', 'Protected Routes', 'Zod Validation'] },
];

const AboutPage = () => (
  <div className="min-h-screen bg-white dark:bg-gray-950">
    <Navbar />
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">About TaskFlow</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          A production-ready MERN Stack application demonstrating secure authentication,
          authorization, and full CRUD operations following modern best practices.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {stack.map(({ icon: Icon, title, items }) => (
          <div key={title} className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <Icon size={20} className="text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{title}</h3>
            </div>
            <ul className="space-y-1.5">
              {items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AboutPage;
