import { useEffect, useRef, useState } from 'react';

import { STEPS } from '../content/steps.js';
import useMediaQuery from '../hooks/useMediaQuery.js';

// Beside the phone, the active step is the one crossing the middle of the window.
// In the swipeable row, it is the one in view
const useActiveStep = (listRef, isRow) => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const items = [...listRef.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(items.indexOf(entry.target));
      },
      isRow
        ? { root: listRef.current, threshold: 0.7 }
        : { rootMargin: '-50% 0px -50% 0px' }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [listRef, isRow]);
  return active;
};

const HowItWorks = () => {
  const list = useRef(null);
  const isWide = useMediaQuery('(min-width: 860px)');
  const active = useActiveStep(list, !isWide);

  return (
    <section className="how" id="how">
      <h2>From a post to a plan, in five steps</h2>
      <div className={isWide ? 'has-phone' : 'swipe'}>
        <ol ref={list} tabIndex={isWide ? undefined : 0} aria-label="Steps">
          {STEPS.map(({ title, text, screen, alt }, i) => (
            <li key={title} className={i === active ? 'is-active' : undefined}>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <img
                className={isWide ? 'visually-hidden' : 'screen'}
                src={screen}
                alt={alt}
                width="750"
                height="1624"
                loading="lazy"
              />
            </li>
          ))}
        </ol>
        {!isWide && (
          <div className="dots" aria-hidden="true">
            {STEPS.map(({ title }, i) => (
              <i key={title} className={i === active ? 'is-active' : undefined} />
            ))}
          </div>
        )}
        {isWide && (
          <div className="phone" aria-hidden="true">
            <div className="phone-frame" style={{ '--side': active % 2 ? 1 : -1 }}>
              {STEPS.map(({ title, screen }, i) => (
                <img key={title} src={screen} alt="" style={{ '--from': Math.sign(i - active) }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default HowItWorks;
