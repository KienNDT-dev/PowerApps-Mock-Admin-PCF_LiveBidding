import { BidPackage } from "./bidPackageResponse";
import { BidResponse } from "./bidResponse";

export interface GetBidsResponse {
  success: boolean;
  bidPackage: BidPackage;
  bids: BidResponse[];
  statistics: {
    totalBids: number;
    averagePrice: number;
    lowestPrice: number;
    highestPrice: number;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
  activeViewers: number;
}
