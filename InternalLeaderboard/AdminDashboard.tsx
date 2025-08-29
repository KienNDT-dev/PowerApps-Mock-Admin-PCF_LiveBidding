import * as React from "react";
import { Card } from "@fluentui/react-components";
import { Users, TrendingUp, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Countdown from "react-countdown";
import { adminLogin, fetchBidsByPackage } from "./services/api";
import "./css/tailwind.css";
import { GetBidsResponse } from "./types/getBidsResponse";

interface AdminDashboardProps {
  totalViewers?: number;
  isExpired?: boolean;
}

const ADMIN_SECRET =
  "90b7de3185c579742225549e351cf99c3ee51e961af5562d37ab0f5fd1d64b63";
const BID_PACKAGE_ID = "5632618a-d571-f011-b4cd-6045bd5aafbe";

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  totalViewers = 12,
  isExpired = false,
}) => {
  const [bids, setBids] = React.useState<any[]>([]);
  const [bidPackage, setBidPackage] = React.useState<
    GetBidsResponse["bidPackage"] | null
  >(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string>("");

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = await adminLogin(ADMIN_SECRET);
        console.log("Admin login success:", token);

        const data = await fetchBidsByPackage(BID_PACKAGE_ID);
        setBids(
          data.bids.map((b: any) => ({
            bidId: b.cr97b_commoditybidid,
            contractorAlias: b.cr97b_name,
            amount: b.cr97b_unitprice,
          }))
        );
        setBidPackage(data.bidPackage);
      } catch (err: any) {
        setError(err.message ?? "Failed to fetch API");
        console.error("API error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const rankedBids = [...bids].sort((a, b) => a.amount - b.amount);

  const deadline = bidPackage?.cr97b_submissiondeadline
    ? new Date(bidPackage.cr97b_submissiondeadline)
    : new Date(Date.now() + 5 * 60 * 1000);

  return (
    <div
      id="pcf-root"
      className="w-full h-full flex items-center justify-center bg-neutral-50"
    >
      {/* Container */}
      <div className="w-full h-full max-w-6xl max-h-[92vh] p-6 bg-white rounded-2xl shadow-md flex flex-col border border-neutral-200">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 shrink-0 border-b border-neutral-200 pb-3">
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <TrendingUp size={22} className="text-accent" />
            Admin Live Dashboard
          </h1>
          <div className="flex items-center gap-1.5 text-sm">
            <Clock size={16} className="text-primary" />
            {isExpired ? (
              <span className="text-error font-medium">Ended</span>
            ) : (
              <span className="text-success font-medium">Ongoing</span>
            )}
          </div>
        </div>

        {/* Row 1: Info + Deadline + Countdown */}
        <div className="grid grid-cols-3 gap-6 mb-6 shrink-0">
          {/* Package Info */}
          <Card className="p-5 shadow-sm rounded-lg bg-white border border-neutral-200 flex flex-col justify-center">
            <h2 className="text-lg font-semibold text-primary mb-3">
              Package Info
            </h2>
            {bidPackage ? (
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium text-primary">Name:</span>{" "}
                  {bidPackage.cr97b_name}
                </p>
                <p>
                  <span className="font-medium text-primary">Code:</span>{" "}
                  {bidPackage.cr97b_bidpackagecode}
                </p>
                <p>
                  <span className="font-medium text-primary">Estimate:</span>{" "}
                  {bidPackage.cr97b_priceestimate?.toLocaleString("vi-VN")} VND
                </p>
                <p>
                  <span className="font-medium text-primary">Description:</span>{" "}
                  {bidPackage.cr97b_description}
                </p>
              </div>
            ) : (
              <span className="text-neutral-400 text-sm">Loading...</span>
            )}
          </Card>

          {/* Deadline */}
          <Card className="p-5 shadow-sm rounded-lg bg-white border border-neutral-200 flex flex-col justify-center text-center">
            <h2 className="text-lg font-semibold text-primary flex items-center gap-2 mb-2 justify-center">
              <Clock size={18} className="text-primary" />
              Submission Deadline
            </h2>
            <p className="text-lg font-bold text-primary">
              {deadline.toLocaleString("vi-VN", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </Card>

          {/* Countdown */}
          <Card className="p-5 shadow-sm rounded-lg bg-white border border-neutral-200 flex flex-col justify-center items-center">
            <Countdown
              date={deadline}
              renderer={({ days, hours, minutes, seconds, completed }) => {
                if (completed) {
                  return (
                    <span className="text-error font-semibold text-lg">
                      Bidding Ended
                    </span>
                  );
                }
                return (
                  <div className="flex gap-2">
                    {[
                      { label: "Days", value: days },
                      { label: "Hrs", value: hours },
                      { label: "Min", value: minutes },
                      { label: "Sec", value: seconds },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="flex flex-col items-center px-3 py-2 rounded-md bg-neutral-100 min-w-[55px]"
                      >
                        <span className="text-lg font-bold text-primary">
                          {unit.value}
                        </span>
                        <span className="text-[11px] uppercase tracking-wide text-neutral-500">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }}
            />
          </Card>
        </div>

        {/* Row 2: Leaderboard */}
        <Card className="p-6 shadow-sm rounded-lg bg-white border border-neutral-200 flex flex-col flex-1 overflow-hidden">
          <div className="flex items-center justify-between mb-4 shrink-0">
            <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
              <TrendingUp size={18} className="text-accent" />
              Live Leaderboard
            </h2>
            <div className="flex flex-col items-center">
              <Users size={26} className="text-primary mb-1" />
              <p className="text-xs text-neutral-500">Participants Online</p>
              <p className="text-lg font-bold text-primary">{totalViewers}</p>
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="flex-1 overflow-y-auto pr-2 space-y-2">
            {loading && (
              <div className="text-center text-sm text-neutral-500 py-4">
                Loading bids...
              </div>
            )}
            {error && (
              <div className="text-center text-sm text-error py-4">{error}</div>
            )}
            {!loading && !error && (
              <AnimatePresence>
                {rankedBids.map((bid, index) => (
                  <motion.div
                    key={bid.bidId}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center justify-between p-3 rounded-lg border bg-neutral-100 hover:bg-neutral-200 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-primary">
                        #{index + 1}
                      </span>
                      <span className="text-neutral-700">
                        {bid.contractorAlias}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-neutral-700">
                      {bid.amount.toLocaleString("vi-VN")} VND
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
