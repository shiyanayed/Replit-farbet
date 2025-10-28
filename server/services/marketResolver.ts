import { storage } from "../storage";
import { farcasterService } from "./farcaster";

/**
 * Market Resolution Service
 * 
 * Automatically resolves markets when their end time is reached by:
 * 1. Fetching final metrics from Farcaster API
 * 2. Determining the outcome (YES/NO)
 * 3. Distributing winnings with 1.5% fee
 */

export class MarketResolver {
  private checkInterval: NodeJS.Timeout | null = null;

  /**
   * Start the market resolver service
   * Checks for markets to resolve every minute
   */
  start() {
    if (this.checkInterval) {
      return; // Already running
    }

    console.log('Market resolver service started');
    
    // Check immediately on start
    this.checkAndResolveMarkets();
    
    // Then check every minute
    this.checkInterval = setInterval(() => {
      this.checkAndResolveMarkets();
    }, 60 * 1000); // Check every minute
  }

  /**
   * Stop the market resolver service
   */
  stop() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
      console.log('Market resolver service stopped');
    }
  }

  /**
   * Check for markets that need resolution and resolve them
   */
  private async checkAndResolveMarkets() {
    try {
      const markets = await storage.getAllMarkets('active');
      const now = new Date();

      for (const market of markets) {
        if (now >= market.endTime) {
          console.log(`Resolving market: ${market.id} - ${market.question}`);
          await this.resolveMarket(market.id);
        }
      }
    } catch (error) {
      console.error('Error checking markets for resolution:', error);
    }
  }

  /**
   * Resolve a specific market
   */
  async resolveMarket(marketId: string) {
    try {
      const market = await storage.getMarket(marketId);
      if (!market) {
        throw new Error('Market not found');
      }

      if (market.status !== 'active') {
        console.log(`Market ${marketId} is already ${market.status}`);
        return;
      }

      // Fetch final metrics from Farcaster
      let finalValue: number;
      
      if (market.metricType === 'cast_count') {
        finalValue = await farcasterService.getDailyCastCount(
          market.targetUsername,
          market.endTime
        );
      } else if (market.metricType === 'like_count') {
        finalValue = await farcasterService.get24HourLikeCount(
          market.targetUsername,
          market.startTime
        );
      } else {
        throw new Error(`Unknown metric type: ${market.metricType}`);
      }

      console.log(`Final value for market ${marketId}: ${finalValue}`);

      // Determine outcome
      let outcome: boolean;
      if (market.comparisonType === 'greater_than') {
        outcome = finalValue > market.threshold;
      } else {
        outcome = finalValue < market.threshold;
      }

      console.log(`Market ${marketId} outcome: ${outcome ? 'YES' : 'NO'}`);

      // Update market status
      await storage.updateMarket(marketId, {
        status: 'resolved',
        outcome,
        finalValue,
      });

      // Settle all bets
      await this.settleBets(marketId, outcome);

      console.log(`Market ${marketId} resolved successfully`);
    } catch (error) {
      console.error(`Error resolving market ${marketId}:`, error);
    }
  }

  /**
   * Settle all bets for a resolved market
   */
  private async settleBets(marketId: string, outcome: boolean) {
    const market = await storage.getMarket(marketId);
    if (!market) return;

    const bets = await storage.getBetsByMarket(marketId);
    const yesAmount = parseFloat(market.totalYesAmount);
    const noAmount = parseFloat(market.totalNoAmount);
    const totalPool = yesAmount + noAmount;

    console.log(`Settling ${bets.length} bets for market ${marketId}`);
    console.log(`Total pool: $${totalPool} (YES: $${yesAmount}, NO: $${noAmount})`);

    for (const bet of bets) {
      const betAmount = parseFloat(bet.amount);
      const won = (bet.position === 'yes' && outcome) || (bet.position === 'no' && !outcome);

      if (won) {
        // Calculate payout
        const winningPool = outcome ? yesAmount : noAmount;
        const share = betAmount / winningPool;
        const grossPayout = totalPool * share;
        const withdrawalFee = grossPayout * 0.015; // 1.5% fee
        const netPayout = grossPayout - withdrawalFee;

        await storage.updateBet(bet.id, {
          settled: true,
          payout: netPayout.toFixed(2),
          withdrawalFee: withdrawalFee.toFixed(2),
        });

        console.log(`Bet ${bet.id} won: $${betAmount} → $${netPayout.toFixed(2)} (fee: $${withdrawalFee.toFixed(2)})`);
      } else {
        await storage.updateBet(bet.id, {
          settled: true,
          payout: '0',
          withdrawalFee: '0',
        });

        console.log(`Bet ${bet.id} lost: $${betAmount}`);
      }
    }
  }

  /**
   * Get current metrics for a market (for real-time display)
   */
  async getCurrentMetrics(marketId: string): Promise<number> {
    const market = await storage.getMarket(marketId);
    if (!market) {
      throw new Error('Market not found');
    }

    if (market.metricType === 'cast_count') {
      return await farcasterService.getDailyCastCount(
        market.targetUsername,
        new Date()
      );
    } else if (market.metricType === 'like_count') {
      return await farcasterService.get24HourLikeCount(
        market.targetUsername,
        market.startTime
      );
    }

    return 0;
  }
}

export const marketResolver = new MarketResolver();
