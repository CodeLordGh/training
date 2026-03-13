/**
 * Challenge #05: Implement POST Endpoint
 * Difficulty: Junior
 * Type: Feature Implementation
 * Estimated Time: 25 minutes
 * Topics: Express POST requests, request body parsing, validation, response formatting
 * 
 * Feature Description:
 * Create a POST endpoint that accepts user data, validates it, and returns
 * a properly formatted response. This endpoint will create a new user resource.
 * 
 * Acceptance Criteria:
 * 1. Endpoint accepts POST requests at /api/users
 * 2. Request body must contain: name (string), email (string), age (number)
 * 3. Validate that all required fields are present
 * 4. Validate that email contains '@' symbol
 * 5. Validate that age is a positive number
 * 6. Return 400 status code with error message if validation fails
 * 7. Return 201 status code with created user if validation passes
 * 8. Response format: { success: true, user: {...}, message: 'User created' }
 * 
 * Files to Create:
 * - src/routes/users.ts (implement the route here)
 * 
 * Files to Modify:
 * - src/server.ts (register the route)
 * 
 * Example Input:
 * POST /api/users
 * {
 *   "name": "Alice",
 *   "email": "alice@example.com",
 *   "age": 25
 * }
 * 
 * Example Output (Success):
 * Status: 201
 * {
 *   "success": true,
 *   "user": {
 *     "id": "generated-id",
 *     "name": "Alice",
 *     "email": "alice@example.com",
 *     "age": 25
 *   },
 *   "message": "User created successfully"
 * }
 * 
 * Example Output (Validation Error):
 * Status: 400
 * {
 *   "success": false,
 *   "error": "Validation failed",
 *   "message": "Email must contain @ symbol"
 * }
 */

import { Request, Response } from 'express';
import { randomUUID } from 'crypto';

interface CreateUserRequest {
  name: string;
  email: string;
  age: number;
}

interface User extends CreateUserRequest {
  id: string;
}

// TODO: Implement the POST endpoint handler
export const createUserHandler = (req: Request, res: Response): void => {
  // Your implementation here
  // 1. Extract name, email, age from req.body
  // 2. Validate all required fields are present
  // 3. Validate email contains '@'
  // 4. Validate age is a positive number
  // 5. If validation fails, return 400 with error message
  // 6. If validation passes, create user object with generated ID
  // 7. Return 201 with success response
};

// Usage Example:
// In your src/server.ts file:
// import { createUserHandler } from './challenges/05-junior-request-response';
// app.post('/api/users', createUserHandler);

// Test Cases:
// 1. Send valid POST request with all fields
// 2. Send request with missing name field
// 3. Send request with invalid email (no @)
// 4. Send request with negative age
// 5. Verify correct status codes and response formats
