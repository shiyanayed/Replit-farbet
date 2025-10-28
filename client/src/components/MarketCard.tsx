import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp, Users } from "lucide-react";
import { useState } from "react";

export interface MarketCardProps {
  id: string;
  username: string;
  avatarUrl?: string;
  question: string;
  metric: string;
  threshold: number;
  currentValue: number;
  yesOdds: number;
  noOdds: number;
  totalPool: number;
  participants: number;
  timeRemaining: string;
  status: "active" | "ending-soon" | "resolved";
  onBet?: (marketId: string, position: "yes" | "no") => void;
}

export function MarketCard({
  id,
  username,
  avatarUrl,
  question,
  metric,
  threshold,
  currentValue,
  yesOdds,
  noOdds,
  totalPool,
  participants,
  timeRemaining,
  status,
  onBet,
}: MarketCardProps) {
  const [hoveredPosition, setHoveredPosition] = useState<"yes" | "no" | null>(null);

  const handleBet = (position: "yes" | "no") => {
    console.log(`Betting ${position.toUpperCase()} on market ${id}`);
    onBet?.(id, position);
  };

  return (
    <Card className="p-6 hover-elevate">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar className="h-10 w-10">
              <AvatarImage src={avatarUrl} alt={username} />
              <AvatarFallback>{username.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="font-semibold text-sm">@{username}</p>
              <p className="text-xs text-muted-foreground">{metric}</p>
            </div>
          </div>
          {status === "ending-soon" && (
            <Badge variant="destructive" className="shrink-0">
              Ending Soon
            </Badge>
          )}
          {status === "resolved" && (
            <Badge variant="secondary" className="shrink-0">
              Resolved
            </Badge>
          )}
        </div>

        <div>
          <h3 className="font-semibold text-base leading-tight mb-2">{question}</h3>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Current:</span>
            <span className="font-mono font-semibold">{currentValue}</span>
            <span className="text-muted-foreground">/ {threshold}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant={hoveredPosition === "yes" ? "default" : "outline"}
            className="flex flex-col h-auto py-3 gap-1"
            onMouseEnter={() => setHoveredPosition("yes")}
            onMouseLeave={() => setHoveredPosition(null)}
            onClick={() => handleBet("yes")}
            disabled={status === "resolved"}
            data-testid={`button-bet-yes-${id}`}
          >
            <span className="text-xs font-medium">YES</span>
            <span className="font-mono text-lg font-bold">{yesOdds.toFixed(2)}x</span>
          </Button>
          <Button
            variant={hoveredPosition === "no" ? "default" : "outline"}
            className="flex flex-col h-auto py-3 gap-1"
            onMouseEnter={() => setHoveredPosition("no")}
            onMouseLeave={() => setHoveredPosition(null)}
            onClick={() => handleBet("no")}
            disabled={status === "resolved"}
            data-testid={`button-bet-no-${id}`}
          >
            <span className="text-xs font-medium">NO</span>
            <span className="font-mono text-lg font-bold">{noOdds.toFixed(2)}x</span>
          </Button>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2 border-t text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{timeRemaining}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>{participants}</span>
            </div>
            <span className="font-mono">${totalPool.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
