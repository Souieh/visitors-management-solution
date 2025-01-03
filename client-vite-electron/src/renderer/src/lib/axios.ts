import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { VITE_API_URL } from "./env";

const axiosInstance = axios.create({
  baseURL: VITE_API_URL,
  withCredentials: true,
});

// Function to attach token dynamically
export const useAxiosWithAuth = () => {
  const { user } = useAuth();

  const { token } = user ?? {};
  // Attach a request interceptor
  axiosInstance.interceptors.request.use(
    (config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        config.headers.Authorization = "";
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  return axiosInstance;
};

export default axiosInstance;
