
import api from "../../../services/api/axiosInstance";
import API_ENDPOINTS from "../../../services/api/apiEndpoints";

const skillsService = {
  getAll: async () => {
    const response = await api.get(API_ENDPOINTS.SKILLS.LIST);
    return response.data;
  },

  create: async (payload) => {
    const response = await api.post(
      API_ENDPOINTS.SKILLS.CREATE,
      payload
    );

    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(
      API_ENDPOINTS.SKILLS.DELETE(id)
    );

    return response.data;
  },
};

export default skillsService;
