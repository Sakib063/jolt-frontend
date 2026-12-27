import { useState } from 'react';

import Logo from '../components/Logo.jsx';
import Dashboard from './Dashboard.jsx';
import Login from './Login.jsx';

// Kept only until the browser tab is closed
const KEY = 'admin-token';

const Admin = () => {
  const [token, setToken] = useState(() => sessionStorage.getItem(KEY));

  const logIn = (value) => {
    sessionStorage.setItem(KEY, value);
    setToken(value);
  };

  const logOut = () => {
    sessionStorage.removeItem(KEY);
    setToken(null);
  };

  return (
    <>
      <header className="header">
        <Logo />
        {token && (
          <button type="button" className="text-link" onClick={logOut}>
            Log out
          </button>
        )}
      </header>
      <main className="admin">
        {token ? <Dashboard token={token} onExpired={logOut} /> : <Login onLogin={logIn} />}
      </main>
    </>
  );
};

export default Admin;
