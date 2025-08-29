import { AdminLoginResponse } from "../types/adminLoginResponse";
import { GetBidsResponse } from "../types/getBidsResponse";
import http from "./axiosInstance";

// Store token in memory (not persisted)
let adminToken: string | null = null;

export const adminLogin = async (adminSecret: string): Promise<string> => {
  const { data } = await http.post<AdminLoginResponse>("/admin/login", {
    adminSecret,
  });
  if (data.success && data.accessToken) {
    adminToken = data.accessToken;
    return adminToken;
  }
  throw new Error("Admin login failed");
};

export const fetchBidsByPackage = async (
  bidPackageId: string
): Promise<GetBidsResponse> => {
  if (!adminToken) {
    throw new Error("Not authenticated. Please login as admin first.");
  }
  const { data } = await http.get<GetBidsResponse>(
    `/bid/package/${bidPackageId}`,
    {
      headers: {
        Authorization: `Bearer ${adminToken}`,
      },
    }
  );
  return data;
};

export const clearAdminToken = () => {
  adminToken = null;
};
