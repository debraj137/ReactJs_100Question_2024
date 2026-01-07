import { useParams } from 'react-router-dom';

function UserDetails() {
  const { id } = useParams(); // dynamic param

  return (
    <div>
      <h2>User Details Page</h2>
      <p>User ID: {id}</p>
    </div>
  );
}

export default UserDetails;
