/**
 * Extract user-friendly error message from Axios error
 */
export const getErrorMessage = (err, fallback = 'Something went wrong') => {
  return err?.response?.data?.message || err?.message || fallback;
};

/**
 * Capitalize first letter of a string
 */
export const capitalize = (str = '') =>
  str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');

/**
 * Truncate a string to maxLength with ellipsis
 */
export const truncate = (str = '', maxLength = 60) =>
  str.length > maxLength ? `${str.slice(0, maxLength)}…` : str;

/**
 * Format a date string to human-readable format
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
