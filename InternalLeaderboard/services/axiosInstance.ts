import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(
      error instanceof Error
        ? error
        : new Error(typeof error === "string" ? error : "Unknown error")
    );
  }
);

export default axiosInstance;
