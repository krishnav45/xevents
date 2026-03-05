import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Profile.css";

const Profile = () => {
  const [user, setUser] = useState({});
  const [name, setName] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/users/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data);
        setName(res.data.name);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:5000/api/users/profile",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser({ ...user, name: res.data.name });
      alert("Profile updated successfully!");
    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  // ✅ NEW FUNCTION
  const handleRequestOrganizer = async () => {
    try {
      const token = localStorage.getItem("token");

await axios.put(
  "http://localhost:5000/api/users/request-organizer",
  {},
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      alert("Organizer request sent successfully!");
    } catch (error) {
      console.log(error);
      alert("Request failed");
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2 className="profile-title">Your Profile</h2>

        <div className="avatar">
          {name ? name.charAt(0).toUpperCase() : ""}
        </div>

        <h3 className="profile-name">{name}</h3>
        <p className="profile-email">{user.email}</p>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="text" value={user.email || ""} disabled />
        </div>

        <button className="avatar-btn">Change Avatar</button>

        <button className="save-btn" onClick={handleSave}>
          Save Changes
        </button>

        {/* ✅ Role Display */}
        <p className="role-text">
          Role: {user.role}
        </p>

        {/* ✅ Request Organizer Button (Only for Participant) */}
        {user.role?.toLowerCase() === "participant" && (
          <button
            className="request-btn"
            onClick={handleRequestOrganizer}
          >
            Request Organizer Role
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;