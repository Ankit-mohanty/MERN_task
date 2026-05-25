import { useQuery } from '@tanstack/react-query';
import externalApi from '../api/externalApi.js';

export const useGithubUser = (username) => {
  return useQuery({
    queryKey: ['github', 'user', username],
    queryFn: async () => {
      const res = await externalApi.getGithubUser(username);
      return res.data.data.profile;
    },
    enabled: !!username?.trim(),
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
};

export const useGithubRepos = (username, params = {}) => {
  return useQuery({
    queryKey: ['github', 'repos', username, params],
    queryFn: async () => {
      const res = await externalApi.getGithubRepos(username, params);
      return res.data.data.repos;
    },
    enabled: !!username?.trim(),
    staleTime: 3 * 60 * 1000,
    retry: 2,
  });
};

export const useSearchGithubRepos = (query, params = {}) => {
  return useQuery({
    queryKey: ['github', 'search', query, params],
    queryFn: async () => {
      const res = await externalApi.searchGithubRepos({ q: query, ...params });
      return res.data.data;
    },
    enabled: !!query?.trim() && query.length >= 2,
    staleTime: 2 * 60 * 1000,
    retry: 1,
  });
};

export const useWeather = (city) => {
  return useQuery({
    queryKey: ['weather', city],
    queryFn: async () => {
      const res = await externalApi.getWeather(city);
      return res.data.data.weather;
    },
    enabled: !!city?.trim(),
    staleTime: 10 * 60 * 1000,
    retry: 2,
  });
};

export const useNews = (params = {}) => {
  return useQuery({
    queryKey: ['news', params],
    queryFn: async () => {
      const res = await externalApi.getNews(params);
      return res.data.data;
    },
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
};
