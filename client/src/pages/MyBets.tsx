import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StatsCard } from "@/components/StatsCard";
import { BetHistoryTable } from "@/components/BetHistoryTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Target, DollarSign, Award } from "lucide-react";

export default function MyBets() {
  //todo: remove mock functionality
  const activeBets = [
    {
      id: "1",
      market: "Will @dwr make more than 50 casts today?",
      position: "yes" as const,
      amount: 25.0,
      odds: 1.85,
      result: "active" as const,
      profitLoss: 0,
      timestamp: "2025-01-15",
    },
    {
      id: "2",
      market: "Will @v get more than 1000 likes in 24hrs?",
      position: "no" as const,
      amount: 50.0,
      odds: 1.75,
      result: "active" as const,
      profitLoss: 0,
      timestamp: "2025-01-15",
    },
  ];

  const historyBets = [
    {
      id: "3",
      market: "Will @jessepollak make more than 40 casts today?",
      position: "yes" as const,
      amount: 30.0,
      odds: 2.1,
      result: "won" as const,
      profitLoss: 33.0,
      timestamp: "2025-01-14",
    },
    {
      id: "4",
      market: "Will @ted get fewer than 300 likes in 24hrs?",
      position: "no" as const,
      amount: 40.0,
      odds: 1.65,
      result: "lost" as const,
      profitLoss: -40.0,
      timestamp: "2025-01-13",
    },
    {
      id: "5",
      market: "Will @horsefacts make more than 80 casts today?",
      position: "yes" as const,
      amount: 20.0,
      odds: 1.95,
      result: "won" as const,
      profitLoss: 19.0,
      timestamp: "2025-01-12",
    },
  ];

  const stats = [
    {
      title: "Total Bets",
      value: activeBets.length + historyBets.length,
      icon: Target,
      trend: { value: "12%", isPositive: true },
    },
    {
      title: "Win Rate",
      value: "66.7%",
      icon: Award,
      trend: { value: "5%", isPositive: true },
    },
    {
      title: "Active Positions",
      value: activeBets.length,
      icon: TrendingUp,
    },
    {
      title: "Total P/L",
      value: "$12.00",
      icon: DollarSign,
      trend: { value: "8%", isPositive: true },
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">My Bets</h1>
            <p className="text-muted-foreground text-lg">
              Track your predictions and performance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          <Tabs defaultValue="active" className="space-y-6">
            <TabsList>
              <TabsTrigger value="active" data-testid="tab-active-bets">
                Active Bets
              </TabsTrigger>
              <TabsTrigger value="history" data-testid="tab-bet-history">
                Bet History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              <BetHistoryTable bets={activeBets} />
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <BetHistoryTable bets={historyBets} />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
