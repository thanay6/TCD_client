
const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    PROFILE: "/auth/profile",
  },

  ADMIN: {
    BASE: "/admin",
    BY_ID: (id) => `/admin/${id}`,
  },

  USERS: {
    BASE: "/users",
    CREATE: "/users/create",
    BY_ID: (id) => `/users/${id}`,
    STATUS: (id) => `/users/${id}/status`,
  },
  SKILLS: {
    BASE: "/skill",
    LIST: "/skill",
    CREATE: "/skill",
    DELETE: (id) => `/skill/${id}`,
  },

  PLANS: {
    CREATE: "/plans/create",
    LIST: "/plans/get",
    DETAILS: (id) => `/plans/by/${id}`,
    UPDATE: (id) => `/plans/${id}`,
    DELETE: (id) => `/plans/${id}`,

    RAZORPAY_DETAILS: (razorpayPlanId) =>
      `/plans/razorpay/${razorpayPlanId}`,

    RAZORPAY_LIST: "/plans/get-razorpay-plans",
  },

  SUBSCRIPTIONS: {
    LIST: "/subscriptions",
    DETAILS: (subscriptionId) =>
      `/subscriptions/details/${subscriptionId}`,
  },

  TRANSACTIONS: {
    VERIFY: "/transactions/verify-payment",
    FAILURE: "/transactions/payment-failure",
  },

};

export default API_ENDPOINTS;
