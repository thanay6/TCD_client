
import api from "../../../services/api/axiosInstance";

const ADMIN_ENDPOINT = "/admin";

const adminService = {
  getAll: async (params = {}) => {
    const response = await api.get(ADMIN_ENDPOINT, { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`${ADMIN_ENDPOINT}/${id}`);
    return response.data;
  },

  create: async (payload) => {
    const response = await api.post(ADMIN_ENDPOINT, payload);
    return response.data;
  },

  update: async (id, payload) => {
    const response = await api.put(`${ADMIN_ENDPOINT}/${id}`, payload);
    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.patch(
      `${ADMIN_ENDPOINT}/${id}/status`,
      { status }
    );

    return response.data;
  },
};

export default adminService;
