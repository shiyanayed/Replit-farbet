import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

export interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatsCard({ title, value, icon: Icon, trend }: StatsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-2 mb-2">
        <p className="text-sm text-muted-foreground">{title}</p>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-bold font-mono">{value}</p>
        {trend && (
          <p
            className={`text-xs ${
              trend.isPositive ? "text-chart-2" : "text-destructive"
            }`}
          >
            {trend.isPositive ? "+" : ""}{trend.value}
          </p>
        )}
      </div>
    </Card>
  );
}
