// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// API Messages
export const MESSAGES = {
  // Auth
  REGISTER_SUCCESS: 'Registration successful',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logged out successfully',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_NOT_FOUND: 'User not found',
  USER_EXISTS: 'User with this email already exists',
  UNAUTHORIZED: 'You are not authorized to access this resource',
  TOKEN_INVALID: 'Invalid or expired token',
  TOKEN_MISSING: 'Access token is missing',

  // Items
  ITEM_CREATED: 'Item created successfully',
  ITEM_UPDATED: 'Item updated successfully',
  ITEM_DELETED: 'Item deleted successfully',
  ITEM_NOT_FOUND: 'Item not found',
  ITEMS_FETCHED: 'Items fetched successfully',

  // External APIs
  EXTERNAL_API_ERROR: 'Failed to fetch data from external API',
  EXTERNAL_DATA_SAVED: 'External data saved successfully',
  CACHE_HIT: 'Data served from cache',

  // General
  SERVER_ERROR: 'Internal server error',
  VALIDATION_ERROR: 'Validation failed',
  RATE_LIMIT_EXCEEDED: 'Too many requests, please try again later',
};

// Cache Keys
export const CACHE_KEYS = {
  GITHUB_USER: (username) => `github:user:${username}`,
  GITHUB_REPOS: (username) => `github:repos:${username}`,
  WEATHER: (city) => `weather:${city}`,
  NEWS: (category) => `news:${category}`,
};

// Roles
export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

// OAuth Providers
export const OAUTH_PROVIDERS = {
  GOOGLE: 'google',
  LOCAL: 'local',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};
