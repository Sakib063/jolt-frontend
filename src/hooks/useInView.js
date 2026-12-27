import { useEffect, useState } from 'react';

// Tells whether at least this share of an element is on screen
const useInView = (ref, threshold = 0) => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
};

export default useInView;
