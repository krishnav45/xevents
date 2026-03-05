import Dashboard from "./Dashboard";
import AdminOrganizerRequests from "./AdminOrganizerRequests";

const RoleBasedDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <Dashboard />;

  return user.role === "Admin" 
    ? <AdminOrganizerRequests /> 
    : <Dashboard />;
};

export default RoleBasedDashboard;