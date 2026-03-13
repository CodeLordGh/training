/**
 * Challenge #01: Fix Routing Bug
 * Difficulty: Junior
 * Type: Bug Fix
 * Estimated Time: 15 minutes
 * Topics: Express routing, TypeScript types, response handling
 * 
 * Description:
 * The route handler below has a bug that causes incorrect response types.
 * The endpoint should return a JSON array of users, but instead it's returning
 * undefined or causing type errors.
 * 
 * Expected Behavior:
 * GET /api/users should return:
 * {
 *   success: true,
 *   users: [
 *     { id: '1', name: 'Alice', email: 'alice@example.com' },
 *     { id: '2', name: 'Bob', email: 'bob@example.com' }
 *   ]
 * }
 * 
 * Current Buggy Behavior:
 * - Returns undefined
 * - TypeScript shows type errors
 * - Response format is incorrect
 * 
 * Hints:
 * - Check the response method being used
 * - Look at the return statement
 * - Verify the response object structure
 * - Make sure you're using the correct Express response method for JSON
 */

import { Request, Response } from 'express';

interface User {
  id: string;
  name: string;
  email: string;
}

// Mock user data
const users: User[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Charlie', email: 'charlie@example.com' },
];

// BUGGY CODE - FIX THIS
export const getUsersHandler = (req: Request, res: Response) => {
  // Bug: Using send() instead of json() and wrong structure
  return res.send({
    success: true,
    data: users,  // Bug: Should be 'users' not 'data'
  });
};

// Test the handler
// To test: Create a route in your Express app:
// app.get('/api/users', getUsersHandler);
// Then visit http://localhost:3000/api/users
