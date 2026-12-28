import { useEffect, useSyncExternalStore } from 'react';

const subscribe = (onChange) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

export const goTo = (path) => {
  window.location.hash = path;
};

/** The parts of an address such as #/jobs/123/edit */
const useRoute = () => {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [hash]);
  return hash.replace(/^#\/?/, '').split('/');
};

export default useRoute;
