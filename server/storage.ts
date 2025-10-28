import { 
  type User, 
  type InsertUser,
  type Market,
  type InsertMarket,
  type Bet,
  type InsertBet
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByWallet(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Market operations
  getMarket(id: string): Promise<Market | undefined>;
  getAllMarkets(status?: string): Promise<Market[]>;
  createMarket(market: InsertMarket): Promise<Market>;
  updateMarket(id: string, updates: Partial<Market>): Promise<Market | undefined>;
  
  // Bet operations
  getBet(id: string): Promise<Bet | undefined>;
  getBetsByMarket(marketId: string): Promise<Bet[]>;
  getBetsByUser(userId: string): Promise<Bet[]>;
  createBet(bet: InsertBet): Promise<Bet>;
  updateBet(id: string, updates: Partial<Bet>): Promise<Bet | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private markets: Map<string, Market>;
  private bets: Map<string, Bet>;

  constructor() {
    this.users = new Map();
    this.markets = new Map();
    this.bets = new Map();
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByWallet(walletAddress: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.walletAddress.toLowerCase() === walletAddress.toLowerCase()
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Market operations
  async getMarket(id: string): Promise<Market | undefined> {
    return this.markets.get(id);
  }

  async getAllMarkets(status?: string): Promise<Market[]> {
    const allMarkets = Array.from(this.markets.values());
    if (status) {
      return allMarkets.filter(m => m.status === status);
    }
    return allMarkets;
  }

  async createMarket(insertMarket: InsertMarket): Promise<Market> {
    const id = randomUUID();
    const market: Market = {
      ...insertMarket,
      id,
      startTime: new Date(),
      status: 'active',
      outcome: null,
      finalValue: null,
      totalYesAmount: '0',
      totalNoAmount: '0',
    };
    this.markets.set(id, market);
    return market;
  }

  async updateMarket(id: string, updates: Partial<Market>): Promise<Market | undefined> {
    const market = this.markets.get(id);
    if (!market) return undefined;
    
    const updated = { ...market, ...updates };
    this.markets.set(id, updated);
    return updated;
  }

  // Bet operations
  async getBet(id: string): Promise<Bet | undefined> {
    return this.bets.get(id);
  }

  async getBetsByMarket(marketId: string): Promise<Bet[]> {
    return Array.from(this.bets.values()).filter(
      (bet) => bet.marketId === marketId
    );
  }

  async getBetsByUser(userId: string): Promise<Bet[]> {
    return Array.from(this.bets.values()).filter(
      (bet) => bet.userId === userId
    );
  }

  async createBet(insertBet: InsertBet): Promise<Bet> {
    const id = randomUUID();
    const bet: Bet = {
      ...insertBet,
      transactionHash: insertBet.transactionHash || null,
      id,
      baseFee: '0.20',
      placedAt: new Date(),
      settled: false,
      payout: null,
      withdrawalFee: null,
    };
    this.bets.set(id, bet);

    // Update market totals - ONLY the bet amount goes into the pool, not the base fee
    // The $0.20 base fee is sent separately to the platform wallet
    const market = await this.getMarket(insertBet.marketId);
    if (market) {
      const amount = parseFloat(insertBet.amount);
      if (insertBet.position === 'yes') {
        const newTotal = parseFloat(market.totalYesAmount) + amount;
        await this.updateMarket(market.id, {
          totalYesAmount: newTotal.toFixed(2),
        });
      } else {
        const newTotal = parseFloat(market.totalNoAmount) + amount;
        await this.updateMarket(market.id, {
          totalNoAmount: newTotal.toFixed(2),
        });
      }
    }

    return bet;
  }

  async updateBet(id: string, updates: Partial<Bet>): Promise<Bet | undefined> {
    const bet = this.bets.get(id);
    if (!bet) return undefined;
    
    const updated = { ...bet, ...updates };
    this.bets.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
