/**
 * Challenge #02: Implement Logging Middleware
 * Difficulty: Junior
 * Type: Feature Implementation
 * Estimated Time: 20 minutes
 * Topics: Express middleware, TypeScript, request logging
 * 
 * Feature Description:
 * Create a logging middleware that logs information about each incoming HTTP request.
 * This middleware should capture the HTTP method, request path, and timestamp.
 * 
 * Acceptance Criteria:
 * 1. Middleware logs the HTTP method (GET, POST, etc.)
 * 2. Middleware logs the request path (e.g., /api/users)
 * 3. Middleware logs the timestamp in ISO format
 * 4. Middleware calls next() to pass control to the next handler
 * 5. Log format: "[TIMESTAMP] METHOD PATH"
 * 
 * Files to Create:
 * - src/middleware/logger.ts (implement the middleware here)
 * 
 * Files to Modify:
 * - src/server.ts (apply the middleware using app.use())
 * 
 * Example Output:
 * [2024-03-13T10:30:45.123Z] GET /api/users
 * [2024-03-13T10:30:46.456Z] POST /api/users
 * [2024-03-13T10:30:47.789Z] GET /api/users/123
 */

import { Request, Response, NextFunction } from 'express';

// TODO: Implement the logging middleware
export const loggingMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // Your implementation here
  // 1. Get the current timestamp
  // 2. Get the HTTP method from the request
  // 3. Get the request path
  // 4. Log in the format: [TIMESTAMP] METHOD PATH
  // 5. Call next() to continue to the next middleware/handler
};

// Usage Example:
// In your src/server.ts file, add this line after creating the Express app:
// import { loggingMiddleware } from './middleware/logger';
// app.use(loggingMiddleware);

// Test Cases:
// 1. Start the server and make a GET request to any endpoint
// 2. Check the console output for the log message
// 3. Verify the format matches: [TIMESTAMP] METHOD PATH
// 4. Make multiple requests and verify each is logged
