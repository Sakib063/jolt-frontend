const ICONS = {
  site: 'M3 4h18v12H3zM8 20h8M12 16v4',
  app: 'M7 2.5h10v19H7zM11 18.5h2',
};

/** Switches the steps between the online version and the app. */
const ViewTabs = ({ views, selected, onChange }) => (
  <div className="view-tabs">
    <div
      role="group"
      aria-label="Show the steps for"
      style={{ '--selected': views.findIndex(({ id }) => id === selected) }}
    >
      {views.map(({ id, label }) => (
        <button key={id} type="button" aria-pressed={id === selected} onClick={() => onChange(id)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={ICONS[id]} />
          </svg>
          {label}
        </button>
      ))}
    </div>
  </div>
);

export default ViewTabs;
