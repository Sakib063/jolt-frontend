const KEY = 'jolt-token';

export const readToken = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const writeToken = (token) => {
  try {
    if (token) localStorage.setItem(KEY, token);
    else localStorage.removeItem(KEY);
  } catch {
    // The browser blocks storage, so the login lasts until the page is closed
  }
};

/** Calls back when another tab logs in or out. Returns a function that stops it. */
export const onTokenChange = (callback) => {
  const onStorage = ({ key }) => (key === KEY || key === null) && callback();
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
};
