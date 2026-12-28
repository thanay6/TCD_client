import api from "../../../../services/api/axiosInstance";
import API_ENDPOINTS from "../../../../services/api/apiEndpoints";

const plansService = {
  getAllPlans: async (params = {}) => {
    const response = await api.get(API_ENDPOINTS.PLANS.LIST, {
      params,
    });

    return response.data;
  },

  getPlanById: async (id) => {
    const response = await api.get(
      API_ENDPOINTS.PLANS.DETAILS(id)
    );

    return response.data;
  },

  createPlan: async (payload) => {
    const response = await api.post(
      API_ENDPOINTS.PLANS.CREATE,
      payload
    );

    return response.data;
  },

  updatePlan: async ({ id, payload }) => {
    const response = await api.patch(
      API_ENDPOINTS.PLANS.UPDATE(id),
      payload
    );

    return response.data;
  },

  deletePlan: async (id) => {
    const response = await api.delete(
      API_ENDPOINTS.PLANS.DELETE(id)
    );

    return response.data;
  },

  getRazorpayPlans: async () => {
    const response = await api.get(
      API_ENDPOINTS.PLANS.RAZORPAY_LIST
    );

    return response.data;
  },

  getPlanByRazorpayId: async (razorpayPlanId) => {
    const response = await api.get(
      API_ENDPOINTS.PLANS.RAZORPAY_DETAILS(razorpayPlanId)
    );

    return response.data;
  },
};

export default plansService;