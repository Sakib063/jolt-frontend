import { useState } from 'react';

import Field, { NEW_PASSWORD, PasswordField, PERSON_FIELDS } from './Field.jsx';
import useLeaveWarning from './useLeaveWarning.js';
import useSubmit from './useSubmit.js';

const EditProfile = ({ user, onSave }) => {
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [isChanged, setIsChanged] = useState(false);
  const { busy, error, submit } = useSubmit(onSave);
  useLeaveWarning(isChanged);

  // The backend asks for the current password for these changes
  const needsPassword = password !== '' || email.trim().toLowerCase() !== user.email;

  const save = (event) => {
    event.preventDefault();
    const { password: newPassword, ...values } = Object.fromEntries(
      new FormData(event.currentTarget)
    );
    submit({ ...values, ...(newPassword && { password: newPassword }) });
  };

  return (
    <form className="w-page w-small" onSubmit={save} onInput={() => setIsChanged(true)}>
      <h1>Edit profile</h1>
      <fieldset className="w-card">
        <legend>Your details</legend>
        {PERSON_FIELDS.map((field) => (
          <Field key={field.name} {...field} defaultValue={user[field.name]} />
        ))}
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </fieldset>
      <fieldset className="w-card">
        <legend>Password</legend>
        <PasswordField
          label="New password (optional)"
          name="password"
          {...NEW_PASSWORD}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {needsPassword ? (
          <PasswordField
            label="Current password"
            name="currentPassword"
            required
            autoComplete="current-password"
          />
        ) : (
          <p>Changing your email or password needs your current password.</p>
        )}
      </fieldset>
      <div className="w-save">
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="button" disabled={busy}>
          {busy ? 'Please wait…' : 'Save'}
        </button>
        <a href="#/profile">Cancel</a>
      </div>
    </form>
  );
};

export default EditProfile;
