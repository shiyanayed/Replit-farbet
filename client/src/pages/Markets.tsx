import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MarketCard } from "@/components/MarketCard";
import { BetModal } from "@/components/BetModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function Markets() {
  const [selectedMarket, setSelectedMarket] = useState<{
    id: string;
    question: string;
    username: string;
    odds: number;
    position: "yes" | "no";
  } | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "ending-soon">("all");
  const [searchQuery, setSearchQuery] = useState("");

  //todo: remove mock functionality
  const mockMarkets = [
    {
      id: "1",
      username: "dwr",
      question: "Will @dwr make more than 50 casts today?",
      metric: "Daily Cast Count",
      threshold: 50,
      currentValue: 32,
      yesOdds: 1.85,
      noOdds: 2.10,
      totalPool: 1250.50,
      participants: 47,
      timeRemaining: "8h 23m",
      status: "active" as const,
    },
    {
      id: "2",
      username: "v",
      question: "Will @v get more than 1000 likes in 24hrs?",
      metric: "24hr Like Count",
      threshold: 1000,
      currentValue: 756,
      yesOdds: 2.20,
      noOdds: 1.75,
      totalPool: 2890.75,
      participants: 93,
      timeRemaining: "14h 12m",
      status: "active" as const,
    },
    {
      id: "3",
      username: "jessepollak",
      question: "Will @jessepollak make fewer than 30 casts today?",
      metric: "Daily Cast Count",
      threshold: 30,
      currentValue: 28,
      yesOdds: 1.55,
      noOdds: 2.65,
      totalPool: 945.20,
      participants: 31,
      timeRemaining: "2h 45m",
      status: "ending-soon" as const,
    },
    {
      id: "4",
      username: "ted",
      question: "Will @ted get more than 500 likes in 24hrs?",
      metric: "24hr Like Count",
      threshold: 500,
      currentValue: 312,
      yesOdds: 1.90,
      noOdds: 2.00,
      totalPool: 1567.30,
      participants: 52,
      timeRemaining: "11h 08m",
      status: "active" as const,
    },
    {
      id: "5",
      username: "horsefacts",
      question: "Will @horsefacts make more than 100 casts today?",
      metric: "Daily Cast Count",
      threshold: 100,
      currentValue: 87,
      yesOdds: 1.65,
      noOdds: 2.35,
      totalPool: 3421.80,
      participants: 128,
      timeRemaining: "5h 52m",
      status: "active" as const,
    },
    {
      id: "6",
      username: "pfp",
      question: "Will @pfp get fewer than 200 likes in 24hrs?",
      metric: "24hr Like Count",
      threshold: 200,
      currentValue: 178,
      yesOdds: 2.10,
      noOdds: 1.80,
      totalPool: 876.45,
      participants: 29,
      timeRemaining: "18h 33m",
      status: "active" as const,
    },
  ];

  const filteredMarkets = mockMarkets.filter((market) => {
    if (filter !== "all" && market.status !== filter) return false;
    if (searchQuery && !market.username.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const handleBet = (marketId: string, position: "yes" | "no") => {
    const market = mockMarkets.find((m) => m.id === marketId);
    if (!market) return;

    setSelectedMarket({
      id: marketId,
      question: market.question,
      username: market.username,
      odds: position === "yes" ? market.yesOdds : market.noOdds,
      position,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Active Markets</h1>
            <p className="text-muted-foreground text-lg">
              Browse and bet on Farcaster prediction markets
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by username..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-markets"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                onClick={() => setFilter("all")}
                data-testid="button-filter-all"
              >
                All
              </Button>
              <Button
                variant={filter === "active" ? "default" : "outline"}
                onClick={() => setFilter("active")}
                data-testid="button-filter-active"
              >
                Active
              </Button>
              <Button
                variant={filter === "ending-soon" ? "default" : "outline"}
                onClick={() => setFilter("ending-soon")}
                data-testid="button-filter-ending-soon"
              >
                Ending Soon
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMarkets.map((market) => (
              <MarketCard key={market.id} {...market} onBet={handleBet} />
            ))}
          </div>

          {filteredMarkets.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No markets found</p>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {selectedMarket && (
        <BetModal
          isOpen={!!selectedMarket}
          onClose={() => setSelectedMarket(null)}
          market={selectedMarket}
          onConfirm={(amount) => {
            console.log(`Bet confirmed: ${selectedMarket.position} $${amount}`);
            setSelectedMarket(null);
          }}
        />
      )}
    </div>
  );
}
