/**
 * Challenge #03: TypeScript Types and Interfaces
 * Difficulty: Junior
 * Type: Theory
 * Estimated Time: 25 minutes
 * Topics: TypeScript interfaces, types, type safety
 * 
 * Instructions:
 * Answer the questions below in the designated answer spaces.
 * Review the code examples and explain what's happening.
 */

// ============================================================================
// QUESTION 1: Interfaces vs Types
// ============================================================================

/**
 * Q1: What is the difference between an interface and a type alias in TypeScript?
 * When would you use one over the other?
 * 
 * YOUR ANSWER:
 * 
 * 
 * 
 */

// Example code to reference:
interface UserInterface {
  id: string;
  name: string;
  email: string;
}

type UserType = {
  id: string;
  name: string;
  email: string;
};

// ============================================================================
// QUESTION 2: Optional Properties
// ============================================================================

/**
 * Q2: What does the '?' symbol mean in TypeScript interfaces?
 * How does it affect type checking?
 * 
 * YOUR ANSWER:
 * 
 * 
 * 
 */

interface Product {
  id: string;
  name: string;
  description?: string;  // What does this mean?
  price: number;
}

// ============================================================================
// QUESTION 3: Extending Interfaces
// ============================================================================

/**
 * Q3: How do you extend an interface in TypeScript?
 * What are the benefits of interface extension?
 * 
 * YOUR ANSWER:
 * 
 * 
 * 
 */

interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

// Example: Extending BaseEntity
interface Article extends BaseEntity {
  title: string;
  content: string;
  authorId: string;
}

// ============================================================================
// QUESTION 4: Union Types
// ============================================================================

/**
 * Q4: What is a union type? How do you use the '|' operator?
 * 
 * YOUR ANSWER:
 * 
 * 
 * 
 */

type Status = 'pending' | 'approved' | 'rejected';
type ID = string | number;

// ============================================================================
// QUESTION 5: Type Assertions
// ============================================================================

/**
 * Q5: What is type assertion in TypeScript? When should you use it?
 * What are the risks?
 * 
 * YOUR ANSWER:
 * 
 * 
 * 
 */

const data: unknown = { name: 'Alice', age: 30 };
const user = data as { name: string; age: number };

// ============================================================================
// PRACTICAL EXERCISE
// ============================================================================

/**
 * Define an interface for an Express request handler that:
 * - Accepts a request with a 'userId' parameter
 * - Returns a response with user data
 * - Handles potential errors
 * 
 * YOUR CODE:
 * 
 * 
 * 
 */
