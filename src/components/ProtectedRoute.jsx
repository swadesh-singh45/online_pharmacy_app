import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isAdminLoggedIn = localStorage.getItem("adminToken");

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin" />;
  }

  return children;
}

export default ProtectedRoute;
