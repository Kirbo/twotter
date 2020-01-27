const { shell } = window.require('electron');

/**
 * Open URL in external browser.
 * @param {string} url - URL to open in external browser
 */
export const openExternal = (url: string) => {
  shell.openExternal(url);
};
