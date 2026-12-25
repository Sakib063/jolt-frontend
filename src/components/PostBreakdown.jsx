import { useState } from 'react';

import { FIELDS } from '../content/fields.js';
import { SAMPLE_POST } from '../content/samplePost.js';

const PostBreakdown = () => {
  const [active, setActive] = useState('title');
  const highlight = (field) => (field === active ? 'is-active' : undefined);

  return (
    <section className="breakdown" id="what">
      <div className="section-head">
        <h2>You paste a post. It fills in the form.</h2>
        <p>
          We gave the app this sample post, and these are the details it picked out. Choose one to
          see where it came from.
        </p>
      </div>
      <div className="breakdown-body">
        <p className="post">
          {SAMPLE_POST.map(({ text, field }) =>
            field ? (
              <mark key={field} className={highlight(field)} onPointerEnter={() => setActive(field)}>
                {text}
              </mark>
            ) : (
              text
            )
          )}
        </p>
        <ul className="fields">
          {FIELDS.map(({ id, label, value }) => (
            <li key={id}>
              <button
                type="button"
                className={highlight(id)}
                aria-pressed={id === active}
                onClick={() => setActive(id)}
                onFocus={() => setActive(id)}
                onPointerEnter={() => setActive(id)}
              >
                <span>{label}</span>
                {value}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PostBreakdown;
