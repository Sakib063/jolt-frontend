/** Switches the steps between the site and the app. */
const ViewTabs = ({ views, selected, onChange }) => (
  <div className="view-tabs">
    <div role="group" aria-label="Show the steps on">
      {views.map(({ id, label }) => (
        <button key={id} type="button" aria-pressed={id === selected} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  </div>
);

export default ViewTabs;
