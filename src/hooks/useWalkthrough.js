import { useEffect, useState } from 'react';

import useInView from './useInView.js';
import { useReducedMotion } from './useMediaQuery.js';

const STEP_MS = 600;

// Steps through a list once while the element is on screen. It stays where it is once stopped,
// and never starts for people who prefer less motion
const useWalkthrough = (ref, count) => {
  const still = useReducedMotion();
  const inView = useInView(ref, 0.5);
  const [step, setStep] = useState(0);
  const [stopped, setStopped] = useState(false);
  const done = still || stopped || step === count - 1;

  useEffect(() => {
    if (!inView || done) return undefined;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [inView, done, step]);

  return { step, done, stop: () => setStopped(true) };
};

export default useWalkthrough;
