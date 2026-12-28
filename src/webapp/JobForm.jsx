import { useState } from 'react';

import Chips from './Chips.jsx';
import Field from './Field.jsx';
import { JOB_TYPES, STATUSES, toneOf } from './jobEnums.js';
import {
  ALL_FIELDS,
  ALWAYS_SHOWN,
  APPLYING,
  PLACE,
  PROGRESS,
  REQUIREMENTS,
  ROLE,
} from './jobFields.js';
import SkillsField, { addSkills } from './SkillsField.jsx';
import useLeaveWarning from './useLeaveWarning.js';
import useSubmit from './useSubmit.js';

const STATUS_OPTIONS = STATUSES.map((status) => ({ ...status, tone: toneOf(status) }));

/** Used to review an extracted draft, fill in a job by hand and edit a saved job. */
const JobForm = ({ title, hint, job, isDraft = false, onSave, children }) => {
  const [skills, setSkills] = useState(job.skills ?? []);
  const [typed, setTyped] = useState('');
  const [jobType, setJobType] = useState(job.jobType ?? null);
  const [status, setStatus] = useState(job.status ?? 1);
  const [isChanged, setIsChanged] = useState(isDraft);
  const [showEmpty, setShowEmpty] = useState(false);
  const { busy, error, submit } = useSubmit(onSave);
  useLeaveWarning(isChanged);

  // What was empty at the start, so a field does not disappear while it is being cleared
  const [empty] = useState(() => {
    const isHidden = ({ name, required }) => !required && !ALWAYS_SHOWN.includes(name) && !job[name];
    return new Set(ALL_FIELDS.filter(isHidden).map(({ name }) => name));
  });
  const change = (set) => (value) => {
    set(value);
    setIsChanged(true);
  };

  const save = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    submit({
      ...Object.fromEntries(ALL_FIELDS.map(({ name }) => [name, (form.get(name) ?? '').trim()])),
      skills: addSkills(skills, typed),
      jobType,
      status,
    });
  };

  const render = (fields) =>
    fields
      .filter(({ name }) => showEmpty || !empty.has(name))
      .map((field) => (
        <Field key={field.name} {...field} defaultValue={job[field.name] ?? ''} />
      ));

  return (
    <form className="w-page" onSubmit={save} onInput={() => setIsChanged(true)}>
      <h1>{title}</h1>
      {hint && <p>{hint}</p>}
      <div className="w-form">
        <div className="w-stack">
          <fieldset className="w-card">
            <legend>Role</legend>
            {render(ROLE)}
          </fieldset>
          <fieldset className="w-card">
            <legend>Requirements</legend>
            {render(REQUIREMENTS)}
            <SkillsField
              skills={skills}
              typed={typed}
              onSkills={change(setSkills)}
              onTyped={setTyped}
            />
          </fieldset>
        </div>
        <div className="w-stack">
          <fieldset className="w-card">
            <legend>Location and benefits</legend>
            <Chips
              label="Job type"
              options={JOB_TYPES}
              selected={jobType}
              onChange={change(setJobType)}
            />
            {render(PLACE)}
          </fieldset>
          <fieldset className="w-card">
            <legend>Applying</legend>
            {render(APPLYING)}
          </fieldset>
          <fieldset className="w-card">
            <legend>Progress</legend>
            <Chips
              label="Status"
              options={STATUS_OPTIONS}
              selected={status}
              onChange={(value) => change(setStatus)(value ?? status)}
            />
            {render(PROGRESS)}
          </fieldset>
        </div>
      </div>
      <div className="w-save">
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="button" disabled={busy}>
          {busy ? 'Please wait…' : 'Save'}
        </button>
        {children}
        {empty.size > 0 && !showEmpty && (
          <button type="button" className="w-link" onClick={() => setShowEmpty(true)}>
            {empty.size === 1 ? 'Show 1 empty field' : `Show ${empty.size} empty fields`}
          </button>
        )}
      </div>
    </form>
  );
};

export default JobForm;
