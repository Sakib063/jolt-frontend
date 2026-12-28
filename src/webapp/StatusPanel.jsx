import { STATUSES, statusOf, toneOf } from './jobEnums.js';

const ROUNDS = [1, 2, 3, 4];

/** Shows how far a job has got. Clicking it lists every other status. */
const StatusPanel = ({ job, disabled, onChange }) => {
  const status = statusOf(job);
  // The round a job was rejected in is not stored, so no step is filled
  const filled = status.stage === 'rejected' ? 0 : status.value - 1;

  return (
    <div className={`w-status ${toneOf(status)}`}>
      <div aria-hidden="true">
        <b>{status.stage === 'interviews' ? `${status.label} of 4` : status.label}</b>
        <span>Change</span>
      </div>
      <div className="w-track" aria-hidden="true">
        {ROUNDS.map((round) => (
          <i key={round} className={round <= filled ? 'is-filled' : undefined} />
        ))}
      </div>
      <select
        aria-label="Status"
        value={status.value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {STATUSES.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StatusPanel;
