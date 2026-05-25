const isDev = process.env.NODE_ENV === 'development';

const logger = {
  info: (...args) => isDev && console.log('ℹ️ ', ...args),
  warn: (...args) => console.warn('⚠️ ', ...args),
  error: (...args) => console.error('❌', ...args),
  success: (...args) => isDev && console.log('✅', ...args),
};

export default logger;
