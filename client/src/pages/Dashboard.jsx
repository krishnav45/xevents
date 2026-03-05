import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/registration/my-events",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (res.ok) {
          setEvents(data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [token]);

  return (
    <div className="dashboard-container">
      <h1 className="welcome-text">
        Welcome, {user?.name} 👋
      </h1>

      <h2 className="section-title">Your Registered Events</h2>

      {events.length === 0 ? (
        <p>No events registered yet.</p>
      ) : (
        <div className="dashboard-grid">
          {events.map((event) => (
            <div key={event._id} className="dashboard-card">
              {event.image && (
  <img
    src={`http://localhost:5000/uploads/${event.image}`}
    alt={event.title}
    className="event-image"
  />
)}
              <div className="card-content">
                <h3>{event.title}</h3>
                <p>📅 {event.startDate} • ⏰ {event.startTime}</p>
                <p>📍 {event.location}</p>
                <p>👤 Organizer: {event.organizer}</p>
                <p>
  Status:{" "}
  {new Date(event.startDate) > new Date()
    ? "Upcoming"
    : "Completed"}
</p>
<p>{event.eventType}</p>

                <button
                  className="view-btn"
                  onClick={() => navigate(`/event/${event._id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;