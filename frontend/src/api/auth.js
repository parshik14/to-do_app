import api from "./base";

// endpoints in one place
export const AUTH_ENDPOINTS = {
  LOGIN: "/login",
  REGISTER: "/register",
};

// wrappers (optional)
export const loginUser = (data) => api.post(AUTH_ENDPOINTS.LOGIN, data);
export const registerUser = (data) => api.post(AUTH_ENDPOINTS.REGISTER, data);
