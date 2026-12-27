import { lazy, useEffect, useRef, useState } from 'react';

import { STEPS } from '../content/steps.js';
import useMediaQuery, { useReducedMotion } from '../hooks/useMediaQuery.js';
import supportsWebGL from '../scenes/supportsWebGL.js';
import Scene from './Scene.jsx';

const PhoneScene = lazy(() => import('../scenes/PhoneScene.jsx'));
const SCREENS = STEPS.map((step) => step.screen);

// The step crossing the middle of the window is the active one
const useActiveStep = (listRef) => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const items = [...listRef.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(items.indexOf(entry.target));
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [listRef]);
  return active;
};

const HowItWorks = () => {
  const list = useRef(null);
  const active = useActiveStep(list);
  const isWide = useMediaQuery('(min-width: 860px)');
  const still = useReducedMotion();
  const uses3D = isWide && !still && supportsWebGL;

  return (
    <section className="how" id="how">
      <h2>From a post to a plan, in five steps</h2>
      <div className={uses3D ? 'walkthrough has-phone' : 'walkthrough'}>
        <ol ref={list}>
          {STEPS.map(({ title, text, screen, alt }, i) => (
            <li key={title} className={i === active ? 'is-active' : undefined}>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <img
                className={uses3D ? 'visually-hidden' : 'screen'}
                src={screen}
                alt={alt}
                width="1125"
                height="2436"
                loading="lazy"
              />
            </li>
          ))}
        </ol>
        {uses3D && (
          <Scene
            scene={PhoneScene}
            className="phone"
            screens={SCREENS}
            active={active}
            fallback={<img className="screen" src={SCREENS[active]} alt="" />}
          />
        )}
      </div>
      <p className="note">These are real screens from the app. The jobs and companies are made up.</p>
    </section>
  );
};

export default HowItWorks;
