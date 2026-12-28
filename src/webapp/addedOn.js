const DAY_MS = 86_400_000;

const dayOf = (date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());

const addedOn = (value) => {
  const date = new Date(value);
  const now = new Date();
  const days = Math.round((dayOf(now) - dayOf(date)) / DAY_MS);
  if (days <= 0) return 'Added today';
  if (days === 1) return 'Added yesterday';
  if (days < 7) return `Added ${days} days ago`;
  const year = date.getFullYear() === now.getFullYear() ? undefined : 'numeric';
  return `Added ${date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year })}`;
};

export default addedOn;
