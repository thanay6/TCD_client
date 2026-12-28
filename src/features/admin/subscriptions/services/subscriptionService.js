import api from "../../../../services/api/axiosInstance";
import API_ENDPOINTS from "../../../../services/api/apiEndpoints";

const subscriptionService = {
  getAllSubscriptions: async (params = {}) => {
    const response = await api.get(
      API_ENDPOINTS.SUBSCRIPTIONS.LIST,
      { params }
    );

    return response.data;
  },

  getSubscriptionDetails: async (subscriptionId) => {
    const response = await api.get(
      API_ENDPOINTS.SUBSCRIPTIONS.DETAILS(subscriptionId)
    );

    return response.data;
  },
};

export default subscriptionService;