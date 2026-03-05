import "../styles/Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero-content">
        <h1>
          Welcome to <span>The Social Hub</span>
        </h1>

        <p>
          Your one-stop hub for <strong>exciting events</strong> — meet,
          explore, and experience like never before!
        </p>

        <button className="explore-btn" type="submit" onClick={() => navigate("/events")}>Explore Events</button>
      </div>
    </div>
  );
};

export default Home;