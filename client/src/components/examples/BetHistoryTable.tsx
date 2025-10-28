import { BetHistoryTable } from "../BetHistoryTable";

export default function BetHistoryTableExample() {
  const mockBets = [
    {
      id: "1",
      market: "Will @dwr make more than 50 casts today?",
      position: "yes" as const,
      amount: 25.0,
      odds: 1.85,
      result: "won" as const,
      profitLoss: 21.25,
      timestamp: "2025-01-15",
    },
    {
      id: "2",
      market: "Will @v get more than 1000 likes in 24hrs?",
      position: "no" as const,
      amount: 50.0,
      odds: 2.1,
      result: "lost" as const,
      profitLoss: -50.0,
      timestamp: "2025-01-14",
    },
  ];

  return (
    <div className="p-6">
      <BetHistoryTable bets={mockBets} />
    </div>
  );
}
