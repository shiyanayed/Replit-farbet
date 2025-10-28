import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MarketCard } from "@/components/MarketCard";
import { BetModal } from "@/components/BetModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2 } from "lucide-react";
import { fetchMarkets, type MarketWithOdds } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export default function Markets() {
  const { toast } = useToast();
  const [selectedMarket, setSelectedMarket] = useState<{
    id: string;
    question: string;
    username: string;
    odds: number;
    position: "yes" | "no";
  } | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "ending-soon">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: markets, isLoading, error } = useQuery({
    queryKey: ['/api/markets'],
    queryFn: () => fetchMarkets(),
  });

  const getFilteredMarkets = () => {
    if (!markets) return [];
    
    let filtered = markets;

    // Apply status filter
    if (filter === "ending-soon") {
      const twoHoursFromNow = new Date(Date.now() + 2 * 60 * 60 * 1000);
      filtered = markets.filter(m => 
        m.status === 'active' && new Date(m.endTime) <= twoHoursFromNow
      );
    } else if (filter !== "all") {
      filtered = markets.filter(m => m.status === filter);
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(m =>
        m.targetUsername.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredMarkets = getFilteredMarkets();

  const formatTimeRemaining = (endTime: Date) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end.getTime() - now.getTime();

    if (diff <= 0) return "Ended";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m`;
  };

  const getMarketStatus = (market: MarketWithOdds): "active" | "ending-soon" | "resolved" => {
    if (market.status === 'resolved') return 'resolved';
    
    const now = new Date();
    const end = new Date(market.endTime);
    const twoHoursFromNow = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    
    if (end <= twoHoursFromNow) return 'ending-soon';
    return 'active';
  };

  const getParticipantCount = (market: MarketWithOdds): number => {
    // This would ideally come from the backend
    const totalPool = parseFloat(market.totalPool);
    // Estimate based on average bet size of ~25
    return Math.max(1, Math.floor(totalPool / 25));
  };

  const handleBet = (marketId: string, position: "yes" | "no") => {
    const market = markets?.find((m) => m.id === marketId);
    if (!market) return;

    setSelectedMarket({
      id: marketId,
      question: market.question,
      username: market.targetUsername,
      odds: position === "yes" ? market.yesOdds : market.noOdds,
      position,
    });
  };

  if (error) {
    toast({
      title: "Error",
      description: "Failed to load markets. Please try again.",
      variant: "destructive",
    });
  }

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

          {isLoading && (
            <div className="flex justify-center items-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {!isLoading && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMarkets.map((market) => (
                  <MarketCard
                    key={market.id}
                    id={market.id}
                    username={market.targetUsername}
                    question={market.question}
                    metric={market.metricType === 'cast_count' ? 'Daily Cast Count' : '24hr Like Count'}
                    threshold={market.threshold}
                    currentValue={market.currentValue || 0}
                    yesOdds={market.yesOdds}
                    noOdds={market.noOdds}
                    totalPool={parseFloat(market.totalPool)}
                    participants={getParticipantCount(market)}
                    timeRemaining={formatTimeRemaining(market.endTime)}
                    status={getMarketStatus(market)}
                    onBet={handleBet}
                  />
                ))}
              </div>

              {filteredMarkets.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg">No markets found</p>
                </div>
              )}
            </>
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
            toast({
              title: "Bet placed!",
              description: `You bet $${amount} on ${selectedMarket.position.toUpperCase()}`,
            });
            setSelectedMarket(null);
          }}
        />
      )}
    </div>
  );
}
