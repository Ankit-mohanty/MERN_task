import axios from 'axios';
import axiosRetry from 'axios-retry';

/**
 * Creates an axios instance with retry logic and error handling
 */
const createApiClient = (baseURL, options = {}) => {
  const client = axios.create({
    baseURL,
    timeout: options.timeout || 10000,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  // Configure retry logic
  axiosRetry(client, {
    retries: options.retries || 3,
    retryDelay: (retryCount, error) => {
      console.log(`🔄 Retry attempt ${retryCount} for: ${error.config?.url}`);
      // Exponential backoff: 1s, 2s, 4s
      return axiosRetry.exponentialDelay(retryCount);
    },
    retryCondition: (error) => {
      // Retry on network errors or 5xx errors (not on 4xx client errors)
      return (
        axiosRetry.isNetworkOrIdempotentRequestError(error) ||
        (error.response?.status >= 500 && error.response?.status < 600)
      );
    },
    onRetry: (retryCount, error) => {
      console.warn(
        `⚠️  Retrying request (${retryCount}/3): ${error.config?.url} - ${error.message}`
      );
    },
  });

  // Request interceptor
  client.interceptors.request.use(
    (config) => {
      config.metadata = { startTime: Date.now() };
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor
  client.interceptors.response.use(
    (response) => {
      const duration = Date.now() - response.config.metadata?.startTime;
      console.log(
        `📡 External API [${response.config.method?.toUpperCase()}] ${response.config.url} → ${response.status} (${duration}ms)`
      );
      return response;
    },
    (error) => {
      const status = error.response?.status;
      const url = error.config?.url;

      if (status === 429) {
        console.warn(`🚫 Rate limited by external API: ${url}`);
      } else if (status >= 500) {
        console.error(`💥 External API server error: ${url} (${status})`);
      } else {
        console.error(`❌ External API error: ${url} (${status}) - ${error.message}`);
      }

      return Promise.reject(error);
    }
  );

  return client;
};

// Pre-configured clients for each external API
export const githubClient = createApiClient('https://api.github.com', {
  headers: {
    Authorization: process.env.GITHUB_API_TOKEN
      ? `Bearer ${process.env.GITHUB_API_TOKEN}`
      : undefined,
    Accept: 'application/vnd.github.v3+json',
    'X-GitHub-Api-Version': '2022-11-28',
  },
  retries: 3,
});

export const weatherClient = createApiClient('https://api.openweathermap.org', {
  retries: 2,
});

export const newsClient = createApiClient('https://newsapi.org', {
  retries: 2,
});

export default createApiClient;
