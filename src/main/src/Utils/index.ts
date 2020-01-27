// import log from '../../../logger';

/**
 * Get parameter from URI.
 * @param {string} uri - URI
 * @param {string} name - Parameter name to get
 * @returns {string} parameterValue
 */
export const getParameterByName = (uri: string, name: string) => {
  const match = RegExp(`[?&#]${name}=([^&]*)`).exec(uri);
  return match && decodeURIComponent(match[1].replace(/\+/g, ' '));
};
