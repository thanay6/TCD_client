
import api from "../../../services/api/axiosInstance";
import API_ENDPOINTS from "../../../services/api/apiEndpoints";

const authService = {
  login: async (credentials) => {
    const response = await api.post(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );

    const authorization = response.headers.authorization;

    const token = authorization?.startsWith("Bearer ")
      ? authorization.substring(7)
      : null;

    if (!token) {
      throw new Error(
        "Authentication token was not returned by the server"
      );
    }

    return {
      token,
      data: response.data.data,
    };
  },

  getProfile: async () => {
    const response = await api.get(
      API_ENDPOINTS.AUTH.PROFILE
    );

    const body = response.data;

    return body?.data?.profile ??
      body?.data?.user ??
      body?.data ??
      body?.profile ??
      body?.user ??
      body;
  },

  logout: () => {
    localStorage.removeItem("accessToken");
  },
};

export default authService;
