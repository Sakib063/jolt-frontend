/** Options to pick one from. Calls onChange with null when the selected one is clicked again. */
const Chips = ({ label, options, selected, onChange }) => (
  <div className="w-chips" role="group" aria-label={label}>
    {options.map(({ value, label: text, tone = '' }) => (
      <button
        key={value}
        type="button"
        className={`w-chip ${tone}`}
        aria-pressed={value === selected}
        onClick={() => onChange(value === selected ? null : value)}
      >
        {text}
      </button>
    ))}
  </div>
);

export default Chips;
