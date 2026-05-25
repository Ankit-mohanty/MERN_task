import { Link } from 'react-router-dom';
import { Package, Globe, BookMarked, TrendingUp, GitBranch, ArrowRight, Clock, Zap, Star } from 'lucide-react';
import useAuthStore from '../store/authStore.js';
import { useItems, useSavedData } from '../hooks/useItems.js';
import { SkeletonStats } from '../components/common/Skeletons.jsx';
import Badge, { StatusBadge, PriorityBadge } from '../components/common/Badge.jsx';
import EmptyState from '../components/common/EmptyState.jsx';

const StatCard = ({ icon: Icon, label, value, sub, color = 'brand', to }) => {
  const colors = { brand: 'bg-brand-500/15 text-brand-400', emerald: 'bg-emerald-500/15 text-emerald-400', purple: 'bg-purple-500/15 text-purple-400', orange: 'bg-orange-500/15 text-orange-400' };
  return (
    <Link to={to} className="glass-card p-5 card-hover block group">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}><Icon size={20} /></div>
        <ArrowRight size={14} className="text-dark-600 group-hover:text-dark-400 transition-colors mt-1" />
      </div>
      <p className="text-2xl font-bold text-dark-100 mb-0.5">{value}</p>
      <p className="text-sm font-medium text-dark-300 mb-0.5">{label}</p>
      {sub && <p className="text-xs text-dark-500">{sub}</p>}
    </Link>
  );
};

const DashboardPage = () => {
  const { user } = useAuthStore();
  const { data: itemsData, isLoading: itemsLoading } = useItems({ limit: 5 });
  const { data: savedData, isLoading: savedLoading } = useSavedData();
  const items = itemsData?.data || [];
  const totalItems = itemsData?.pagination?.total || 0;
  const totalSaved = savedData?.length || 0;
  const activeItems = items.filter(i => i.status === 'active').length;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-card p-6 bg-gradient-to-r from-brand-600/20 to-purple-600/10 border-brand-500/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-600/30 flex items-center justify-center"><Zap size={24} className="text-brand-400" /></div>
          <div>
            <h2 className="text-xl font-bold text-dark-100">Good {greeting}, <span className="text-gradient">{user?.name?.split(' ')[0]}!</span></h2>
            <p className="text-dark-400 text-sm">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="ml-auto hidden sm:flex items-center gap-2">
            <Badge variant="primary" dot>{user?.role}</Badge>
            {user?.provider === 'google' && <Badge variant="blue">Google OAuth</Badge>}
          </div>
        </div>
      </div>

      {itemsLoading ? <SkeletonStats /> : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Package} label="Total Items" value={totalItems} sub="All categories" color="brand" to="/items" />
          <StatCard icon={TrendingUp} label="Active Items" value={activeItems} sub="In progress" color="emerald" to="/items?status=active" />
          <StatCard icon={BookMarked} label="Saved Data" value={totalSaved} sub="From APIs" color="purple" to="/saved" />
          <StatCard icon={Globe} label="API Explorer" value="3" sub="GitHub · Weather · News" color="orange" to="/explorer" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-dark-700/50">
            <h3 className="font-semibold text-dark-200 flex items-center gap-2"><Package size={16} className="text-brand-400" /> Recent Items</h3>
            <Link to="/items" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">View all <ArrowRight size={12} /></Link>
          </div>
          {items.length === 0 ? (
            <EmptyState icon={Package} title="No items yet" description="Create your first item" action={<Link to="/items" className="btn-primary text-xs"><Package size={14}/>New Item</Link>} />
          ) : (
            <ul className="divide-y divide-dark-700/30">
              {items.slice(0,5).map(item => (
                <li key={item._id} className="flex items-center gap-3 p-4 hover:bg-dark-800/40 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-dark-700 flex items-center justify-center text-xs font-bold text-brand-400">{item.title[0].toUpperCase()}</div>
                  <div className="flex-1 min-w-0"><p className="text-sm font-medium text-dark-200 truncate">{item.title}</p><p className="text-xs text-dark-500 capitalize">{item.category}</p></div>
                  <div className="flex items-center gap-2"><PriorityBadge priority={item.priority} /><StatusBadge status={item.status} /></div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="glass-card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-dark-700/50">
            <h3 className="font-semibold text-dark-200 flex items-center gap-2"><BookMarked size={16} className="text-purple-400" /> Saved API Data</h3>
            <Link to="/saved" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">View all <ArrowRight size={12} /></Link>
          </div>
          {!savedData || savedData.length === 0 ? (
            <EmptyState icon={BookMarked} title="Nothing saved yet" description="Explore APIs and save data" action={<Link to="/explorer" className="btn-primary text-xs"><Globe size={14}/>Explore</Link>} />
          ) : (
            <ul className="divide-y divide-dark-700/30">
              {savedData.slice(0,5).map(item => (
                <li key={item._id} className="flex items-center gap-3 p-4 hover:bg-dark-800/40 transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs ${item.source==='github'?'bg-dark-700 text-dark-300':item.source==='weather'?'bg-blue-500/20 text-blue-400':'bg-orange-500/20 text-orange-400'}`}>
                    {item.source==='github'?<GitBranch size={14}/>:item.source==='weather'?'🌤':'📰'}
                  </div>
                  <div className="flex-1 min-w-0"><p className="text-sm font-medium text-dark-200 truncate">{item.title}</p><p className="text-xs text-dark-500 capitalize">{item.source}</p></div>
                  <Badge variant={item.source==='github'?'default':item.source==='weather'?'blue':'orange'}>{item.source}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-dark-200 mb-4 flex items-center gap-2"><Clock size={16} className="text-dark-400" /> Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link to="/items" className="btn-primary text-xs"><Package size={14} /> New Item</Link>
          <Link to="/explorer?tab=github" className="btn-secondary text-xs"><GitBranch size={14} /> Search GitHub</Link>
          <Link to="/explorer?tab=news" className="btn-secondary text-xs"><Globe size={14} /> Browse News</Link>
          <Link to="/explorer?tab=weather" className="btn-secondary text-xs"><Star size={14} /> Check Weather</Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
