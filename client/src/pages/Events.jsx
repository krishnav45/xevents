// import { useNavigate } from "react-router-dom";
// import "../styles/Events.css";

// const Events = () => {
//   const navigate = useNavigate();

//   const events = [
//     {
//       _id: "1",
//       title: "The Wall: Final Climb",
//       date: "6/10/2025 | 08:00",
//       description:
//         "A once-in-a-lifetime adventure to scale the Wall before it melts. Gear provided by the Night's Watch. Raven certificate on completion.",
//       location: "Castle Black",
//       image:
//         "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
//     },
//     {
//       _id: "2",
//       title: "Westeros Fashion Gala",
//       date: "6/9/2025 | 19:00",
//       description:
//         "From Stark furs to Lannister gold. Watch the top designers from Oldtown to Dorne showcase royal looks.",
//       location: "Citadel Courtyard, Oldtown",
//       image:
//         "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
//     },
//     {
//       _id: "3",
//       title: "Iron Bank Investment Pitch",
//       date: "6/8/2025 | 13:00",
//       description:
//         "Join the Iron Bank's secret investors meeting. Learn how to fund kingdoms and stay rich.",
//       location: "Bank Vaults, Braavos",
//       image:
//         "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
//     },
//   ];

//   return (
//     <div className="events-container">
//       <h1>Explore Events</h1>

//       <div className="events-grid">
//         {events.map((event) => (
//           <div
//             key={event._id}
//             className="event-card"
//             onClick={() => navigate(`/event/${event._id}`)}
//             style={{ cursor: "pointer" }}
//           >
//             <img src={event.image} alt={event.title} />
//             <h2>{event.title}</h2>
//             <p>{event.date}</p>
//             <p>{event.description}</p>
//             <p>{event.location}</p>
//             <span className="upcoming">Upcoming</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Events;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Events.css";

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/events");
        const data = await res.json();

        if (res.ok) {
          setEvents(data);
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="events-container">
      <h1>Explore Events</h1>

             {/* Search Section */} 
       <div className="search-section"> 
         <input placeholder="Search events..." /> 
         <input placeholder="Event type (e.g. Music)" /> 
         <input placeholder="Location" /> 
         <select> <option>Sort by Newest</option> 
         <option>Oldest</option> </select> 
         <button className="search-btn">Search</button> 
         </div>

      <div className="events-grid">
        {events.map((event) => (
          <div
            key={event._id}
            className="event-card"
            onClick={() => navigate(`/event/${event._id}`)}
            style={{ cursor: "pointer" }}
          >
            {event.image && (
  <img
    src={`http://localhost:5000/uploads/${event.image}`}
    alt={event.title}
    className="event-image"
  />
)}
            <h2>{event.title}</h2>

            <p>
              {event.startDate} | {event.startTime}
            </p>

            <p>{event.description}</p>
            <p>{event.location}</p>
            <p>{event.eventType}</p>

            <span className="upcoming">Upcoming</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;