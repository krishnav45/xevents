// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/OrganizerDashboard.css";

// const OrganizerDashboard = () => {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const [events, setEvents] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   const [newEvent, setNewEvent] = useState({
//     title: "",
//     description: "",
//     startDate: "",
//     startTime: "",
//     endDate: "",
//     endTime: "",
//     location: "",
//     image: null,
//   });

//   // ✅ Fetch Events
//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/events", {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         const data = await res.json();
//         if (res.ok) setEvents(data);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchEvents();
//   }, [token]);

//   // ✅ Status Logic
//   const getEventStatus = (
//     startDate,
//     startTime,
//     endDate,
//     endTime
//   ) => {
//     const now = new Date();
//     const start = new Date(`${startDate}T${startTime}`);
//     const end = new Date(`${endDate}T${endTime}`);

//     if (now < start) return "Upcoming";
//     if (now >= start && now <= end) return "Ongoing";
//     return "Completed";
//   };

//   // ✅ Create Event
//   const handleCreateEvent = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();
//     formData.append("title", newEvent.title);
//     formData.append("description", newEvent.description);
//     formData.append("startDate", newEvent.startDate);
//     formData.append("startTime", newEvent.startTime);
//     formData.append("endDate", newEvent.endDate);
//     formData.append("endTime", newEvent.endTime);
//     formData.append("location", newEvent.location);
//     formData.append("image", newEvent.image);

//     try {
//       const res = await fetch("http://localhost:5000/api/events", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setEvents([data, ...events]);
//         setShowModal(false);

//         setNewEvent({
//           title: "",
//           description: "",
//           startDate: "",
//           startTime: "",
//           endDate: "",
//           endTime: "",
//           location: "",
//           image: null,
//         });
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   // ✅ Delete Event
//   const handleDelete = async (id) => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/events/${id}`,
//         {
//           method: "DELETE",
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       if (res.ok) {
//         setEvents(events.filter((event) => event._id !== id));
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <div className="organizer-page">
//       <h1 className="organizer-title">Welcome Organizer!</h1>

//       <div className="create-btn-container">
//       <button
//         className="create-btn"
//         onClick={() => setShowModal(true)}
//       >
//         + Create Event
//       </button></div>
//       {/* Search Section */} 
//       <div className="search-section"> 
//         <input placeholder="Search events..." /> 
//         <input placeholder="Event type (e.g. Music)" /> 
//         <input placeholder="Location" /> 
//         <select> <option>Sort by Newest</option> 
//         <option>Oldest</option> </select> 
//         <button className="search-btn">Search</button> 
//         </div>

//       <div className="event-grid">
//         {events.length === 0 ? (
//           <p>No events found</p>
//         ) : (
//           events.map((event) => (
//             <div key={event._id} className="event-card">



//               <h2>{event.title}</h2>

//               <p>Date: &nbsp; 
//                 {new Date(
//                   `${event.startDate}T${event.startTime}`
//                 ).toLocaleString()}
//               </p>



//               <p
//                 className={`status ${getEventStatus(
//                   event.startDate,
//                   event.startTime,
//                   event.endDate,
//                   event.endTime
//                 ).toLowerCase()}`}
//               >
//                 Status:{" "}
//                 {getEventStatus(
//                   event.startDate,
//                   event.startTime,
//                   event.endDate,
//                   event.endTime
//                 )}
//               </p>

//               <div className="card-buttons">
//                 <button className="view-btn" onClick={() => navigate(`/event/${event._id}`)}>
//                   View
//                 </button>

//                 <button className="edit-btn" onClick={() => navigate(`/edit-event/${event._id}`)}>
//                   Edit
//                 </button>

//                 <button className="delete-btn" onClick={() => handleDelete(event._id)}>
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div className="modal-overlay">
//           <div className="modal">
//             <h2>Create Event</h2>

//             <form onSubmit={handleCreateEvent}>
//               <input
//                 placeholder="Event Title"
//                 value={newEvent.title}
//                 onChange={(e) =>
//                   setNewEvent({ ...newEvent, title: e.target.value })
//                 }
//                 required
//               />

//               <input
//                 type="date"
//                 value={newEvent.startDate}
//                 onChange={(e) =>
//                   setNewEvent({ ...newEvent, startDate: e.target.value })
//                 }
//                 required
//               />

//               <input
//                 type="time"
//                 value={newEvent.startTime}
//                 onChange={(e) =>
//                   setNewEvent({ ...newEvent, startTime: e.target.value })
//                 }
//                 required
//               />

//               <input
//                 type="date"
//                 value={newEvent.endDate}
//                 onChange={(e) =>
//                   setNewEvent({ ...newEvent, endDate: e.target.value })
//                 }
//                 required
//               />

//               <input
//                 type="time"
//                 value={newEvent.endTime}
//                 onChange={(e) =>
//                   setNewEvent({ ...newEvent, endTime: e.target.value })
//                 }
//                 required
//               />

//               <input
//                 placeholder="Location"
//                 value={newEvent.location}
//                 onChange={(e) =>
//                   setNewEvent({ ...newEvent, location: e.target.value })
//                 }
//                 required
//               />

//               <textarea
//                 placeholder="Description"
//                 value={newEvent.description}
//                 onChange={(e) =>
//                   setNewEvent({
//                     ...newEvent,
//                     description: e.target.value,
//                   })
//                 }
//               />

//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) =>
//                   setNewEvent({
//                     ...newEvent,
//                     image: e.target.files[0],
//                   })
//                 }
//                 required
//               />

//               <div className="modal-buttons">
//                 <button type="submit">Create</button>
//                 <button
//                   type="button"
//                   onClick={() => setShowModal(false)}
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default OrganizerDashboard;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/OrganizerDashboard.css";

const OrganizerDashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    location: "",
    image: null,
  });

  // ================= FETCH EVENTS =================
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/events", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        if (res.ok) setEvents(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchEvents();
  }, [token]);

  // ================= STATUS LOGIC =================
  const getEventStatus = (startDate, startTime, endDate, endTime) => {
    const now = new Date();
    const start = new Date(`${startDate}T${startTime}`);
    const end = new Date(`${endDate}T${endTime}`);

    if (now < start) return "Upcoming";
    if (now >= start && now <= end) return "Ongoing";
    return "Completed";
  };

  // ================= CREATE / UPDATE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", newEvent.title);
    formData.append("description", newEvent.description);
    formData.append("startDate", newEvent.startDate);
    formData.append("startTime", newEvent.startTime);
    formData.append("endDate", newEvent.endDate);
    formData.append("endTime", newEvent.endTime);
    formData.append("location", newEvent.location);

    if (newEvent.image) {
      formData.append("image", newEvent.image);
    }

    try {
      const url = isEditing
        ? `http://localhost:5000/api/events/${editingId}`
        : "http://localhost:5000/api/events";

      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        if (isEditing) {
          setEvents(
            events.map((event) =>
              event._id === editingId ? data : event
            )
          );
        } else {
          setEvents([data, ...events]);
        }

        closeModal();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/events/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.ok) {
        setEvents(events.filter((event) => event._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ================= EDIT =================
  const handleEdit = (event) => {
    setIsEditing(true);
    setEditingId(event._id);
    setShowModal(true);

    setNewEvent({
      title: event.title,
      description: event.description,
      startDate: event.startDate,
      startTime: event.startTime,
      endDate: event.endDate,
      endTime: event.endTime,
      location: event.location,
      image: null,
    });
  };

  // ================= CLOSE MODAL =================
  const closeModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setEditingId(null);

    setNewEvent({
      title: "",
      description: "",
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
      location: "",
      image: null,
    });
  };

  return (
    <div className="organizer-page">
      <h1 className="organizer-title">Welcome Organizer!</h1>
<div className="create-btn-container">
      <button className="create-btn" onClick={() => setShowModal(true)}>
        + Create New Event
      </button></div>
       {/* Search Section */} 
       <div className="search-section"> 
         <input placeholder="Search events..." /> 
         <input placeholder="Event type (e.g. Music)" /> 
         <input placeholder="Location" /> 
         <select> <option>Sort by Newest</option> 
         <option>Oldest</option> </select> 
         <button className="search-btn">Search</button> 
         </div>

      <div className="event-grid">
        {events.length === 0 ? (
          <p>No events found</p>
        ) : (
          events.map((event) => (
            <div key={event._id} className="event-card">


              <h2>{event.title}</h2>

              <p>
                {new Date(
                  `${event.startDate}T${event.startTime}`
                ).toLocaleString()}
              </p>


              

              <p
                className={`status ${getEventStatus(
                  event.startDate,
                  event.startTime,
                  event.endDate,
                  event.endTime
                ).toLowerCase()}`}
              >
                Status:{" "}
                {getEventStatus(
                  event.startDate,
                  event.startTime,
                  event.endDate,
                  event.endTime
                )}
              </p>

              <div className="card-buttons">
                <button className="view-btn" onClick={() => navigate(`/event/${event._id}`)}>
                  View
                </button>

                <button className="edit-btn" onClick={() => handleEdit(event)}>
                  Edit
                </button>

                <button className="delete-btn" onClick={() => handleDelete(event._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{isEditing ? "Edit Event" : "Create Event"}</h2>

            <form onSubmit={handleSubmit}>
              <input
                placeholder="Event Title"
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
                required
              />

              <input
                type="date"
                value={newEvent.startDate}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, startDate: e.target.value })
                }
                required
              />

              <input
                type="time"
                value={newEvent.startTime}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, startTime: e.target.value })
                }
                required
              />

              <input
                type="date"
                value={newEvent.endDate}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, endDate: e.target.value })
                }
                required
              />

              <input
                type="time"
                value={newEvent.endTime}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, endTime: e.target.value })
                }
                required
              />

              <input
                placeholder="Location"
                value={newEvent.location}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, location: e.target.value })
                }
                required
              />

              <textarea
                placeholder="Description"
                value={newEvent.description}
                onChange={(e) =>
                  setNewEvent({
                    ...newEvent,
                    description: e.target.value,
                  })
                }
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setNewEvent({
                    ...newEvent,
                    image: e.target.files[0],
                  })
                }
              />

              <div className="modal-buttons">
                <button type="submit">
                  {isEditing ? "Update Event" : "Create Event"}
                </button>

                <button type="button" onClick={closeModal}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrganizerDashboard;