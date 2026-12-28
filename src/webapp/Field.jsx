import { useState } from 'react';

const Field = ({ label, multiline = false, ...props }) => {
  const Input = multiline ? 'textarea' : 'input';
  return (
    <label className="w-field">
      <span>{label}</span>
      <Input {...props} />
    </label>
  );
};

/** A password box with a button to show what was typed. */
export const PasswordField = (props) => {
  const [shown, setShown] = useState(false);
  return (
    <div className="w-password">
      <Field {...props} type={shown ? 'text' : 'password'} />
      <button
        type="button"
        className="w-link"
        aria-label={shown ? 'Hide password' : 'Show password'}
        onClick={() => setShown(!shown)}
      >
        {shown ? 'Hide' : 'Show'}
      </button>
    </div>
  );
};

/** The backend's limits for a new password. */
export const NEW_PASSWORD = { minLength: 8, maxLength: 72, autoComplete: 'new-password' };

/** Refuses a box with only spaces in it. */
export const REQUIRED = { required: true, pattern: '.*\\S.*' };

export const PERSON_FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name', ...REQUIRED },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', ...REQUIRED },
];

export default Field;
