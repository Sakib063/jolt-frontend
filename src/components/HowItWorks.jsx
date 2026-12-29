import { useEffect, useRef, useState } from 'react';

import { VIEWS } from '../content/steps.js';
import useMediaQuery, { useIsPhone } from '../hooks/useMediaQuery.js';
import BrowserBar from './BrowserBar.jsx';
import ViewTabs from './ViewTabs.jsx';

// Beside the picture, the active step is the one crossing the middle of the window.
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
  const isPhone = useIsPhone();
  const [viewId, setViewId] = useState(VIEWS[0].id);
  // The site version is only for computers, so phones see the app
  const { id, steps, width, height, address } = VIEWS.find(
    (view) => view.id === (isPhone ? 'app' : viewId)
  );
  const tabs = !isPhone && <ViewTabs views={VIEWS} selected={id} onChange={setViewId} />;

  return (
    <section className="how" id="how">
      <h2>From a post to a plan, in five steps</h2>
      {!isWide && tabs}
      <div className={`${isWide ? 'has-screen' : 'swipe'} is-${id}`}>
        {isWide && (
          <div className="stage-screen">
            {tabs}
            <div key={id} aria-hidden="true" className="frame" style={{ '--side': active % 2 ? 1 : -1 }}>
              {address && <BrowserBar address={address} />}
              <div className="frame-screen">
                {steps.map(({ title, screen }, i) => (
                  <img key={title} src={screen} alt="" style={{ '--from': Math.sign(i - active) }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <ol ref={list} tabIndex={isWide ? undefined : 0} aria-label="Steps">
          {/* Keyed by position, so switching the view keeps your place */}
          {steps.map(({ title, text, screen, alt }, i) => (
            <li key={i} className={i === active ? 'is-active' : undefined}>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <img
                className={isWide ? 'visually-hidden' : 'screen'}
                src={screen}
                alt={alt}
                width={width}
                height={height}
                loading="lazy"
              />
            </li>
          ))}
        </ol>
        {!isWide && (
          <div className="dots" aria-hidden="true">
            {steps.map(({ title }, i) => (
              <i key={title} className={i === active ? 'is-active' : undefined} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HowItWorks;
