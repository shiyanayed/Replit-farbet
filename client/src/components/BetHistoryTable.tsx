import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export interface BetHistoryItem {
  id: string;
  market: string;
  position: "yes" | "no";
  amount: number;
  odds: number;
  result: "won" | "lost" | "active";
  profitLoss: number;
  timestamp: string;
}

export interface BetHistoryTableProps {
  bets: BetHistoryItem[];
}

export function BetHistoryTable({ bets }: BetHistoryTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Market</TableHead>
            <TableHead>Position</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">Odds</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">P/L</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bets.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                No bets yet
              </TableCell>
            </TableRow>
          ) : (
            bets.map((bet) => (
              <TableRow key={bet.id} data-testid={`row-bet-${bet.id}`}>
                <TableCell className="font-medium max-w-xs truncate">
                  {bet.market}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={bet.position === "yes" ? "default" : "secondary"}
                    className="uppercase"
                  >
                    {bet.position}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-mono">
                  ${bet.amount.toFixed(2)}
                </TableCell>
                <TableCell className="text-right font-mono font-semibold">
                  {bet.odds.toFixed(2)}x
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      bet.result === "won"
                        ? "default"
                        : bet.result === "lost"
                        ? "destructive"
                        : "outline"
                    }
                    data-testid={`status-${bet.result}`}
                  >
                    {bet.result === "active" ? "Active" : bet.result === "won" ? "Won" : "Lost"}
                  </Badge>
                </TableCell>
                <TableCell
                  className={`text-right font-mono font-semibold ${
                    bet.profitLoss > 0
                      ? "text-chart-2"
                      : bet.profitLoss < 0
                      ? "text-destructive"
                      : ""
                  }`}
                  data-testid={`text-profit-loss-${bet.id}`}
                >
                  {bet.profitLoss > 0 ? "+" : ""}${bet.profitLoss.toFixed(2)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
