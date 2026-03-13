/**
 * Challenge #04: Fix Error Handling
 * Difficulty: Junior
 * Type: Bug Fix
 * Estimated Time: 20 minutes
 * Topics: Express error handling, middleware, HTTP status codes
 * 
 * Description:
 * The error handling middleware below has several bugs that prevent proper
 * error responses from being sent to clients.
 * 
 * Expected Behavior:
 * When an error occurs, the API should return:
 * {
 *   error: 'Error Type',
 *   message: 'Descriptive error message',
 *   status: 400 (or appropriate status code)
 * }
 * 
 * Current Buggy Behavior:
 * - Errors are not caught properly
 * - Status codes are always 200
 * - Error responses have wrong format
 * - Server crashes on some errors
 * 
 * Hints:
 * - Error middleware needs 4 parameters (err, req, res, next)
 * - Check the status code being set
 * - Look at the response format
 * - Make sure to handle different error types
 */

import { Request, Response, NextFunction } from 'express';

// Custom error class
class AppError extends Error {
  statusCode: number;
  
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

// BUGGY CODE - FIX THIS
// Bug 1: Missing 'err' parameter (should be 4 parameters for error middleware)
export const errorHandler = (req: Request, res: Response, next: NextFunction) => {
  // Bug 2: No error object to work with!
  const statusCode = 500;
  const message = 'Something went wrong';
  
  // Bug 3: Not setting the status code on the response
  res.json({
    error: 'Internal Server Error',
    message: message,
    status: statusCode,
  });
};

// Example route that throws an error (for testing)
export const buggyRoute = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Simulate an error
    throw new AppError('User not found', 404);
  } catch (error) {
    // Bug 4: Not passing error to next()
    res.json({ error: 'Something went wrong' });
  }
};

// Usage Example:
// In your src/server.ts file:
// import { errorHandler, buggyRoute } from './challenges/04-junior-error-handling';
// app.get('/api/test-error', buggyRoute);
// app.use(errorHandler);  // Must be AFTER all routes

// Test Cases:
// 1. Visit http://localhost:3000/api/test-error
// 2. Verify you get a 404 status code
// 3. Verify the response has the correct format
// 4. Verify the error message is 'User not found'
