import { MarketCard } from "../MarketCard";

export default function MarketCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <MarketCard
        id="1"
        username="dwr"
        question="Will @dwr make more than 50 casts today?"
        metric="Daily Cast Count"
        threshold={50}
        currentValue={32}
        yesOdds={1.85}
        noOdds={2.10}
        totalPool={1250.50}
        participants={47}
        timeRemaining="8h 23m"
        status="active"
        onBet={(id, position) => console.log(`Bet ${position} on ${id}`)}
      />
    </div>
  );
}
