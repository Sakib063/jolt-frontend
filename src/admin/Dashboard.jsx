import { useCallback, useEffect, useState } from 'react';

import { request } from '../api.js';
import ReviewList from './ReviewList.jsx';
import UserTable from './UserTable.jsx';

const Dashboard = ({ token, onExpired }) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const run = useCallback(
    async (change) => {
      try {
        if (change) await request(change.path, { ...change, token });
        const [stats, users, reviews] = await Promise.all(
          ['stats', 'users', 'reviews'].map((name) => request(`/admin/${name}`, { token }))
        );
        setData({ stats, users, reviews });
        setError(null);
      } catch (err) {
        if (err.status === 401) onExpired();
        else setError(err.message);
      }
    },
    [token, onExpired]
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- state changes only after the requests finish
    run();
  }, [run]);

  const failed = error && (
    <p className="form-error" role="alert">
      {error}{' '}
      <button type="button" className="text-link" onClick={() => run()}>
        Try again
      </button>
    </p>
  );
  if (!data) return failed || <p>Loading…</p>;

  const { stats, users, reviews } = data;
  return (
    <>
      <h1>Overview</h1>
      {failed}
      <dl className="stats">
        <div>
          <dt>Downloads</dt>
          <dd>{stats.downloads.total}</dd>
          <dd>{stats.downloads.lastWeek} in the last 7 days</dd>
        </div>
        <div>
          <dt>Users</dt>
          <dd>{stats.users}</dd>
        </div>
        <div>
          <dt>Reviews</dt>
          <dd>{stats.reviews}</dd>
          <dd>{stats.pendingReviews} waiting for approval</dd>
        </div>
      </dl>
      <h2>Reviews</h2>
      <ReviewList reviews={reviews} onChange={run} />
      <h2>Users</h2>
      <UserTable users={users} total={stats.users} />
    </>
  );
};

export default Dashboard;
