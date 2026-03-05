// import { useParams } from "react-router-dom";
// import "../styles/EventDetails.css";

// const EventDetails = () => {
//   const { id } = useParams();

//   // Later you can fetch from backend using id
//   const event = {
//     id: 1,
//     title: "The Wall: Final Climb",
//     status: "Upcoming",
//     date: "6/10/2025",
//     time: "08:00",
//     location: "Castle Black",
//     description:
//       "A once-in-a-lifetime adventure to scale the Wall before it melts. Gear provided by the Night's Watch. Raven certificate on completion.",
//     image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
//   };

//   return (
//     <div className="event-details">
//       <div className="event-image">
//         <img src={event.image} alt={event.title} />
//       </div>

//       <div className="event-content">
//         <h1>{event.title}</h1>
//         <p><strong>Status:</strong> {event.status}</p>
//         <p><strong>Date:</strong> {event.date}</p>
//         <p><strong>Time:</strong> {event.time}</p>
//         <p><strong>Location:</strong> {event.location}</p>

//         <p className="description">{event.description}</p>

//         <button className="register-btn">Register</button>
//       </div>
//     </div>
//   );
// };

// export default EventDetails;

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/EventDetails.css";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // Fetch Event Details
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/events/${id}`
        );
        setEvent(data);
      } catch (error) {
        console.error("Error fetching event:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  // Handle Registration
  const handleRegister = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        `http://localhost:5000/api/registration/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Registered Successfully ✅");
      setRegistered(true);
    } catch (error) {
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Registration failed");
      }
    }
  };

  if (loading) return <h2>Loading event...</h2>;
  if (!event) return <h2>Event not found</h2>;

  return (
    <div className="event-details">
      <div className="event-image">
        {event.image && (
  <img
    src={`http://localhost:5000/uploads/${event.image}`}
    alt={event.title}
    className="event-image"
  />
)}
      </div>

      <div className="event-content">
        <h1>{event.title}</h1>
        <p><strong>Status:</strong> {event.status || "Upcoming"}</p>
        <p><strong>Date:</strong> {event.startDate}</p>
        <p><strong>Time:</strong> {event.startTime}</p>
        <p><strong>Location:</strong> {event.location}</p>

        <p className="description">{event.description}</p>

        {!token ? (
          <button
            className="register-btn"
            onClick={() => navigate("/login")}
          >
            Login to Register
          </button>
        ) : registered ? (
          <button className="register-btn" disabled>
            Registered ✅
          </button>
        ) : (
          <button className="register-btn" onClick={handleRegister}>
            Register
          </button>
        )}
      </div>
    </div>
  );
};

export default EventDetails;