import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminRequests.css";

const AdminOrganizerRequests = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/admin/organizer-requests",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setRequests(res.data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleApprove = async (id) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/admin/approve/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchRequests();
  };

  const handleReject = async (id) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/admin/reject/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchRequests();
  };

  return (
    <div className="admin-container">
      <h2>Organizer Requests</h2>

      {requests.map((user) => (
        <div key={user._id} className="request-card">
          <div className="user-info">
            <div className="avatar"></div>
            <div>
              <h4>{user.name}</h4>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="actions">
            <button
              className="approve-btn"
              onClick={() => handleApprove(user._id)}
            >
              Approve
            </button>

            <button
              className="reject-btn"
              onClick={() => handleReject(user._id)}
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminOrganizerRequests;