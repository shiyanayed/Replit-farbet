/**
 * Farcaster API Integration Service
 * 
 * This service fetches real-time metrics from Farcaster users.
 * For production, you would use:
 * - Neynar API (https://neynar.com) - recommended, provides comprehensive Farcaster data
 * - Farcaster Hub API (direct integration with Farcaster hubs)
 * - Warpcast API (if available)
 * 
 * For now, this is a mock implementation that simulates API calls.
 * To use real data, sign up for Neynar API and add NEYNAR_API_KEY to secrets.
 */

interface FarcasterMetrics {
  username: string;
  castCount: number;
  likeCount: number;
  followerCount: number;
  timestamp: Date;
}

export class FarcasterService {
  private apiKey: string | null;
  private baseUrl: string;

  constructor() {
    // In production, use: process.env.NEYNAR_API_KEY
    this.apiKey = process.env.NEYNAR_API_KEY || null;
    this.baseUrl = 'https://api.neynar.com/v2';
  }

  /**
   * Get user metrics for a specific time period
   * @param username Farcaster username (without @)
   * @param startTime Start of measurement period
   * @param endTime End of measurement period
   */
  async getUserMetrics(
    username: string,
    startTime: Date,
    endTime: Date
  ): Promise<FarcasterMetrics> {
    if (this.apiKey) {
      // Real API implementation would go here
      // Example with Neynar:
      // const response = await fetch(`${this.baseUrl}/farcaster/user/by_username?username=${username}`, {
      //   headers: { 'api_key': this.apiKey }
      // });
      // const data = await response.json();
      // return this.calculateMetricsInPeriod(data, startTime, endTime);
    }

    // Mock implementation for development
    return this.getMockMetrics(username, startTime, endTime);
  }

  /**
   * Get daily cast count for a user
   */
  async getDailyCastCount(username: string, date: Date): Promise<number> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const metrics = await this.getUserMetrics(username, startOfDay, endOfDay);
    return metrics.castCount;
  }

  /**
   * Get 24-hour like count for a user from a specific start time
   */
  async get24HourLikeCount(username: string, startTime: Date): Promise<number> {
    const endTime = new Date(startTime.getTime() + 24 * 60 * 60 * 1000);
    const metrics = await this.getUserMetrics(username, startTime, endTime);
    return metrics.likeCount;
  }

  /**
   * Mock implementation for development/testing
   * This generates realistic-looking but random data
   */
  private getMockMetrics(
    username: string,
    startTime: Date,
    endTime: Date
  ): FarcasterMetrics {
    // Generate deterministic but varying numbers based on username and time
    const seed = username.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const timeSeed = startTime.getTime() % 1000;
    
    // Simulate realistic ranges
    const baseCasts = (seed % 50) + 20; // 20-70 base casts
    const baseLikes = (seed % 500) + 300; // 300-800 base likes
    
    // Add time-based variation
    const castVariation = (timeSeed % 30) - 15; // -15 to +15
    const likeVariation = (timeSeed % 200) - 100; // -100 to +100
    
    return {
      username,
      castCount: Math.max(0, baseCasts + castVariation),
      likeCount: Math.max(0, baseLikes + likeVariation),
      followerCount: (seed % 5000) + 1000,
      timestamp: new Date(),
    };
  }

  /**
   * Verify if a Farcaster username exists
   */
  async verifyUsername(username: string): Promise<boolean> {
    if (this.apiKey) {
      // Real API call would go here
      // try {
      //   const response = await fetch(`${this.baseUrl}/farcaster/user/by_username?username=${username}`, {
      //     headers: { 'api_key': this.apiKey }
      //   });
      //   return response.ok;
      // } catch {
      //   return false;
      // }
    }

    // Mock: accept any reasonable username
    return username.length >= 3 && username.length <= 20 && /^[a-z0-9_]+$/i.test(username);
  }
}

export const farcasterService = new FarcasterService();
