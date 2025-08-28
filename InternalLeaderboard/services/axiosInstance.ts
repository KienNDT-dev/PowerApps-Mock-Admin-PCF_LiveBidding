import axios, { AxiosInstance, AxiosResponse } from "axios";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => {
    if (
      typeof error === "object" &&
      error !== null &&
      "isAxiosError" in error &&
      (error as any).isAxiosError
    ) {
      const err = error as any;
      if (err.response) {
        console.error("API Error:", err.response.status, err.response.data);
      } else if (err.request) {
        console.error("No response received:", err.request);
      } else {
        console.error("Axios setup error:", err.message);
      }
    } else {
      console.error("Unknown error:", error);
    }
    // Ensure the rejection reason is always an Error object
    return Promise.reject(
      error instanceof Error
        ? error
        : new Error(typeof error === "string" ? error : "Unknown error")
    );
  }
);

export default axiosInstance;
