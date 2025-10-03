import { StatsCard } from "../stats-card";
import { Bookmark, Clock, Coins } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-8 bg-background grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatsCard
        title="Total Saved Tweets"
        value="156"
        description="Last 30 days"
        icon={Bookmark}
        trend={{ value: "12", isPositive: true }}
      />
      <StatsCard
        title="Active Reminders"
        value="8"
        description="Scheduled"
        icon={Clock}
      />
      <StatsCard
        title="SOL Spent"
        value="0.039"
        description="All time"
        icon={Coins}
      />
    </div>
  );
}
