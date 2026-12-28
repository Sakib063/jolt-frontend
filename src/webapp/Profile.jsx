import { useCallback, useEffect, useState } from 'react';

import Avatar from './Avatar.jsx';
import EditProfile from './EditProfile.jsx';
import { goTo } from './useRoute.js';

const Details = ({ user }) => (
  <>
    <div className="w-person">
      <Avatar name={user.name} />
      <h1>{user.name}</h1>
    </div>
    <div className="w-card">
      <h2>Your details</h2>
      <dl className="w-stack">
        {[
          ['Name', user.name],
          ['Phone number', user.phone],
          ['Email', user.email],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="w-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
    <a href="#/profile/edit" className="button">
      Edit profile
    </a>
  </>
);

const Profile = ({ api, isEditing, onLogOut }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(
    () =>
      api('/users/me').then(
        (data) => {
          setUser(data);
          setError(null);
        },
        (err) => setError(err.message)
      ),
    [api]
  );
  useEffect(() => {
    load();
  }, [load]);

  if (user && isEditing) {
    const save = async (body) => {
      setUser(await api('/users/me', { method: 'PATCH', body }));
      goTo('/profile');
    };
    return <EditProfile user={user} onSave={save} />;
  }

  return (
    <div className="w-page w-small">
      {user && <Details user={user} />}
      {!user && !error && <p>Loading…</p>}
      {!user && error && (
        <p className="form-error" role="alert">
          {error}{' '}
          <button type="button" className="w-link" onClick={load}>
            Try again
          </button>
        </p>
      )}
      {/* Always available, even when the profile cannot be loaded */}
      <button type="button" className="w-link w-danger" onClick={onLogOut}>
        Log out
      </button>
    </div>
  );
};

export default Profile;
