import * as React from "react";
import { Card } from "@fluentui/react-components";
import { Users, TrendingUp, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Countdown from "react-countdown";
import axios from "axios";
import "./css/tailwind.css";

interface ApiPost {
  id: number;
  title: string;
}

interface AdminDashboardProps {
  totalViewers?: number;
  isExpired?: boolean;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  totalViewers = 12,
  isExpired = false,
}) => {
  const [bids, setBids] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string>("");

  // Fetch mock API data
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get<ApiPost[]>(
          "https://jsonplaceholder.typicode.com/posts?_limit=3"
        );
        const mapped = res.data.map((p, idx) => ({
          bidId: String(p.id),
          contractorAlias: p.title.slice(0, 15),
          amount: 30000000 + idx * 1000000,
        }));
        setBids(mapped);
      } catch (err: any) {
        setError(err.message ?? "Failed to fetch API");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const rankedBids = [...bids].sort((a, b) => a.amount - b.amount);
  const deadline = new Date(Date.now() + 5 * 60 * 1000);

  return (
    <div
      id="pcf-root"
      className="w-full h-full flex items-center justify-center bg-neutral-50"
    >
      {/* Inner container */}
      <div className="w-full h-full max-w-5xl max-h-[90vh] p-6 bg-white rounded-xl shadow-sm flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 shrink-0">
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <TrendingUp size={22} className="text-accent" />
            Admin Live Dashboard 2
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
        <div className="grid grid-cols-2 gap-6 mb-6 shrink-0">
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

        {/* Row 2: Leaderboard */}
        <Card className="p-6 shadow-md rounded-lg bg-white border border-neutral-200 flex flex-col flex-1 overflow-hidden">
          <div className="flex items-center justify-between mb-4 shrink-0">
            <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
              <TrendingUp size={18} className="text-accent" />
              Live Leaderboard (from API)
            </h2>
            <div className="flex flex-col items-center">
              <Users size={28} className="text-primary mb-1" />
              <p className="text-xs text-text-primary/70">
                Participants Online
              </p>
              <p className="text-xl font-extrabold text-primary">
                {totalViewers}
              </p>
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="flex-1 overflow-y-auto pr-2 space-y-2">
            {loading && (
              <div className="text-center text-sm text-text-primary/70 py-4">
                Loading bids...
              </div>
            )}
            {error && (
              <div className="text-center text-sm text-error py-4">
                Error: {error}
              </div>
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
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
