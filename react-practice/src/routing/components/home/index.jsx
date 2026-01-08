import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate("/login"); // programmatic navigation
  };

  return (
    <div>
      <h1>Home Page</h1>
      <button onClick={goToAbout}>Go to Login</button>
    </div>
  );
}

export default Home;
