import { type Market, type Bet } from "@shared/schema";

export interface MarketWithOdds extends Market {
  yesOdds: number;
  noOdds: number;
  totalPool: string;
  currentValue?: number;
}

export interface BetWithMarket extends Bet {
  market?: Market;
}

export async function fetchMarkets(status?: string): Promise<MarketWithOdds[]> {
  const url = status ? `/api/markets?status=${status}` : '/api/markets';
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch markets');
  return response.json();
}

export async function fetchMarket(id: string): Promise<MarketWithOdds> {
  const response = await fetch(`/api/markets/${id}`);
  if (!response.ok) throw new Error('Failed to fetch market');
  return response.json();
}

export async function fetchMarketCurrentValue(id: string): Promise<number> {
  const response = await fetch(`/api/markets/${id}/current`);
  if (!response.ok) throw new Error('Failed to fetch current value');
  const data = await response.json();
  return data.currentValue;
}

export async function fetchUserBets(userId: string): Promise<BetWithMarket[]> {
  const response = await fetch(`/api/bets/user/${userId}`);
  if (!response.ok) throw new Error('Failed to fetch user bets');
  return response.json();
}

export async function createUser(farcasterUsername: string, walletAddress: string) {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ farcasterUsername, walletAddress }),
  });
  if (!response.ok) throw new Error('Failed to create user');
  return response.json();
}

export async function getUserByWallet(walletAddress: string) {
  const response = await fetch(`/api/users/wallet/${walletAddress}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error('Failed to fetch user');
  }
  return response.json();
}

export async function placeBet(data: {
  marketId: string;
  userId: string;
  position: 'yes' | 'no';
  amount: string;
  transactionHash?: string;
}) {
  const response = await fetch('/api/bets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to place bet');
  }
  return response.json();
}

export async function createMarket(data: {
  targetUsername: string;
  question: string;
  metricType: string;
  threshold: number;
  comparisonType: string;
  endTime: Date;
}) {
  const response = await fetch('/api/markets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to create market');
  return response.json();
}
