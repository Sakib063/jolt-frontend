import { useState } from 'react';

import { request } from '../api.js';

const Login = ({ onLogin }) => {
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get('password');
    setBusy(true);
    setError(null);
    try {
      const { token } = await request('/admin-secret/login', { method: 'POST', body: { password } });
      onLogin(token);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form className="review-form login" onSubmit={submit}>
      <h1>Admin</h1>
      <label>
        Password
        <input type="password" name="password" required autoComplete="current-password" />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button" disabled={busy}>
        Log in
      </button>
    </form>
  );
};

export default Login;
