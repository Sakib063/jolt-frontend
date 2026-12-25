import { lazy, useEffect, useState } from 'react';

import { useReducedMotion } from '../hooks/useMediaQuery.js';
import Download from './Download.jsx';
import Scene from './Scene.jsx';

// The cards draw their text once, so the font has to be ready first
const JobsScene = lazy(async () => {
  const [scene] = await Promise.all([
    import('../scenes/JobsScene.jsx'),
    document.fonts.load('800 42px Manrope').catch(() => null),
  ]);
  return scene;
});

const SORT_AFTER_MS = 2600;

const Hero = () => {
  const still = useReducedMotion();
  const [sorted, setSorted] = useState(still);

  useEffect(() => {
    const timer = setTimeout(() => setSorted(true), SORT_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="top">
      <Scene scene={JobsScene} className="hero-scene" sorted={sorted} still={still} />
      <div className="hero-text">
        <h1>Every job you applied for, sorted</h1>
        <p>
          One was on Facebook, one on LinkedIn, one in a friend&rsquo;s message. Paste each post
          into Job Tracker and it keeps the details, and where you stand, in one list.
        </p>
        <Download />
        <div className="hero-actions">
          <a className="text-link" href="#how">
            See how it works
          </a>
          <button type="button" className="text-link" onClick={() => setSorted(!sorted)}>
            {sorted ? 'Scatter the jobs' : 'Sort the jobs'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
