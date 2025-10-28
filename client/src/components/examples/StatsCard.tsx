import { StatsCard } from "../StatsCard";
import { TrendingUp } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="p-6 max-w-xs">
      <StatsCard
        title="Total Bets"
        value="127"
        icon={TrendingUp}
        trend={{ value: "12%", isPositive: true }}
      />
    </div>
  );
}
