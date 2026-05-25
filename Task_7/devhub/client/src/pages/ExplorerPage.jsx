import { useState } from 'react';
import { Search, Star, GitFork, ExternalLink, BookMarked, RefreshCw, Cloud, Newspaper, Github } from 'lucide-react';
import { useGithubUser, useGithubRepos, useSearchGithubRepos, useWeather, useNews } from '../hooks/useExternalApi.js';
import { useSaveExternalData } from '../hooks/useItems.js';
import { SkeletonCard, SkeletonNewsCard } from '../components/common/Skeletons.jsx';
import Badge from '../components/common/Badge.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { InlineLoader } from '../components/common/LoadingSpinner.jsx';

const TABS = [
  { id: 'github', label: 'GitHub', icon: Github },
  { id: 'weather', label: 'Weather', icon: Cloud },
  { id: 'news', label: 'News', icon: Newspaper },
];

const NEWS_CATEGORIES = ['technology','science','business','health','sports','entertainment'];

// GitHub Tab
const GithubTab = () => {
  const [userInput, setUserInput] = useState('');
  const [repoQuery, setRepoQuery] = useState('');
  const [activeUser, setActiveUser] = useState('');
  const [activeRepoSearch, setActiveRepoSearch] = useState('');
  const saveMutation = useSaveExternalData();

  const { data: profile, isLoading: profileLoading, error: profileError } = useGithubUser(activeUser);
  const { data: repos, isLoading: reposLoading } = useGithubRepos(activeUser, { per_page: 6 });
  const { data: searchResults, isLoading: searchLoading } = useSearchGithubRepos(activeRepoSearch, { per_page: 9 });

  const saveRepo = (repo) => {
    saveMutation.mutate({
      source: 'github',
      title: repo.full_name,
      summary: repo.description || 'No description',
      url: repo.html_url,
      rawData: repo,
      tags: repo.topics?.slice(0,5) || [],
    });
  };

  const saveProfile = () => {
    if (!profile) return;
    saveMutation.mutate({
      source: 'github',
      title: profile.name || profile.login,
      summary: profile.bio || `${profile.public_repos} repos · ${profile.followers} followers`,
      url: profile.html_url,
      thumbnail: profile.avatar_url,
      rawData: profile,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* User lookup */}
        <div className="glass-card p-5">
          <h3 className="font-semibold text-dark-200 mb-3 flex items-center gap-2"><Github size={16} className="text-dark-400" /> User Profile</h3>
          <div className="flex gap-2">
            <input value={userInput} onChange={e => setUserInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && setActiveUser(userInput.trim())} className="input-base flex-1" placeholder="GitHub username..." />
            <button onClick={() => setActiveUser(userInput.trim())} className="btn-primary px-4"><Search size={15} /></button>
          </div>
          {profileLoading && <InlineLoader text="Fetching profile..." />}
          {profileError && <p className="text-red-400 text-sm mt-3">User not found or rate limited.</p>}
          {profile && (
            <div className="mt-4 flex items-start gap-3">
              <img src={profile.avatar_url} alt={profile.login} className="w-14 h-14 rounded-full border-2 border-dark-600" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-dark-100">{profile.name || profile.login}</p>
                <p className="text-xs text-dark-500 mb-2">@{profile.login} {profile.location && `· ${profile.location}`}</p>
                {profile.bio && <p className="text-xs text-dark-400 mb-2 line-clamp-2">{profile.bio}</p>}
                <div className="flex gap-3 text-xs text-dark-500">
                  <span><strong className="text-dark-300">{profile.public_repos}</strong> repos</span>
                  <span><strong className="text-dark-300">{profile.followers}</strong> followers</span>
                  <span><strong className="text-dark-300">{profile.following}</strong> following</span>
                </div>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-dark-700 text-dark-500 hover:text-dark-200 transition-colors"><ExternalLink size={14} /></a>
                <button onClick={saveProfile} className="p-1.5 rounded-lg hover:bg-dark-700 text-dark-500 hover:text-brand-400 transition-colors"><BookMarked size={14} /></button>
              </div>
            </div>
          )}
        </div>
        {/* Repo search */}
        <div className="glass-card p-5">
          <h3 className="font-semibold text-dark-200 mb-3 flex items-center gap-2"><Search size={16} className="text-dark-400" /> Search Repositories</h3>
          <div className="flex gap-2">
            <input value={repoQuery} onChange={e => setRepoQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && setActiveRepoSearch(repoQuery.trim())} className="input-base flex-1" placeholder="Search repos (e.g. react query)..." />
            <button onClick={() => setActiveRepoSearch(repoQuery.trim())} className="btn-primary px-4"><Search size={15} /></button>
          </div>
          {searchLoading && <InlineLoader text="Searching..." />}
          {searchResults && <p className="text-xs text-dark-500 mt-2">{searchResults.total_count?.toLocaleString()} results</p>}
        </div>
      </div>

      {/* User repos */}
      {activeUser && repos && repos.length > 0 && (
        <div>
          <h3 className="font-semibold text-dark-200 mb-3">@{activeUser}'s Repositories</h3>
          {reposLoading ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{[1,2,3].map(i=><SkeletonCard key={i}/>)}</div> : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map(repo => (
                <div key={repo.id} className="glass-card p-4 card-hover">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-dark-200 text-sm truncate">{repo.name}</p>
                    <div className="flex gap-1 ml-2 flex-shrink-0">
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="p-1 rounded hover:bg-dark-700 text-dark-500 hover:text-dark-200 transition-colors"><ExternalLink size={13}/></a>
                      <button onClick={() => saveRepo(repo)} className="p-1 rounded hover:bg-dark-700 text-dark-500 hover:text-brand-400 transition-colors"><BookMarked size={13}/></button>
                    </div>
                  </div>
                  <p className="text-xs text-dark-500 mb-3 line-clamp-2">{repo.description || 'No description'}</p>
                  <div className="flex items-center gap-3 text-xs text-dark-500">
                    {repo.language && <Badge variant="default">{repo.language}</Badge>}
                    <span className="flex items-center gap-1"><Star size={11}/>{repo.stargazers_count}</span>
                    <span className="flex items-center gap-1"><GitFork size={11}/>{repo.forks_count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Search results */}
      {searchResults?.items && searchResults.items.length > 0 && (
        <div>
          <h3 className="font-semibold text-dark-200 mb-3">Search Results</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchResults.items.map(repo => (
              <div key={repo.id} className="glass-card p-4 card-hover">
                <div className="flex items-start gap-2 mb-2">
                  <img src={repo.owner.avatar_url} alt={repo.owner.login} className="w-6 h-6 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-dark-200 text-sm truncate">{repo.name}</p>
                    <p className="text-xs text-dark-500">@{repo.owner.login}</p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="p-1 rounded hover:bg-dark-700 text-dark-500 hover:text-dark-200 transition-colors"><ExternalLink size={13}/></a>
                    <button onClick={() => saveRepo(repo)} className="p-1 rounded hover:bg-dark-700 text-dark-500 hover:text-brand-400 transition-colors"><BookMarked size={13}/></button>
                  </div>
                </div>
                <p className="text-xs text-dark-500 mb-3 line-clamp-2">{repo.description || 'No description'}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {repo.language && <Badge variant="default">{repo.language}</Badge>}
                  <span className="text-xs text-dark-500 flex items-center gap-1"><Star size={11}/>{repo.stargazers_count?.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!activeUser && !activeRepoSearch && (
        <EmptyState icon={Github} title="Search GitHub" description="Look up user profiles or search for repositories" />
      )}
    </div>
  );
};

// Weather Tab
const WeatherTab = () => {
  const [cityInput, setCityInput] = useState('');
  const [activeCity, setActiveCity] = useState('');
  const saveMutation = useSaveExternalData();
  const { data: weather, isLoading, error } = useWeather(activeCity);

  const saveWeather = () => {
    if (!weather) return;
    saveMutation.mutate({
      source: 'weather',
      title: `${weather.city}, ${weather.country} - ${weather.weather.main}`,
      summary: `${weather.temperature.current}°C, ${weather.weather.description}`,
      rawData: weather,
      tags: [weather.city.toLowerCase(), weather.weather.main.toLowerCase()],
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 max-w-sm">
        <input value={cityInput} onChange={e => setCityInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && setActiveCity(cityInput.trim())} className="input-base flex-1" placeholder="City name (e.g. London)..." />
        <button onClick={() => setActiveCity(cityInput.trim())} className="btn-primary px-4"><Search size={15} /></button>
      </div>
      {isLoading && <InlineLoader text="Fetching weather..." />}
      {error && <div className="glass-card p-5 border-red-500/20"><p className="text-red-400 text-sm">City not found or API key not configured. Add OPENWEATHER_API_KEY to your .env</p></div>}
      {weather && (
        <div className="glass-card p-6 max-w-2xl">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-dark-100">{weather.city}, {weather.country}</h3>
              <p className="text-dark-400 capitalize">{weather.weather.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <img src={weather.weather.icon} alt={weather.weather.main} className="w-12 h-12" />
              <button onClick={saveWeather} className="btn-secondary py-2 px-3 text-xs"><BookMarked size={13} /> Save</button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="bg-dark-800 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-dark-100">{weather.temperature.current}°C</p>
              <p className="text-xs text-dark-500 mt-1">Temperature</p>
            </div>
            <div className="bg-dark-800 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-blue-400">{weather.humidity}%</p>
              <p className="text-xs text-dark-500 mt-1">Humidity</p>
            </div>
            <div className="bg-dark-800 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-green-400">{weather.wind.speed} m/s</p>
              <p className="text-xs text-dark-500 mt-1">Wind</p>
            </div>
            <div className="bg-dark-800 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-purple-400">{weather.clouds}%</p>
              <p className="text-xs text-dark-500 mt-1">Cloud Cover</p>
            </div>
          </div>
          {weather.forecast && (
            <div>
              <p className="text-xs font-medium text-dark-500 uppercase tracking-wider mb-3">3-Hour Forecast</p>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {weather.forecast.map((f, i) => (
                  <div key={i} className="flex-shrink-0 bg-dark-800 rounded-xl p-3 text-center min-w-[70px]">
                    <p className="text-xs text-dark-500 mb-1">{new Date(f.dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</p>
                    <img src={f.weather.icon} alt="" className="w-8 h-8 mx-auto" />
                    <p className="text-sm font-bold text-dark-200">{f.temp}°</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {!activeCity && <EmptyState icon={Cloud} title="Check the weather" description="Enter a city name to get current weather and forecast" />}
    </div>
  );
};

// News Tab
const NewsTab = () => {
  const [category, setCategory] = useState('technology');
  const [searchQ, setSearchQ] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const saveMutation = useSaveExternalData();
  const { data, isLoading, error, refetch } = useNews({ category: activeSearch ? undefined : category, q: activeSearch || undefined, pageSize: 12 });

  const saveArticle = (article) => {
    saveMutation.mutate({
      source: 'news',
      title: article.title,
      summary: article.description || '',
      url: article.url,
      thumbnail: article.urlToImage,
      rawData: article,
      tags: [category],
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex gap-1 flex-wrap">
          {NEWS_CATEGORIES.map(cat => (
            <button key={cat} onClick={() => { setCategory(cat); setActiveSearch(''); }} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${category === cat && !activeSearch ? 'bg-brand-600 text-white' : 'bg-dark-800 text-dark-400 hover:text-dark-200 hover:bg-dark-700'}`}>{cat}</button>
          ))}
        </div>
        <div className="flex gap-2 ml-auto">
          <input value={searchQ} onChange={e => setSearchQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && setActiveSearch(searchQ.trim())} className="input-base py-1.5 w-48" placeholder="Search news..." />
          <button onClick={() => setActiveSearch(searchQ.trim())} className="btn-primary px-3 py-1.5"><Search size={14} /></button>
          <button onClick={() => refetch()} className="btn-secondary px-3 py-1.5"><RefreshCw size={14} /></button>
        </div>
      </div>
      {error && <div className="glass-card p-5 border-red-500/20"><p className="text-red-400 text-sm">News API unavailable. Add NEWS_API_KEY to your .env file.</p></div>}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => <SkeletonNewsCard key={i} />)}
        </div>
      ) : data?.articles?.length === 0 ? (
        <EmptyState icon={Newspaper} title="No articles found" description="Try a different search or category" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.articles?.map((article, i) => (
            <div key={i} className="glass-card overflow-hidden card-hover flex flex-col">
              {article.urlToImage && (
                <img src={article.urlToImage} alt={article.title} className="w-full h-40 object-cover" onError={e => e.target.style.display='none'} />
              )}
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-dark-500 mb-1.5">{article.source?.name} · {new Date(article.publishedAt).toLocaleDateString()}</p>
                <h4 className="font-medium text-dark-200 text-sm leading-snug mb-2 line-clamp-2">{article.title}</h4>
                {article.description && <p className="text-xs text-dark-500 line-clamp-2 flex-1">{article.description}</p>}
                <div className="flex gap-2 mt-3 pt-3 border-t border-dark-700/50">
                  <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 justify-center py-1.5 text-xs"><ExternalLink size={12}/> Read</a>
                  <button onClick={() => saveArticle(article)} className="btn-secondary px-3 py-1.5 text-xs"><BookMarked size={12}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ExplorerPage = () => {
  const [activeTab, setActiveTab] = useState('github');

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-dark-100">API Explorer</h2>
        <p className="text-sm text-dark-500">Browse data from GitHub, Weather & News APIs</p>
      </div>
      <div className="flex gap-1 p-1 bg-dark-800 rounded-xl w-fit border border-dark-700">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === id ? 'bg-brand-600 text-white shadow-lg' : 'text-dark-400 hover:text-dark-200'}`}>
            <Icon size={15} />{label}
          </button>
        ))}
      </div>
      <div className="animate-fade-in">
        {activeTab === 'github' && <GithubTab />}
        {activeTab === 'weather' && <WeatherTab />}
        {activeTab === 'news' && <NewsTab />}
      </div>
    </div>
  );
};

export default ExplorerPage;
