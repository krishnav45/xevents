import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import EventDetails from "./pages/EventDetails";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminOrganizerRequests from "./pages/AdminOrganizerRequests";
import AdminPage from "./pages/AdminPage";
import OrganizerDashboard from "./pages/OrganizerDashboard";

function App() {
  const location = useLocation();

  return (
    <>
      {/* Show Navbar only if NOT home page */}
      {location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/dashboard" element={
    JSON.parse(localStorage.getItem("user"))?.role === "Admin"
      ? <AdminOrganizerRequests />
      : <Dashboard />
  } />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/organizer" element={<OrganizerDashboard />} />
      </Routes>
    </>
  );
}

export default App;