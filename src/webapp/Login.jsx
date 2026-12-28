import { useState } from 'react';

import Logo from '../components/Logo.jsx';
import Field, { NEW_PASSWORD, PasswordField, PERSON_FIELDS } from './Field.jsx';
import useSubmit from './useSubmit.js';

const Login = ({ onSubmit, notice }) => {
  const [isNew, setIsNew] = useState(false);
  const { busy, error, submit } = useSubmit((form) =>
    onSubmit(isNew ? '/auth/register' : '/auth/login', Object.fromEntries(form))
  );
  const message = error ?? notice;

  return (
    <main className="w-narrow">
      <a href="/" aria-label="JOLT home page">
        <Logo />
      </a>
      <h1>{isNew ? 'Start tracking your applications' : 'Know where every application stands'}</h1>
      <form
        className="w-stack"
        onSubmit={(event) => {
          event.preventDefault();
          submit(new FormData(event.currentTarget));
        }}
      >
        {isNew && PERSON_FIELDS.map((field) => <Field key={field.name} {...field} />)}
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <PasswordField
          label="Password"
          name="password"
          required
          {...(isNew ? NEW_PASSWORD : { autoComplete: 'current-password' })}
        />
        {message && (
          <p className="form-error" role="alert">
            {message}
          </p>
        )}
        <button className="button" disabled={busy}>
          {busy ? 'Please wait…' : isNew ? 'Create account' : 'Log in'}
        </button>
        <button type="button" className="w-link" disabled={busy} onClick={() => setIsNew(!isNew)}>
          {isNew ? 'I already have an account' : 'Create an account'}
        </button>
      </form>
      <p className="w-muted">Use the same account as in the Android app.</p>
    </main>
  );
};

export default Login;
