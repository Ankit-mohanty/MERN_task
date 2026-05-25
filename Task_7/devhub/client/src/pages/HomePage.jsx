import { Link } from 'react-router-dom';
import { Zap, Shield, Globe, GitBranch, Cloud, Newspaper, ArrowRight, Lock, RefreshCw, Database } from 'lucide-react';

const Feature = ({ icon: Icon, title, desc, color }) => (
  <div className="glass-card p-5 card-hover">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${color}`}><Icon size={20}/></div>
    <h3 className="font-semibold text-dark-200 mb-2">{title}</h3>
    <p className="text-sm text-dark-500 leading-relaxed">{desc}</p>
  </div>
);

const HomePage = () => (
  <div className="min-h-screen bg-dark-950">
    {/* Nav */}
    <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center"><Zap size={16} className="text-white"/></div>
        <span className="font-bold text-lg text-dark-100">DevHub</span>
      </div>
      <div className="flex gap-3">
        <Link to="/login" className="btn-secondary text-xs">Sign In</Link>
        <Link to="/register" className="btn-primary text-xs">Get Started</Link>
      </div>
    </nav>

    {/* Hero */}
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl"/>
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"/>
      </div>
      <div className="relative text-center py-24 px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-medium mb-6">
          <Zap size={12}/> Full-Stack MERN App with OAuth & External APIs
        </div>
        <h1 className="text-5xl sm:text-6xl font-black text-dark-100 mb-6 leading-tight">
          Your Developer<br/><span className="text-gradient">Command Center</span>
        </h1>
        <p className="text-lg text-dark-400 mb-8 max-w-xl mx-auto leading-relaxed">
          A production-ready dashboard integrating GitHub, Weather, and News APIs with secure JWT + OAuth authentication.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link to="/register" className="btn-primary text-sm px-6 py-3">Get Started Free <ArrowRight size={15}/></Link>
          <Link to="/login" className="btn-secondary text-sm px-6 py-3">Sign In</Link>
        </div>
      </div>
    </div>

    {/* Features */}
    <div className="max-w-6xl mx-auto px-6 pb-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-dark-100 mb-3">Everything you need</h2>
        <p className="text-dark-500">Enterprise-grade features in a clean, modern dashboard</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Feature icon={Shield} title="JWT + OAuth Auth" desc="Secure authentication with JWT tokens and Google OAuth 2.0 login." color="bg-brand-500/15 text-brand-400"/>
        <Feature icon={GitBranch} title="GitHub Integration" desc="Search repositories, explore user profiles, and save favorites." color="bg-dark-700 text-dark-300"/>
        <Feature icon={Cloud} title="Weather API" desc="Real-time weather data with 3-hour forecasts for any city." color="bg-blue-500/15 text-blue-400"/>
        <Feature icon={Newspaper} title="News API" desc="Latest headlines by category with search and save functionality." color="bg-orange-500/15 text-orange-400"/>
        <Feature icon={Lock} title="Rate Limiting" desc="Express rate limiting protects APIs from abuse and overuse." color="bg-red-500/15 text-red-400"/>
        <Feature icon={RefreshCw} title="Retry + Cache" desc="Automatic retry logic and in-memory caching for external APIs." color="bg-emerald-500/15 text-emerald-400"/>
        <Feature icon={Database} title="MongoDB CRUD" desc="Full CRUD operations on personal items with filtering and pagination." color="bg-purple-500/15 text-purple-400"/>
        <Feature icon={Globe} title="REST API" desc="Clean RESTful backend with MVC architecture and Zod validation." color="bg-yellow-500/15 text-yellow-400"/>
        <Feature icon={Zap} title="Modern Stack" desc="React 18, Vite, TanStack Query, Zustand, Tailwind CSS." color="bg-pink-500/15 text-pink-400"/>
      </div>
    </div>
  </div>
);

export default HomePage;
