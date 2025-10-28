import { storage } from "./storage";

/**
 * Seed the database with sample markets for testing
 */
export async function seedMarkets() {
  const now = new Date();
  
  const markets = [
    {
      targetUsername: "dwr",
      question: "Will @dwr make more than 50 casts today?",
      metricType: "cast_count",
      threshold: 50,
      comparisonType: "greater_than",
      endTime: new Date(now.getTime() + 8 * 60 * 60 * 1000), // 8 hours from now
    },
    {
      targetUsername: "v",
      question: "Will @v get more than 1000 likes in 24hrs?",
      metricType: "like_count",
      threshold: 1000,
      comparisonType: "greater_than",
      endTime: new Date(now.getTime() + 14 * 60 * 60 * 1000), // 14 hours from now
    },
    {
      targetUsername: "jessepollak",
      question: "Will @jessepollak make fewer than 30 casts today?",
      metricType: "cast_count",
      threshold: 30,
      comparisonType: "less_than",
      endTime: new Date(now.getTime() + 1.5 * 60 * 60 * 1000), // 1.5 hours from now
    },
    {
      targetUsername: "ted",
      question: "Will @ted get more than 500 likes in 24hrs?",
      metricType: "like_count",
      threshold: 500,
      comparisonType: "greater_than",
      endTime: new Date(now.getTime() + 11 * 60 * 60 * 1000), // 11 hours from now
    },
    {
      targetUsername: "horsefacts",
      question: "Will @horsefacts make more than 100 casts today?",
      metricType: "cast_count",
      threshold: 100,
      comparisonType: "greater_than",
      endTime: new Date(now.getTime() + 5 * 60 * 60 * 1000), // 5 hours from now
    },
    {
      targetUsername: "pfp",
      question: "Will @pfp get fewer than 200 likes in 24hrs?",
      metricType: "like_count",
      threshold: 200,
      comparisonType: "less_than",
      endTime: new Date(now.getTime() + 18 * 60 * 60 * 1000), // 18 hours from now
    },
  ];

  console.log('Seeding markets...');
  
  for (const marketData of markets) {
    const market = await storage.createMarket(marketData);
    console.log(`Created market: ${market.question}`);
    
    // Add some initial bets to make the markets look active
    const testUser = await storage.createUser({
      farcasterUsername: 'testuser',
      walletAddress: '0x1234567890123456789012345678901234567890',
    });
    
    // Create a few sample bets
    const betAmount = (Math.random() * 50 + 10).toFixed(2); // Random amount between 10-60
    const position = Math.random() > 0.5 ? 'yes' : 'no';
    
    await storage.createBet({
      marketId: market.id,
      userId: testUser.id,
      position,
      amount: betAmount,
    });
  }

  console.log('Seeding complete!');
}
