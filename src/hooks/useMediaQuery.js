import { useCallback, useSyncExternalStore } from 'react';

const useMediaQuery = (query) => {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query]
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
};

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

// Touch is the main input on phones and tablets, however wide the browser says the page is
export const useIsPhone = () => useMediaQuery('(pointer: coarse)');

export default useMediaQuery;
