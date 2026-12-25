import { useEffect, useState } from 'react';

// Tells whether an element is on screen, so that hidden scenes can stop drawing
const useInView = (ref) => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
};

export default useInView;
