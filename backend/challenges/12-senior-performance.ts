/**
 * Challenge #12: Performance Optimization - Caching Middleware
 * Difficulty: Senior
 * Type: Feature Implementation
 * Estimated Time: 60 minutes
 * Topics: Caching, performance, Redis patterns, middleware
 * 
 * Feature Description:
 * Implement a caching middleware that stores API responses in memory (or Redis)
 * to reduce database load and improve response times. The middleware should
 * support cache invalidation and configurable TTL.
 * 
 * Acceptance Criteria:
 * 1. Middleware caches GET request responses based on URL
 * 2. Middleware returns cached response if available and not expired
 * 3. Middleware supports configurable TTL (time-to-live) per route
 * 4. Middleware provides cache invalidation function
 * 5. Middleware tracks cache hit/miss metrics
 * 6. Middleware only caches successful responses (2xx status codes)
 * 7. Middleware skips caching for authenticated requests (has Authorization header)
 * 8. Middleware provides cache statistics endpoint
 * 
 * Files to Create:
 * - src/middleware/cache.ts (caching middleware)
 * - src/utils/cacheStore.ts (in-memory cache implementation)
 * 
 * Files to Modify:
 * - src/routes/products.ts (apply caching to GET routes)
 * 
 * Example Usage:
 * app.get('/api/products', cache({ ttl: 300 }), getProductsHandler);
 * 
 * Performance Metrics to Track:
 * - Cache hit rate
 * - Average response time (cached vs uncached)
 * - Cache size
 * - Number of cache invalidations
 */

import { Request, Response, NextFunction } from 'express';

interface CacheOptions {
  ttl: number;  // Time to live in seconds
  keyGenerator?: (req: Request) => string;
}

interface CacheEntry {
  data: any;
  timestamp: number;
  ttl: number;
}

interface CacheStats {
  hits: number;
  misses: number;
  size: number;
  hitRate: number;
}

// TODO: Implement in-memory cache store
class CacheStore {
  private store: Map<string, CacheEntry> = new Map();
  private stats = { hits: 0, misses: 0 };
  
  get(key: string): any | null {
    // Your implementation here
    // 1. Check if key exists
    // 2. Check if entry is expired
    // 3. Update stats
    // 4. Return data or null
    return null;
  }
  
  set(key: string, data: any, ttl: number): void {
    // Your implementation here
    // 1. Create cache entry with timestamp
    // 2. Store in map
  }
  
  invalidate(pattern?: string): void {
    // Your implementation here
    // 1. If pattern provided, delete matching keys
    // 2. If no pattern, clear all
  }
  
  getStats(): CacheStats {
    // Your implementation here
    // Calculate hit rate and return stats
    return {
      hits: this.stats.hits,
      misses: this.stats.misses,
      size: this.store.size,
      hitRate: 0,
    };
  }
}

const cacheStore = new CacheStore();

// TODO: Implement caching middleware
export const cache = (options: CacheOptions) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // Your implementation here
    // 1. Skip if not GET request
    // 2. Skip if Authorization header present
    // 3. Generate cache key from URL
    // 4. Check cache for existing entry
    // 5. If hit, return cached response
    // 6. If miss, intercept res.json() to cache response
    // 7. Only cache 2xx responses
  };
};

// TODO: Implement cache invalidation endpoint
export const invalidateCacheHandler = (req: Request, res: Response): void => {
  const { pattern } = req.query;
  // Your implementation here
};

// TODO: Implement cache stats endpoint
export const getCacheStatsHandler = (req: Request, res: Response): void => {
  // Your implementation here
};

// Usage Example:
// import { cache, invalidateCacheHandler, getCacheStatsHandler } from './middleware/cache';
// 
// app.get('/api/products', cache({ ttl: 300 }), getProductsHandler);
// app.post('/api/cache/invalidate', invalidateCacheHandler);
// app.get('/api/cache/stats', getCacheStatsHandler);

// Test Cases:
// 1. Make GET request twice to same endpoint, verify second is faster
// 2. Wait for TTL to expire, verify cache miss
// 3. Make POST request, verify cache is not used
// 4. Make GET with Authorization header, verify cache is skipped
// 5. Check cache stats endpoint for hit rate
