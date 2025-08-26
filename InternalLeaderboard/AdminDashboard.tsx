import * as React from "react";
import { Card } from "@fluentui/react-components";
import { Users, TrendingUp, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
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

  // 🔥 Simulate live bidding updates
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

  // Sort by amount ascending to determine ranking
  const rankedBids = [...bids].sort((a, b) => a.amount - b.amount);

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

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-sm text-text-primary/70">
            <Clock size={16} />
            {isExpired ? (
              <span className="text-error font-medium">Ended</span>
            ) : (
              <span className="text-success font-medium">Ongoing</span>
            )}
          </div>
        </div>
      </div>

      {/* Participants Card */}
      <Card className="p-6 shadow-md rounded-lg bg-white border border-neutral-200 text-center mb-8">
        <div className="flex flex-col items-center">
          <Users size={28} className="text-primary mb-2" />
          <p className="text-sm text-text-primary/70">Online Participants</p>
          <p className="text-4xl font-extrabold text-primary mt-1">
            {totalViewers}
          </p>
        </div>
      </Card>

      {/* Leaderboard Section */}
      <Card className="p-6 shadow-md rounded-lg bg-white border border-neutral-200">
        <h2 className="text-lg font-semibold mb-3 text-text-primary flex items-center gap-2">
          <TrendingUp size={18} className="text-accent" />
          Live Leaderboard (Read-only)
        </h2>

        <div className="max-h-[250px] overflow-y-auto pr-2 space-y-2">
          <AnimatePresence>
            {rankedBids.map((bid, index) => (
              <motion.div
                key={bid.bidId}
                layout // 👈 enables smooth reordering in v4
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
