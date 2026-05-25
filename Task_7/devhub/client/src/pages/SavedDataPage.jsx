import { useState } from 'react';
import { BookMarked, Trash2, ExternalLink, Github, Cloud, Newspaper } from 'lucide-react';
import { useSavedData, useDeleteSavedData } from '../hooks/useItems.js';
import EmptyState from '../components/common/EmptyState.jsx';
import Badge from '../components/common/Badge.jsx';
import Modal from '../components/common/Modal.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';

const SOURCE_ICONS = { github: Github, weather: Cloud, news: Newspaper };
const SOURCE_COLORS = { github: 'default', weather: 'blue', news: 'orange' };

const getIconBg = (source) => {
  if (source === 'github') return 'bg-dark-700 text-dark-300';
  if (source === 'weather') return 'bg-blue-500/20 text-blue-400';
  return 'bg-orange-500/20 text-orange-400';
};

const SavedDataPage = () => {
  const [filter, setFilter] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const { data: savedData, isLoading } = useSavedData(filter || undefined);
  const deleteMutation = useDeleteSavedData();

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-dark-100">Saved Data</h2>
          <p className="text-sm text-dark-500">{savedData?.length || 0} saved items</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['', 'github', 'weather', 'news'].map(src => (
            <button
              key={src}
              onClick={() => setFilter(src)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                filter === src
                  ? 'bg-brand-600 text-white'
                  : 'bg-dark-800 text-dark-400 hover:text-dark-200 border border-dark-700'
              }`}
            >
              {src || 'All'}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="glass-card p-5 animate-pulse">
              <div className="flex gap-3 mb-3">
                <div className="w-10 h-10 skeleton rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 skeleton rounded w-3/4" />
                  <div className="h-3 skeleton rounded w-1/2" />
                </div>
              </div>
              <div className="h-3 skeleton rounded w-full mb-2" />
              <div className="h-3 skeleton rounded w-5/6" />
            </div>
          ))}
        </div>
      ) : !savedData || savedData.length === 0 ? (
        <div className="glass-card">
          <EmptyState
            icon={BookMarked}
            title="No saved data yet"
            description="Explore APIs and bookmark interesting content"
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedData.map(item => {
            const Icon = SOURCE_ICONS[item.source] || BookMarked;
            return (
              <div key={item._id} className="glass-card p-5 card-hover flex flex-col">
                <div className="flex items-start gap-3 mb-3">
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt=""
                      className="w-10 h-10 rounded-xl object-cover border border-dark-700"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  ) : (
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getIconBg(item.source)}`}>
                      <Icon size={18} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-dark-200 text-sm leading-snug line-clamp-2">{item.title}</p>
                    <p className="text-xs text-dark-500 mt-0.5">{new Date(item.createdAt).toLocaleDateString()}</p>
                  </div>
                  <Badge variant={SOURCE_COLORS[item.source] || 'default'} className="flex-shrink-0 capitalize">
                    {item.source}
                  </Badge>
                </div>
                {item.summary && (
                  <p className="text-xs text-dark-500 line-clamp-2 flex-1 mb-3">{item.summary}</p>
                )}
                {item.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.slice(0, 4).map(tag => (
                      <Badge key={tag} variant="default" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                )}
                <div className="flex gap-2 mt-auto pt-3 border-t border-dark-700/50">
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex-1 justify-center py-1.5 text-xs"
                    >
                      <ExternalLink size={12} /> Open
                    </a>
                  )}
                  <button
                    onClick={() => setDeleteId(item._id)}
                    className="btn-danger px-3 py-1.5 text-xs"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Remove Saved Item" size="sm">
        <p className="text-dark-400 text-sm mb-5">Remove this item from your saved collection?</p>
        <div className="flex gap-3">
          <button
            onClick={() => deleteMutation.mutate(deleteId, { onSuccess: () => setDeleteId(null) })}
            disabled={deleteMutation.isPending}
            className="btn-danger flex-1 justify-center"
          >
            {deleteMutation.isPending ? <LoadingSpinner size="sm" /> : <Trash2 size={14} />} Remove
          </button>
          <button onClick={() => setDeleteId(null)} className="btn-secondary">Cancel</button>
        </div>
      </Modal>
    </div>
  );
};

export default SavedDataPage;
