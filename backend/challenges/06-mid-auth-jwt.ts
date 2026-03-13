/**
 * Challenge #06: JWT Authentication Middleware
 * Difficulty: Mid
 * Type: Feature Implementation
 * Estimated Time: 45 minutes
 * Topics: JWT, authentication, middleware, security
 * 
 * Feature Description:
 * Create authentication middleware that validates JWT tokens and protects routes.
 * The middleware should extract the token from the Authorization header, verify it,
 * and attach the decoded user information to the request object.
 * 
 * Acceptance Criteria:
 * 1. Middleware extracts token from Authorization header (format: "Bearer <token>")
 * 2. Middleware validates token signature using JWT_SECRET
 * 3. Middleware checks token expiration
 * 4. Middleware attaches decoded user data to req.user
 * 5. Middleware returns 401 status with error message if token is missing
 * 6. Middleware returns 401 status with error message if token is invalid
 * 7. Middleware returns 401 status with error message if token is expired
 * 8. Middleware calls next() if token is valid
 * 
 * Files to Create:
 * - src/middleware/auth.ts (implement the middleware)
 * - src/types/express.d.ts (extend Express Request type)
 * 
 * Files to Modify:
 * - src/routes/protected.ts (apply middleware to protected routes)
 * 
 * Input Example:
 * GET /api/protected/profile
 * Headers:
 *   Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * 
 * Output Example (Valid Token):
 * Status: 200
 * { "user": { "id": "123", "email": "user@example.com" } }
 * 
 * Output Example (Missing Token):
 * Status: 401
 * { "error": "Unauthorized", "message": "No token provided" }
 * 
 * Output Example (Invalid Token):
 * Status: 401
 * { "error": "Unauthorized", "message": "Invalid token" }
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
      };
    }
  }
}

interface JWTPayload {
  id: string;
  email: string;
  iat: number;
  exp: number;
}

// TODO: Implement the authentication middleware
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // Your implementation here
  // 1. Extract Authorization header
  // 2. Check if header exists and starts with 'Bearer '
  // 3. Extract token from header
  // 4. Verify token using jwt.verify() with JWT_SECRET
  // 5. Handle verification errors (invalid, expired)
  // 6. Attach decoded user to req.user
  // 7. Call next()
};

// Helper function to generate a token (for testing)
export const generateToken = (userId: string, email: string): string => {
  const secret = process.env.JWT_SECRET || 'your-secret-key';
  const expiration = process.env.JWT_EXPIRATION || '7d';
  
  return jwt.sign(
    { id: userId, email },
    secret,
    { expiresIn: expiration }
  );
};

// Usage Example:
// In your src/server.ts or routes file:
// import { authMiddleware } from './middleware/auth';
// app.get('/api/protected/profile', authMiddleware, (req, res) => {
//   res.json({ user: req.user });
// });

// Test Cases:
// 1. Generate a token using generateToken()
// 2. Make request with valid token in Authorization header
// 3. Make request without Authorization header
// 4. Make request with malformed token
// 5. Make request with expired token (change JWT_EXPIRATION to '1s' and wait)
