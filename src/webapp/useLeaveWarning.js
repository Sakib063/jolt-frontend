import { useEffect } from 'react';

/** Asks before a link or closing the tab throws away what was typed. */
const useLeaveWarning = (active) => {
  useEffect(() => {
    if (!active) return undefined;
    const onUnload = (event) => event.preventDefault();
    const onClick = (event) => {
      const link = event.target.closest('a');
      if (!link || link.target === '_blank') return;
      if (!window.confirm('Leave without saving?')) event.preventDefault();
    };
    window.addEventListener('beforeunload', onUnload);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('beforeunload', onUnload);
      document.removeEventListener('click', onClick, true);
    };
  }, [active]);
};

export default useLeaveWarning;
