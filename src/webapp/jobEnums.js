// The numbers must match the backend: constants/jobStatus.js and constants/jobType.js

export const STATUSES = [
  { value: 1, label: 'Pending', stage: 'pending' },
  { value: 2, label: 'Round 1', stage: 'interviews' },
  { value: 3, label: 'Round 2', stage: 'interviews' },
  { value: 4, label: 'Round 3', stage: 'interviews' },
  { value: 5, label: 'Round 4', stage: 'interviews' },
  { value: 6, label: 'Rejected', stage: 'rejected' },
];

export const JOB_TYPES = [
  { value: 1, label: 'Remote' },
  { value: 2, label: 'Onsite' },
  { value: 3, label: 'Hybrid' },
];

/** In the order the job list shows them. The tones are classes in styles.css */
export const STAGES = [
  { value: 'interviews', label: 'Interviews', tone: 'blue' },
  { value: 'pending', label: 'Pending', tone: 'pending' },
  { value: 'rejected', label: 'Rejected', tone: 'coral' },
];

export const statusOf = (job) => STATUSES.find(({ value }) => value === job.status) ?? STATUSES[0];

export const toneOf = (status) => STAGES.find(({ value }) => value === status.stage).tone;

/** The round that follows, or undefined when there is none. */
export const nextStatus = ({ value }) =>
  value < 5 ? STATUSES.find((status) => status.value === value + 1) : undefined;
