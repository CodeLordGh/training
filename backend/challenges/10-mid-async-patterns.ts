/**
 * Challenge #10: Fix Async/Await Patterns
 * Difficulty: Mid
 * Type: Bug Fix
 * Estimated Time: 35 minutes
 * Topics: Async/await, promises, error handling, TypeScript
 * 
 * Description:
 * The code below has several bugs related to async/await patterns and error handling.
 * These bugs cause unhandled promise rejections, incorrect error propagation,
 * and potential server crashes.
 * 
 * Expected Behavior:
 * - All async operations should be properly awaited
 * - Errors should be caught and handled gracefully
 * - No unhandled promise rejections
 * - Proper error messages returned to client
 * 
 * Current Buggy Behavior:
 * - Unhandled promise rejections crash the server
 * - Errors are not caught properly
 * - Some async operations are not awaited
 * - Error responses are not sent correctly
 * 
 * Hints:
 * - Look for missing 'await' keywords
 * - Check try-catch block placement
 * - Verify error handling in promise chains
 * - Make sure async functions return promises
 * - Check that errors are passed to next() or sent as responses
 */

import { Request, Response, NextFunction } from 'express';

// Mock database operations
const mockDatabase = {
  findUser: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    if (id === 'invalid') {
      throw new Error('User not found');
    }
    return { id, name: 'Test User', email: 'test@example.com' };
  },
  
  updateUser: async (id: string, data: any) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    if (!data.name) {
      throw new Error('Name is required');
    }
    return { id, ...data };
  },
  
  deleteUser: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return { success: true };
  }
};

// BUGGY CODE - FIX THIS

// Bug 1: Missing async keyword
export const getUserHandler = (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  
  // Bug 2: Not awaiting the promise
  const user = mockDatabase.findUser(id);
  
  // Bug 3: No error handling
  res.json({ success: true, user });
};

// Bug 4: Not catching errors properly
export const updateUserHandler = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const updates = req.body;
  
  // Bug 5: Error not caught or handled
  const user = await mockDatabase.updateUser(id, updates);
  res.json({ success: true, user });
};

// Bug 6: Promise chain without proper error handling
export const deleteUserHandler = (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  
  // Bug 7: Promise chain without catch
  mockDatabase.deleteUser(id)
    .then(result => {
      res.json({ success: true, message: 'User deleted' });
    });
  // Missing .catch() here!
};

// Bug 8: Multiple async operations without proper sequencing
export const complexOperationHandler = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  
  try {
    // Bug 9: These should run sequentially but one is not awaited
    const user = await mockDatabase.findUser(id);
    const updated = mockDatabase.updateUser(id, { name: 'Updated' });  // Missing await!
    const deleted = await mockDatabase.deleteUser(id);
    
    res.json({ success: true });
  } catch (error) {
    // Bug 10: Error not properly typed or sent
    res.json({ error: 'Something went wrong' });
  }
};

// Usage Example:
// app.get('/api/users/:id', getUserHandler);
// app.put('/api/users/:id', updateUserHandler);
// app.delete('/api/users/:id', deleteUserHandler);

// Test Cases:
// 1. Call getUserHandler with valid ID
// 2. Call getUserHandler with 'invalid' ID (should handle error)
// 3. Call updateUserHandler without name in body (should handle error)
// 4. Call deleteUserHandler and verify no unhandled rejections
// 5. Call complexOperationHandler and verify all operations complete
