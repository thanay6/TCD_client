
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
    CREATE: "/plan/create",
    LIST: "/plan/get",
    BY_ID: (id) => `/plan/by/${id}`,
    RAZORPAY: "/plan/get-razorpay-plans",
  },

  SUBSCRIPTIONS: {
    CREATE: "/subscription/subscribe",
  },

  TRANSACTIONS: {
    VERIFY: "/transactions/verify-payment",
    FAILURE: "/transactions/payment-failure",
  },
};

export default API_ENDPOINTS;
