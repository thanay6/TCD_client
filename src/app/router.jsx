
import {
  createBrowserRouter,
  Navigate,
} from "react-router-dom";

import Login from "../features/auth/pages/Login";

import AdminDashboard from "../features/admin/pages/AdminDashboard";
import ClientDashboard from "../features/client/pages/ClientDashboard";
import ConsultantDashboard from "../features/consultant/pages/ConsultantDashboard";
import AdminList from "../features/admin/pages/AdminList";
import AdminForm from "../features/admin/pages/AdminForm";
import AdminDetails from "../features/admin/pages/AdminDetails";
import SkillsPage from "../features/skills/pages/SkillsPage";
import ProtectedRoute from "../routes/ProtectedRoute";
import MainLayout from "../layouts/MainLayout";
import PlansPage from "../features/admin/plans/pages/PlansPage";
import CreatePlanPage from "../features/admin/plans/pages/CreatePlanPage";
import PlanDetailsPage from "../features/admin/plans/pages/PlanDetailsPage";
import EditPlanPage from "../features/admin/plans/pages/EditPlanPage";
import useAuthStore from "../features/auth/store/authStore";
import SubscriptionsPage from "../features/admin/subscriptions/pages/SubscriptionsPage";
import SubscriptionDetailsPage from "../features/admin/subscriptions/pages/SubscriptionDetailsPage";

const RoleRedirect = () => {
  const role = useAuthStore((state) => state.role);

  const routes = {
    ADMIN: "/admin/dashboard",
    CLIENT: "/client/dashboard",
    CONSULTANT: "/consultant/dashboard",
  };

  return (
    <Navigate
      to={routes[role] || "/login"}
      replace
    />
  );
};

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },


  {
    element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
    children: [
      {
        path: "/admin",
        element: <MainLayout />,
        children: [
          {
            path: "dashboard",
            element: <AdminDashboard />,
          },
          {
            path: "admin",
            element: <AdminList />,
          },
          {
            path: "admin/create",
            element: <AdminForm />,
          },
          {
            path: "admin/:id",
            element: <AdminDetails />,
          },
          {
            path: "admin/:id/edit",
            element: <AdminForm />,
          },
          {
            path: "skills",
            element: <SkillsPage />,
          },
          {
            path: "plans",
            element: <PlansPage />,
          },
          {
            path: "plans/create",
            element: <CreatePlanPage />,
          },
          {
            path: "plans/:id",
            element: <PlanDetailsPage />,
          },
          {
            path: "plans/:id/edit",
            element: <EditPlanPage />,
          },
          {
            path: "subscriptions",
            element: <SubscriptionsPage />,
          },
          {
            path: "subscriptions/:subscriptionId",
            element: <SubscriptionDetailsPage />,
          },
        ],
      },
    ],
  },

  {
    path: "/client",
    element: (
      <ProtectedRoute allowedRoles={["CLIENT"]} />
    ),
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "dashboard",
            element: <ClientDashboard />,
          },
          // {
          //   path: "plans",
          //   element: <PlansPage />,
          // },
          // {
          //   path: "plans/:id",
          //   element: <PlanDetailsPage />,
          // },
          // {
          //   path: "subscriptions/:subscriptionId",
          //   element: <SubscriptionDetailsPage />,
          // },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["CONSULTANT"]} />,
    children: [
      {
        path: "/consultant/dashboard",
        element: <ConsultantDashboard />,
      },
    ],
  },

  {
    path: "/",
    element: <RoleRedirect />,
  },

  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default router;
