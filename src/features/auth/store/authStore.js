
import { create } from "zustand";
import authService from "../services/authService";

const normalizeRole = (role) =>
  String(role || "").trim().toUpperCase();

const extractUser = (response) => {
  return (
    response?.user ??
    response?.profile ??
    response?.data?.user ??
    response?.data?.profile ??
    response?.data ??
    response
  );
};

const useAuthStore = create((set) => ({
  user: null,
  role: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (credentials) => {
    try {
      const result = await authService.login(credentials);

      localStorage.setItem("accessToken", result.token);

      const user = extractUser(result.data);

      console.log(user)

      const role = normalizeRole(
        user?.role || user?.loginAs
      );

      const expectedRole = normalizeRole(
        credentials.loginAs
      );

      if (
        !user ||
        !["ADMIN", "CLIENT", "CONSULTANT"].includes(role) ||
        role !== expectedRole
      ) {
        authService.logout();
        throw new Error(
          "Account role does not match selected login type"
        );
      }

      set({
        user,
        role,
        isAuthenticated: true,
        isLoading: false,
      });

      return user;
    } catch (error) {
      set({
        user: null,
        role: null,
        isAuthenticated: false,
        isLoading: false,
      });

      throw error;
    }
  },

  checkAuth: async () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      set({
        user: null,
        role: null,
        isAuthenticated: false,
        isLoading: false,
      });

      return false;
    }

    try {
      const response = await authService.getProfile();

      console.log("Profile API response:", response);

      const user = extractUser(response);

      const role = normalizeRole(
        user?.role || user?.loginAs
      );

      console.log("Extracted user:", user);
      console.log("Authenticated role:", role);

      if (
        !user ||
        !["ADMIN", "CLIENT", "CONSULTANT"].includes(role)
      ) {
        throw new Error("Invalid user profile or role");
      }

      set({
        user,
        role,
        isAuthenticated: true,
        isLoading: false,
      });

      return true;
    } catch (error) {
      console.error("Authentication check failed:", error);

      authService.logout();

      set({
        user: null,
        role: null,
        isAuthenticated: false,
        isLoading: false,
      });

      return false;
    }
  },

  logout: () => {
    authService.logout();

    set({
      user: null,
      role: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },
}));

export default useAuthStore;
