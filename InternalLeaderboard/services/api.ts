import http from "./axiosInstance";

export interface Bid {
  bidId: string;
  contractorAlias: string;
  amount: number;
}

export const fetchBids = (): Promise<Bid[]> => {
  return http.get<Bid[]>("/bids").then((res) => res.data);
};
