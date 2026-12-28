
import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../features/auth/store/authStore";

const homeRoutes = {
  ADMIN: "/admin/dashboard",
  CLIENT: "/client/dashboard",
  CONSULTANT: "/consultant/dashboard",
};

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const role = useAuthStore(
    (state) => state.role
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  // Wait until authentication verification finishes
  if (isLoading) {
    return (
      <div className="auth-loading">
        Checking authentication...
      </div>
    );
  }

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Prevent users from accessing unauthorized routes
  if (!allowedRoles.includes(role)) {
    return (
      <Navigate
        to={homeRoutes[role] || "/login"}
        replace
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
