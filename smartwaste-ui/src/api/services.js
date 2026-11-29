import axiosInstance from './axiosInstance';
import { ENDPOINTS } from './endpoints';

// 1. Auth Service
export const authApi = {
  login: (credentials) => axiosInstance.post(ENDPOINTS.AUTH.LOGIN, credentials),
  signup: (userData) => axiosInstance.post(ENDPOINTS.AUTH.SIGNUP, userData),
};

// 2. Bin Service
export const binApi = {
  getAllBins: () => axiosInstance.get(ENDPOINTS.BINS.BASE),
  getCriticalBins: () => axiosInstance.get(ENDPOINTS.BINS.CRITICAL),
  createBin: (binData) => axiosInstance.post(ENDPOINTS.BINS.BASE, binData),
  updateFill: (id, fill) => axiosInstance.put(`${ENDPOINTS.BINS.UPDATE_FILL(id)}?fill=${fill}`),
};

// 3. Route Optimization Service
export const routeApi = {
  getOptimizedRoute: (depotLat = 16.4400, depotLng = 80.6200) =>
    axiosInstance.get(`${ENDPOINTS.ROUTES.OPTIMIZE}?depotLat=${depotLat}&depotLng=${depotLng}`),
};

// 4. Collection / Dispatch Service
export const collectionApi = {
  getAllDispatches: () => axiosInstance.get(ENDPOINTS.COLLECTIONS.BASE),
  assignDispatch: (truckPlate, driverName) =>
    axiosInstance.post(`${ENDPOINTS.COLLECTIONS.ASSIGN}?truckPlate=${encodeURIComponent(truckPlate)}&driverName=${encodeURIComponent(driverName)}`),
};

// 5. Citizen Service (Ready for backend)
export const citizenApi = {
  getComplaints: () => axiosInstance.get(ENDPOINTS.CITIZEN.COMPLAINTS),
  createComplaint: (complaintData) => axiosInstance.post(ENDPOINTS.CITIZEN.COMPLAINTS, complaintData),
};

// 6. User Service (Ready for backend)
export const userApi = {
  getAllUsers: () => axiosInstance.get(ENDPOINTS.USERS.BASE),
};

// 7. Vehicle Service (Ready for backend)
export const vehicleApi = {
  getAllVehicles: () => axiosInstance.get(ENDPOINTS.VEHICLES.BASE),
};