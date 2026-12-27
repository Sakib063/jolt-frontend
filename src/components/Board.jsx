import { JOBS } from '../content/jobs.js';

// Loose job cards file themselves into a list, then a few stages turn over.
// It is all CSS, plays once, and without motion it simply shows the finished list
const Board = () => (
  <ul className="board" aria-label="Example list of jobs and their stages">
    {JOBS.map(({ title, company, from, stage, tone, start: [x, y, turn] }, i) => (
      <li key={title} className={tone} style={{ '--i': i, '--x': x, '--y': y, '--turn': turn }}>
        <i aria-hidden="true">{company[0]}</i>
        <p>
          <b>{title}</b>
          {company}
        </p>
        <span className={from ? 'stage is-turning' : 'stage'}>
          {from && (
            <span className={from === 'Pending' ? 'old pending' : 'old blue'} aria-hidden="true">
              {from}
            </span>
          )}
          <span className="new">{stage}</span>
        </span>
      </li>
    ))}
  </ul>
);

export default Board;
