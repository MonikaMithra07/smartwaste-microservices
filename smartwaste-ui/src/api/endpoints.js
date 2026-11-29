export const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || 'https://smartwaste-auth-api.onrender.com';

export const ENDPOINTS = {
  // 1. Auth Service
  AUTH: {
    LOGIN: '/api/auth/login',
    SIGNUP: '/api/auth/signup',
  },

  // 2. User Service
  USERS: {
    BASE: '/api/users',
  },

  // 3. Bin Service
  BINS: {
    BASE: '/api/bins',
    CRITICAL: '/api/bins/critical',
    UPDATE_FILL: (id) => `/api/bins/${id}/fill`,
  },

  // 4. Telemetry Service
  TELEMETRY: {
    BASE: '/api/telemetry',
    LATEST: '/api/telemetry/latest',
  },

  // 5. Collection / Dispatch Service
  COLLECTIONS: {
    BASE: '/api/dispatch',
    ASSIGN: '/api/dispatch/assign',
  },

  // 6. Citizen Service
  CITIZEN: {
    COMPLAINTS: '/api/citizens/complaints',
  },

  // 7. Vehicle Service
  VEHICLES: {
    BASE: '/api/vehicles',
  },

  // 8. Route Service
  ROUTES: {
    BASE: '/api/routes',
    OPTIMIZE: '/api/routes/optimize',
  }
};