import { useEffect, useRef, useState } from 'react';

import { FIELDS } from '../content/fields.js';
import { SAMPLE_POST } from '../content/samplePost.js';
import useWalkthrough from '../hooks/useWalkthrough.js';

const PostBreakdown = () => {
  const body = useRef(null);
  const list = useRef(null);
  const { step, done, stop } = useWalkthrough(body, FIELDS.length);
  const [selected, setSelected] = useState(null);
  const active = selected ?? FIELDS[step].id;

  const select = (field) => {
    stop();
    setSelected(field);
  };
  // The page may be scrolling under the pointer, so hovering waits for the walkthrough to end
  const hover = (field) => done && setSelected(field);

  // On phones the details are a row, which follows along
  useEffect(() => {
    if (done) return;
    const row = list.current;
    const left = row.children[step].offsetLeft - row.children[0].offsetLeft;
    row.scrollTo({ left, behavior: 'smooth' });
  }, [step, done]);

  const highlight = (field) => (field === active ? 'is-active' : undefined);

  return (
    <section className="breakdown" id="what">
      <div className="section-head">
        <h2>You paste a post. It fills in the form.</h2>
        <p>
          Post the entire job ad, and JOLT extracts the details. It's faster than typing, and you'll never miss a detail.
        </p>
      </div>
      <div className="breakdown-body" ref={body}>
        <p className="post">
          {SAMPLE_POST.map(({ text, field }) =>
            field ? (
              <mark
                key={field}
                className={highlight(field)}
                onClick={() => select(field)}
                onPointerEnter={() => hover(field)}
              >
                {text}
              </mark>
            ) : (
              text
            )
          )}
        </p>
        <ul className="fields" ref={list} onPointerDown={stop}>
          {FIELDS.map(({ id, label, value }, i) => (
            <li key={id}>
              <button
                type="button"
                className={highlight(id)}
                aria-pressed={id === active}
                onClick={() => select(id)}
                onFocus={() => select(id)}
                onPointerEnter={() => hover(id)}
              >
                <span>{label}</span>
                <b className={done || i <= step ? undefined : 'is-empty'}>{value}</b>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PostBreakdown;
