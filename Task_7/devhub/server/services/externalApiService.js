import { githubClient, weatherClient, newsClient } from '../providers/apiClient.js';
import cacheService from '../cache/cacheService.js';
import { CACHE_KEYS } from '../constants/index.js';
import { ApiError } from '../utils/ApiError.js';

class ExternalApiService {
  // ─── GitHub API ─────────────────────────────────────────────────────────────

  async getGithubUser(username) {
    const cacheKey = CACHE_KEYS.GITHUB_USER(username);

    const { data, fromCache } = await cacheService.getOrSet(
      cacheKey,
      async () => {
        const response = await githubClient.get(`/users/${username}`);
        return {
          login: response.data.login,
          id: response.data.id,
          avatar_url: response.data.avatar_url,
          html_url: response.data.html_url,
          name: response.data.name,
          company: response.data.company,
          blog: response.data.blog,
          location: response.data.location,
          bio: response.data.bio,
          public_repos: response.data.public_repos,
          public_gists: response.data.public_gists,
          followers: response.data.followers,
          following: response.data.following,
          created_at: response.data.created_at,
        };
      },
      300 // 5 min cache
    );

    return { data, fromCache };
  }

  async getGithubRepos(username, options = {}) {
    const { page = 1, per_page = 10, sort = 'updated' } = options;
    const cacheKey = `${CACHE_KEYS.GITHUB_REPOS(username)}:${page}:${per_page}:${sort}`;

    const { data, fromCache } = await cacheService.getOrSet(
      cacheKey,
      async () => {
        const response = await githubClient.get(`/users/${username}/repos`, {
          params: { page, per_page, sort, type: 'public' },
        });
        return response.data.map((repo) => ({
          id: repo.id,
          name: repo.name,
          full_name: repo.full_name,
          description: repo.description,
          html_url: repo.html_url,
          language: repo.language,
          stargazers_count: repo.stargazers_count,
          forks_count: repo.forks_count,
          open_issues_count: repo.open_issues_count,
          topics: repo.topics,
          updated_at: repo.updated_at,
          created_at: repo.created_at,
        }));
      },
      180 // 3 min cache
    );

    return { data, fromCache };
  }

  async searchGithubRepos(query, options = {}) {
    const { page = 1, per_page = 10, sort = 'stars' } = options;
    const cacheKey = `github:search:${query}:${page}:${per_page}:${sort}`;

    const { data, fromCache } = await cacheService.getOrSet(
      cacheKey,
      async () => {
        const response = await githubClient.get('/search/repositories', {
          params: { q: query, page, per_page, sort, order: 'desc' },
        });
        return {
          total_count: response.data.total_count,
          items: response.data.items.map((repo) => ({
            id: repo.id,
            name: repo.name,
            full_name: repo.full_name,
            description: repo.description,
            html_url: repo.html_url,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
            forks_count: repo.forks_count,
            topics: repo.topics,
            owner: {
              login: repo.owner.login,
              avatar_url: repo.owner.avatar_url,
            },
            updated_at: repo.updated_at,
          })),
        };
      },
      120 // 2 min cache
    );

    return { data, fromCache };
  }

  // ─── Weather API ─────────────────────────────────────────────────────────────

  async getWeather(city) {
    if (!process.env.OPENWEATHER_API_KEY) {
      throw ApiError.serviceUnavailable('Weather API key not configured');
    }

    const cacheKey = CACHE_KEYS.WEATHER(city.toLowerCase());

    const { data, fromCache } = await cacheService.getOrSet(
      cacheKey,
      async () => {
        const [currentRes, forecastRes] = await Promise.all([
          weatherClient.get('/data/2.5/weather', {
            params: {
              q: city,
              appid: process.env.OPENWEATHER_API_KEY,
              units: 'metric',
            },
          }),
          weatherClient.get('/data/2.5/forecast', {
            params: {
              q: city,
              appid: process.env.OPENWEATHER_API_KEY,
              units: 'metric',
              cnt: 40,
            },
          }),
        ]);

        const current = currentRes.data;
        return {
          city: current.name,
          country: current.sys.country,
          coordinates: current.coord,
          weather: {
            main: current.weather[0].main,
            description: current.weather[0].description,
            icon: `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`,
          },
          temperature: {
            current: Math.round(current.main.temp),
            feels_like: Math.round(current.main.feels_like),
            min: Math.round(current.main.temp_min),
            max: Math.round(current.main.temp_max),
          },
          humidity: current.main.humidity,
          pressure: current.main.pressure,
          visibility: current.visibility,
          wind: {
            speed: current.wind.speed,
            direction: current.wind.deg,
          },
          clouds: current.clouds.all,
          sunrise: current.sys.sunrise,
          sunset: current.sys.sunset,
          timezone: current.timezone,
          forecast: forecastRes.data.list.slice(0, 8).map((item) => ({
            dt: item.dt,
            temp: Math.round(item.main.temp),
            feels_like: Math.round(item.main.feels_like),
            weather: {
              main: item.weather[0].main,
              description: item.weather[0].description,
              icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
            },
            humidity: item.main.humidity,
            wind_speed: item.wind.speed,
            dt_txt: item.dt_txt,
          })),
        };
      },
      600 // 10 min cache for weather
    );

    return { data, fromCache };
  }

  // ─── News API ─────────────────────────────────────────────────────────────────

  async getNews(options = {}) {
    const { category = 'technology', page = 1, pageSize = 10, q = '' } = options;

    if (!process.env.NEWS_API_KEY) {
      throw ApiError.serviceUnavailable('News API key not configured');
    }

    const cacheKey = `${CACHE_KEYS.NEWS(category)}:${q}:${page}`;

    const { data, fromCache } = await cacheService.getOrSet(
      cacheKey,
      async () => {
        const params = q
          ? { q, page, pageSize, sortBy: 'publishedAt', language: 'en' }
          : { category, page, pageSize, country: 'us' };

        const endpoint = q ? '/v2/everything' : '/v2/top-headlines';

        const response = await newsClient.get(endpoint, {
          params: {
            ...params,
            apiKey: process.env.NEWS_API_KEY,
          },
        });

        return {
          totalResults: response.data.totalResults,
          articles: response.data.articles
            .filter((a) => a.title && a.title !== '[Removed]')
            .map((article) => ({
              title: article.title,
              description: article.description,
              url: article.url,
              urlToImage: article.urlToImage,
              publishedAt: article.publishedAt,
              source: article.source,
              author: article.author,
              content: article.content,
            })),
        };
      },
      300 // 5 min cache
    );

    return { data, fromCache };
  }
}

export default new ExternalApiService();
