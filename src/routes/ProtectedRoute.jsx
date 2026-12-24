
import { Navigate, Outlet } from "react-router-dom";
import useAuthStore from "../features/auth/store/authStore";

const homeRoutes = {
  ADMIN: "/admin/dashboard",
  CLIENT: "/client/dashboard",
  CONSULTANT: "/consultant/dashboard",
};

const ProtectedRoute = ({ allowedRoles }) => {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const role = useAuthStore(
    (state) => state.role
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  if (isLoading) {
    return <div>Checking authentication...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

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
