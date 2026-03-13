/**
 * Challenge #09: Input Validation Middleware
 * Difficulty: Mid
 * Type: Feature Implementation
 * Estimated Time: 40 minutes
 * Topics: Input validation, sanitization, middleware, security
 * 
 * Feature Description:
 * Create a validation middleware that validates and sanitizes user input
 * before it reaches route handlers. Use a validation approach to ensure
 * data integrity and security.
 * 
 * Acceptance Criteria:
 * 1. Middleware validates request body against a schema
 * 2. Middleware sanitizes string inputs (trim whitespace, escape HTML)
 * 3. Middleware returns 400 with detailed validation errors if validation fails
 * 4. Middleware allows request to proceed if validation passes
 * 5. Validation errors include field name and error message
 * 6. Middleware is reusable for different schemas
 * 
 * Files to Create:
 * - src/middleware/validation.ts (validation middleware)
 * 
 * Files to Modify:
 * - src/routes/users.ts (apply validation to POST/PUT routes)
 * 
 * Example Valid Input:
 * {
 *   "email": "user@example.com",
 *   "password": "SecurePass123!",
 *   "name": "John Doe"
 * }
 * 
 * Example Invalid Input:
 * {
 *   "email": "invalid-email",
 *   "password": "123",
 *   "name": ""
 * }
 * 
 * Example Error Response:
 * Status: 400
 * {
 *   "success": false,
 *   "error": "Validation failed",
 *   "details": [
 *     { "field": "email", "message": "Invalid email format" },
 *     { "field": "password", "message": "Password must be at least 8 characters" },
 *     { "field": "name", "message": "Name is required" }
 *   ]
 * }
 */

import { Request, Response, NextFunction } from 'express';

// Validation rule interface
interface ValidationRule {
  field: string;
  required?: boolean;
  type?: 'string' | 'number' | 'boolean' | 'email';
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean;
}

interface ValidationError {
  field: string;
  message: string;
}

// TODO: Implement validation middleware factory
export const validate = (rules: ValidationRule[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // Your implementation here
    // 1. Initialize errors array
    // 2. Loop through each rule
    // 3. Check if field exists in req.body
    // 4. Validate based on rule type
    // 5. Sanitize string values (trim, escape)
    // 6. If errors exist, return 400 with error details
    // 7. If no errors, call next()
  };
};

// TODO: Implement sanitization helper
const sanitizeString = (value: string): string => {
  // Your implementation here
  // 1. Trim whitespace
  // 2. Escape HTML characters
  // 3. Return sanitized string
  return value;
};

// TODO: Implement email validation helper
const isValidEmail = (email: string): boolean => {
  // Your implementation here
  // Simple email regex check
  return false;
};

// Usage Example:
// import { validate } from './middleware/validation';
// 
// const userValidationRules: ValidationRule[] = [
//   { field: 'email', required: true, type: 'email' },
//   { field: 'password', required: true, type: 'string', minLength: 8 },
//   { field: 'name', required: true, type: 'string', minLength: 2, maxLength: 50 },
//   { field: 'age', required: false, type: 'number', min: 18, max: 120 }
// ];
// 
// app.post('/api/users', validate(userValidationRules), createUserHandler);

// Test Cases:
// 1. Send request with all valid fields
// 2. Send request with missing required field
// 3. Send request with invalid email
// 4. Send request with password too short
// 5. Send request with string containing HTML tags (test sanitization)
