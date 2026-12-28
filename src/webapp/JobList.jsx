import Avatar from './Avatar.jsx';
import Chips from './Chips.jsx';
import { STAGES, statusOf, toneOf } from './jobEnums.js';

const ALL = 'all';

const JobList = ({ jobs, shown, openId, stage, onStage }) => {
  const count = (value) => jobs.filter((job) => statusOf(job).stage === value).length;
  const filters = [
    { value: ALL, label: `All ${jobs.length}` },
    ...STAGES.map((item) => ({ ...item, label: `${item.label} ${count(item.value)}` })),
  ];

  return (
    <aside className="w-list" aria-label="My jobs">
      <Chips
        label="Stage"
        options={filters}
        selected={stage ?? ALL}
        onChange={(value) => onStage(value === ALL ? null : value)}
      />
      {!shown.length && <p>No jobs in this stage</p>}
      <ul>
        {shown.map((job) => {
          const status = statusOf(job);
          return (
            <li key={job._id}>
              <a
                href={`#/jobs/${job._id}`}
                className={`w-row ${toneOf(status)}`}
                aria-current={job._id === openId || undefined}
              >
                <Avatar name={job.company} />
                <span>
                  <b>{job.title}</b>
                  <small>{job.company}</small>
                </span>
                <strong>{status.label}</strong>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default JobList;
