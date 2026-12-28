import { useSyncExternalStore } from 'react';

import { onTokenChange, readToken } from '../webapp/tokenStore.js';

const subscribe = (onChange) => {
  const stop = onTokenChange(onChange);
  // The Back button can bring this page back as it was before logging in
  window.addEventListener('pageshow', onChange);
  return () => {
    stop();
    window.removeEventListener('pageshow', onChange);
  };
};

const useIsLoggedIn = () => useSyncExternalStore(subscribe, () => Boolean(readToken()));

export default useIsLoggedIn;
