import { useEffect, useState } from "react";
import "../styles/AdminPage.css";

const AdminPage = () => {
  const [registrations, setRegistrations] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/admin/organizer-requests",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (res.ok) {
          setRegistrations(data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchRegistrations();
  }, [token]);

  return (
    <div className="admin-page">
      <h1 className="page-title">Event Registrations</h1>

      <div className="registration-list">
        {registrations.map((user) => (
          <div key={user._id} className="registration-card">
            <div className="user-left">
              <div className="avatar-circle">
                {user.name.charAt(0)}
              </div>

              <div>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <small>
                  Registered at:{" "}
                  {new Date(user.createdAt).toLocaleString()}
                </small>
              </div>
            </div>

            <span className="status-badge">Active</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPage;