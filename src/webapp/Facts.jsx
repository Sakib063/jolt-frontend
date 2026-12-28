const isShort = (text) => text.length <= 22 && !text.includes('\n');

/** Labelled facts in two columns. Long ones, and short ones with no pair, take the full width. */
const Facts = ({ facts }) => {
  const rows = [];
  for (const fact of facts) {
    const last = rows.at(-1);
    if (last?.length === 1 && isShort(last[0].text) && isShort(fact.text)) last.push(fact);
    else rows.push([fact]);
  }

  return (
    <dl className="w-facts">
      {rows.flatMap((row) =>
        row.map(({ label, text }) => (
          <div key={label} className={row.length === 1 ? 'is-wide' : undefined}>
            <dt>{label}</dt>
            <dd className={isShort(text) ? 'is-short' : undefined}>{text}</dd>
          </div>
        ))
      )}
    </dl>
  );
};

export default Facts;
