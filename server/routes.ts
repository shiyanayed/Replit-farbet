import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertMarketSchema, insertBetSchema } from "@shared/schema";
import { marketResolver } from "./services/marketResolver";
import { farcasterService } from "./services/farcaster";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByWallet(userData.walletAddress);
      if (existingUser) {
        return res.json(existingUser);
      }
      
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/users/wallet/:address", async (req, res) => {
    try {
      const user = await storage.getUserByWallet(req.params.address);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Market routes
  app.get("/api/markets", async (req, res) => {
    try {
      const { status } = req.query;
      const markets = await storage.getAllMarkets(status as string | undefined);
      
      // Calculate odds for each market
      const marketsWithOdds = markets.map(market => {
        const yesAmount = parseFloat(market.totalYesAmount);
        const noAmount = parseFloat(market.totalNoAmount);
        const totalPool = yesAmount + noAmount;
        
        let yesOdds = 2.0;
        let noOdds = 2.0;
        
        if (totalPool > 0) {
          // Calculate odds based on pool distribution
          yesOdds = totalPool > 0 ? Math.max(1.1, (totalPool / Math.max(yesAmount, 1))) : 2.0;
          noOdds = totalPool > 0 ? Math.max(1.1, (totalPool / Math.max(noAmount, 1))) : 2.0;
        }
        
        return {
          ...market,
          yesOdds: parseFloat(yesOdds.toFixed(2)),
          noOdds: parseFloat(noOdds.toFixed(2)),
          totalPool: totalPool.toFixed(2),
        };
      });
      
      res.json(marketsWithOdds);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/markets/:id", async (req, res) => {
    try {
      const market = await storage.getMarket(req.params.id);
      if (!market) {
        return res.status(404).json({ error: "Market not found" });
      }
      
      const yesAmount = parseFloat(market.totalYesAmount);
      const noAmount = parseFloat(market.totalNoAmount);
      const totalPool = yesAmount + noAmount;
      
      let yesOdds = 2.0;
      let noOdds = 2.0;
      
      if (totalPool > 0) {
        yesOdds = Math.max(1.1, (totalPool / Math.max(yesAmount, 1)));
        noOdds = Math.max(1.1, (totalPool / Math.max(noAmount, 1)));
      }
      
      res.json({
        ...market,
        yesOdds: parseFloat(yesOdds.toFixed(2)),
        noOdds: parseFloat(noOdds.toFixed(2)),
        totalPool: totalPool.toFixed(2),
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/markets", async (req, res) => {
    try {
      const marketData = insertMarketSchema.parse(req.body);
      const market = await storage.createMarket(marketData);
      res.json(market);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Bet routes
  app.post("/api/bets", async (req, res) => {
    try {
      const betData = insertBetSchema.parse(req.body);
      
      // Verify market exists and is active
      const market = await storage.getMarket(betData.marketId);
      if (!market) {
        return res.status(404).json({ error: "Market not found" });
      }
      
      if (market.status !== 'active') {
        return res.status(400).json({ error: "Market is not active" });
      }
      
      // Check if market has ended
      if (new Date() > market.endTime) {
        return res.status(400).json({ error: "Market has ended" });
      }
      
      const bet = await storage.createBet(betData);
      
      // NOTE: In a real implementation with wallet integration, this is where you would:
      // 1. Verify the user has sufficient balance (bet amount + $0.20 base fee)
      // 2. Transfer the bet amount to the market escrow contract
      // 3. Transfer the $0.20 base fee to the platform wallet (PLATFORM_FEE_WALLET env var)
      // 
      // Example with web3:
      // const baseFee = parseFloat(bet.baseFee);
      // const betAmount = parseFloat(bet.amount);
      // const totalCost = baseFee + betAmount;
      // 
      // await transferToEscrow(betData.userId, marketEscrowAddress, betAmount);
      // await transferToPlatform(betData.userId, process.env.PLATFORM_FEE_WALLET, baseFee);
      
      console.log(`Bet placed: $${bet.amount} + $${bet.baseFee} fee = $${(parseFloat(bet.amount) + parseFloat(bet.baseFee)).toFixed(2)} total`);
      
      res.json(bet);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/bets/user/:userId", async (req, res) => {
    try {
      const bets = await storage.getBetsByUser(req.params.userId);
      
      // Enrich with market data
      const enrichedBets = await Promise.all(
        bets.map(async (bet) => {
          const market = await storage.getMarket(bet.marketId);
          return {
            ...bet,
            market,
          };
        })
      );
      
      res.json(enrichedBets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/bets/market/:marketId", async (req, res) => {
    try {
      const bets = await storage.getBetsByMarket(req.params.marketId);
      res.json(bets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Market resolution route (admin/automated)
  app.post("/api/markets/:id/resolve", async (req, res) => {
    try {
      const { finalValue } = req.body;
      
      if (typeof finalValue !== 'number') {
        return res.status(400).json({ error: "finalValue must be a number" });
      }
      
      const market = await storage.getMarket(req.params.id);
      if (!market) {
        return res.status(404).json({ error: "Market not found" });
      }
      
      if (market.status === 'resolved') {
        return res.status(400).json({ error: "Market already resolved" });
      }
      
      // Determine outcome based on comparison type
      let outcome: boolean;
      if (market.comparisonType === 'greater_than') {
        outcome = finalValue > market.threshold;
      } else {
        outcome = finalValue < market.threshold;
      }
      
      // Update market
      const updatedMarket = await storage.updateMarket(market.id, {
        status: 'resolved',
        outcome,
        finalValue,
      });
      
      // Settle all bets for this market
      const bets = await storage.getBetsByMarket(market.id);
      const yesAmount = parseFloat(market.totalYesAmount);
      const noAmount = parseFloat(market.totalNoAmount);
      const totalPool = yesAmount + noAmount;
      
      for (const bet of bets) {
        const betAmount = parseFloat(bet.amount);
        const won = (bet.position === 'yes' && outcome) || (bet.position === 'no' && !outcome);
        
        if (won) {
          // Calculate payout
          const winningPool = outcome ? yesAmount : noAmount;
          const share = betAmount / winningPool;
          const grossPayout = totalPool * share;
          const withdrawalFee = grossPayout * 0.015;
          const netPayout = grossPayout - withdrawalFee;
          
          await storage.updateBet(bet.id, {
            settled: true,
            payout: netPayout.toFixed(2),
            withdrawalFee: withdrawalFee.toFixed(2),
          });
        } else {
          await storage.updateBet(bet.id, {
            settled: true,
            payout: '0',
            withdrawalFee: '0',
          });
        }
      }
      
      res.json(updatedMarket);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get current metrics for a market
  app.get("/api/markets/:id/current", async (req, res) => {
    try {
      const currentValue = await marketResolver.getCurrentMetrics(req.params.id);
      res.json({ currentValue });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Verify Farcaster username
  app.get("/api/farcaster/verify/:username", async (req, res) => {
    try {
      const exists = await farcasterService.verifyUsername(req.params.username);
      res.json({ exists });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  // Start market resolver service
  marketResolver.start();

  return httpServer;
}
