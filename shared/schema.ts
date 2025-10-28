import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  farcasterUsername: text("farcaster_username").notNull().unique(),
  walletAddress: text("wallet_address").notNull(),
});

export const markets = pgTable("markets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  targetUsername: text("target_username").notNull(),
  question: text("question").notNull(),
  metricType: text("metric_type").notNull(), // 'cast_count' | 'like_count'
  threshold: integer("threshold").notNull(),
  comparisonType: text("comparison_type").notNull(), // 'greater_than' | 'less_than'
  startTime: timestamp("start_time").notNull().defaultNow(),
  endTime: timestamp("end_time").notNull(),
  status: text("status").notNull().default('active'), // 'active' | 'resolved' | 'cancelled'
  outcome: boolean("outcome"), // true if YES won, false if NO won, null if not resolved
  finalValue: integer("final_value"), // actual metric value at resolution
  totalYesAmount: decimal("total_yes_amount", { precision: 10, scale: 2 }).notNull().default('0'),
  totalNoAmount: decimal("total_no_amount", { precision: 10, scale: 2 }).notNull().default('0'),
});

export const bets = pgTable("bets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  marketId: varchar("market_id").notNull().references(() => markets.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  position: text("position").notNull(), // 'yes' | 'no'
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  baseFee: decimal("base_fee", { precision: 10, scale: 2 }).notNull().default('0.20'),
  transactionHash: text("transaction_hash"),
  placedAt: timestamp("placed_at").notNull().defaultNow(),
  settled: boolean("settled").notNull().default(false),
  payout: decimal("payout", { precision: 10, scale: 2 }),
  withdrawalFee: decimal("withdrawal_fee", { precision: 10, scale: 2 }),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertMarketSchema = createInsertSchema(markets).omit({
  id: true,
  startTime: true,
  status: true,
  outcome: true,
  finalValue: true,
  totalYesAmount: true,
  totalNoAmount: true,
});

export const insertBetSchema = createInsertSchema(bets).omit({
  id: true,
  placedAt: true,
  settled: true,
  payout: true,
  withdrawalFee: true,
}).extend({
  transactionHash: z.string().optional(),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertMarket = z.infer<typeof insertMarketSchema>;
export type Market = typeof markets.$inferSelect;

export type InsertBet = z.infer<typeof insertBetSchema>;
export type Bet = typeof bets.$inferSelect;
