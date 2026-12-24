
import { create } from "zustand";
import authService from "../services/authService";

const normalizeRole = (role) =>
  String(role || "").toUpperCase();

const useAuthStore = create((set) => ({
  user: null,
  role: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (credentials) => {
    const result = await authService.login(credentials);

    localStorage.setItem("accessToken", result.token);

    const user = result.data?.user ||
      result.data?.profile ||
      result.data;

    const role = normalizeRole(
      user?.role || user?.loginAs || credentials.loginAs
    );

    const expectedRole = normalizeRole(credentials.loginAs);

    if (role !== expectedRole) {
      authService.logout();
      throw new Error("Account role does not match selected login type");
    }

    set({
      user,
      role,
      isAuthenticated: true,
      isLoading: false,
    });

    return user;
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
      const user = await authService.getProfile();

      const role = normalizeRole(
        user?.role || user?.loginAs
      );

      if (!["ADMIN", "CLIENT", "CONSULTANT"].includes(role)) {
        throw new Error("Invalid user role");
      }

      set({
        user,
        role,
        isAuthenticated: true,
        isLoading: false,
      });

      return true;
    } catch (error) {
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
