import { Link } from 'react-router-dom';

const users = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Rahul' },
  { id: 3, name: 'Aman' },
];

function Users() {
  return (
    <div>
      <h2>User List</h2>

      {users.map(user => (
        <p key={user.id}>
          <Link to={`/users/${user.id}`}>
            {user.name}
          </Link>
        </p>
      ))}
    </div>
  );
}

export default Users;
