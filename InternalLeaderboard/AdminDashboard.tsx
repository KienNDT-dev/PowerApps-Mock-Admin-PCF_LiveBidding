import * as React from "react";
import { Card } from "@fluentui/react-components";
import { Users, TrendingUp, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Countdown from "react-countdown";
import "./css/tailwind.css";

// Initial mock bid data
const initialBids = [
  { bidId: "1", contractorAlias: "Alpha Co.", amount: 34000000 },
  { bidId: "2", contractorAlias: "Beta Group", amount: 35500000 },
  { bidId: "3", contractorAlias: "Gamma Ltd", amount: 37000000 },
];

interface AdminDashboardProps {
  totalViewers?: number;
  isExpired?: boolean;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  totalViewers = 12,
  isExpired = false,
}) => {
  const [bids, setBids] = React.useState(initialBids);

  // 🔥 Simulate bid updates
  React.useEffect(() => {
    const addTimer = setTimeout(() => {
      setBids((prev) => [
        ...prev,
        { bidId: "4", contractorAlias: "Delta Inc.", amount: 36000000 },
      ]);
    }, 2000);

    const updateTimer = setTimeout(() => {
      setBids((prev) =>
        prev.map((b) => (b.bidId === "2" ? { ...b, amount: 34500000 } : b))
      );
    }, 4000);

    const removeTimer = setTimeout(() => {
      setBids((prev) => prev.filter((b) => b.bidId !== "3"));
    }, 6000);

    return () => {
      clearTimeout(addTimer);
      clearTimeout(updateTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Rank: lower amount = higher rank
  const rankedBids = [...bids].sort((a, b) => a.amount - b.amount);

  // Mock deadline (5 min from now)
  const deadline = new Date(Date.now() + 5 * 60 * 1000);

  return (
    <div
      id="pcf-root"
      className="p-6 bg-white min-h-[400px] rounded-xl shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <TrendingUp size={22} className="text-accent" />
          Admin Live Dashboard
        </h1>
        <div className="flex items-center gap-1.5 text-sm text-text-primary/70">
          <Clock size={16} />
          {isExpired ? (
            <span className="text-error font-medium">Ended</span>
          ) : (
            <span className="text-success font-medium">Ongoing</span>
          )}
        </div>
      </div>

      {/* Row 1: Deadline + Countdown */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Deadline */}
        <Card className="p-6 shadow-md rounded-lg bg-white border border-neutral-200 flex flex-col justify-center">
          <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2 mb-2">
            <Clock size={18} className="text-primary" />
            Submission Deadline
          </h2>
          <p className="text-xl font-bold text-primary">
            {deadline.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </Card>

        {/* Countdown */}
        <Card className="p-6 shadow-md rounded-lg bg-white border border-neutral-200 flex flex-col justify-center items-center">
          <Countdown
            date={deadline}
            renderer={({ days, hours, minutes, seconds, completed }) => {
              if (completed) {
                return (
                  <span className="text-error font-semibold">
                    Bidding Ended
                  </span>
                );
              }
              return (
                <div className="flex gap-3">
                  {[
                    { label: "Days", value: days },
                    { label: "Hrs", value: hours },
                    { label: "Min", value: minutes },
                    { label: "Sec", value: seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center px-3 py-2 rounded-md bg-neutral-200 min-w-[60px]"
                    >
                      <span className="text-lg font-extrabold text-primary">
                        {unit.value}
                      </span>
                      <span className="text-[11px] uppercase tracking-wide text-text-primary/70">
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

      {/* Row 2: Leaderboard + Online participants inline */}
      <Card className="p-6 shadow-md rounded-lg bg-white border border-neutral-200">
        <div className="flex items-center justify-between mb-6">
          {/* Left: Leaderboard title */}
          <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
            <TrendingUp size={18} className="text-accent" />
            Live Leaderboard (Read-only)
          </h2>
          {/* Right: Participants summary */}
          <div className="flex flex-col items-center">
            <Users size={28} className="text-primary mb-1" />
            <p className="text-xs text-text-primary/70">Participants Online</p>
            <p className="text-xl font-extrabold text-primary">
              {totalViewers}
            </p>
          </div>
        </div>

        {/* Leaderboard list */}
        <div className="max-h-[250px] overflow-y-auto pr-2 space-y-2">
          <AnimatePresence>
            {rankedBids.map((bid, index) => (
              <motion.div
                key={bid.bidId}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-between p-3 rounded-lg border bg-neutral-100 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-primary">
                    #{index + 1}
                  </span>
                  <span className="text-text-primary">
                    {bid.contractorAlias}
                  </span>
                </div>
                <div className="text-sm font-semibold text-text-primary">
                  {bid.amount.toLocaleString("vi-VN")} VND
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Card>
    </div>
  );
};
