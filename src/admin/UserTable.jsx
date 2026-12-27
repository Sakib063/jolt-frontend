import formatDate from './formatDate.js';

const UserTable = ({ users, total }) => {
  if (!users.length) return <p>No users yet.</p>;

  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Joined</th>
            <th>Saved jobs</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td data-label="Name">{user.name}</td>
              <td data-label="Email">{user.email}</td>
              <td data-label="Joined">{formatDate(user.createdAt)}</td>
              <td data-label="Saved jobs">{user.jobs}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {users.length < total && <p>Showing the newest {users.length}.</p>}
    </div>
  );
};

export default UserTable;
