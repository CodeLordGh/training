/**
 * Challenge #11: Environment Configuration Module
 * Difficulty: Mid
 * Type: Feature Implementation
 * Estimated Time: 30 minutes
 * Topics: Environment variables, configuration management, validation
 * 
 * Feature Description:
 * Create a configuration module that loads, validates, and provides type-safe
 * access to environment variables. This ensures the application fails fast
 * if required configuration is missing.
 * 
 * Acceptance Criteria:
 * 1. Module loads environment variables from .env file
 * 2. Module validates that all required variables are present
 * 3. Module throws descriptive error if required variable is missing
 * 4. Module provides type-safe access to configuration values
 * 5. Module converts string values to appropriate types (number, boolean)
 * 6. Module provides default values for optional configuration
 * 7. Module exports a single config object
 * 
 * Files to Create:
 * - src/config/index.ts (configuration module)
 * 
 * Files to Modify:
 * - src/server.ts (import and use config instead of process.env)
 * 
 * Example Usage:
 * import { config } from './config';
 * console.log(config.port);        // number
 * console.log(config.mongoUri);    // string
 * console.log(config.jwtSecret);   // string
 */

import dotenv from 'dotenv';

// Load .env file
dotenv.config();

// TODO: Define configuration interface
interface Config {
  // Add configuration properties here with proper types
}

// TODO: Implement validation function
const validateConfig = (): Config => {
  // Your implementation here
  // 1. Check each required environment variable
  // 2. Throw error with descriptive message if missing
  // 3. Convert string values to appropriate types
  // 4. Apply default values for optional config
  // 5. Return typed config object
  
  return {} as Config;
};

// TODO: Export validated configuration
export const config = validateConfig();

// Helper function to get required env variable
const getRequiredEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

// Helper function to get optional env variable with default
const getOptionalEnv = (key: string, defaultValue: string): string => {
  return process.env[key] || defaultValue;
};

// Usage Example:
// import { config } from './config';
// 
// app.listen(config.port, () => {
//   console.log(`Server running on port ${config.port}`);
// });
// 
// mongoose.connect(config.mongoUri);

// Test Cases:
// 1. Run with all required env variables set
// 2. Run with missing PORT variable (should throw error)
// 3. Run with missing JWT_SECRET (should throw error)
// 4. Verify type conversions work (PORT is number, not string)
// 5. Verify default values are applied for optional variables
