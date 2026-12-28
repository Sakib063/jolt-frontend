import Field from './Field.jsx';

/** The skills with any typed ones added. Commas separate several. */
export const addSkills = (skills, typed) => [
  ...new Set([...skills, ...typed.split(',').map((skill) => skill.trim())].filter(Boolean)),
];

/** Shows skills as removable chips, with a box to add more. */
const SkillsField = ({ skills, typed, onSkills, onTyped }) => {
  const add = () => {
    onSkills(addSkills(skills, typed));
    onTyped('');
  };

  return (
    <>
      {skills.length > 0 && (
        <ul className="w-chips" aria-label="Skills">
          {skills.map((skill) => (
            <li key={skill} className="w-chip">
              {skill}
              <button
                type="button"
                aria-label={`Remove ${skill}`}
                onClick={() => onSkills(skills.filter((item) => item !== skill))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="w-password">
        <Field
          label="Add a skill"
          value={typed}
          onChange={(event) => onTyped(event.target.value)}
          onKeyDown={(event) => {
            // Enter would save the whole form
            if (event.key !== 'Enter') return;
            event.preventDefault();
            add();
          }}
        />
        <button type="button" className="w-link" onClick={add}>
          Add
        </button>
      </div>
    </>
  );
};

export default SkillsField;
