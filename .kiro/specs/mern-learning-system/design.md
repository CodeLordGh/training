# Design Document: MERN Learning System

## Overview

The MERN Learning System consists of two properly configured development projects with embedded learning challenges:

1. **Backend Project**: An Express + TypeScript server configured with Nodemon, ESLint, and proper TypeScript settings. Contains a `challenges/` directory with numbered challenge files covering routing, middleware, authentication, MongoDB integration, testing, and advanced patterns.

2. **Frontend Project**: A React + Vite + TypeScript application configured with Tailwind CSS, shadcn/ui, ESLint, and Prettier. Contains a `challenges/` directory with numbered challenge files covering components, hooks, state management, styling, and modern frontend patterns.

The design philosophy centers on "learning by doing" - developers work through numbered challenge files that are part of the actual codebase, progressing from junior to senior level. Each challenge is either a bug fix (intentionally broken code), a feature implementation (with acceptance criteria), or a theory question (conceptual understanding).

This is NOT an app with progress tracking, user management, or databases for storing challenge data. It's a learning codebase where users work through challenge files directly in their local development environment.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Backend Project Structure"
        BE[Express + TypeScript Server]
        BC[challenges/ Directory]
        BCONF[Config Files: package.json, tsconfig.json, .eslintrc]
        BE --> BC
        BE --> BCONF
    end
    
    subgraph "Frontend Project Structure"
        FE[React + Vite + TypeScript]
        FC[challenges/ Directory]
        FCONF[Config Files: package.json, tsconfig.json, tailwind.config.js]
        FE --> FC
        FE --> FCONF
    end
    
    subgraph "Challenge File Types"
        BUG[Bug Fix: Intentionally broken code]
        FEAT[Feature: Implementation specs]
        THEORY[Theory: Questions in comments/markdown]
    end
    
    BC --> BUG
    BC --> FEAT
    BC --> THEORY
    FC --> BUG
    FC --> FEAT
    FC --> THEORY
    
    subgraph "User Workflow"
        USER[Developer]
        USER -->|Works through| BC
        USER -->|Works through| FC
        USER -->|Runs| BE
        USER -->|Runs| FE
    end
```

### Project Structure

**Backend Project Structure:**
```
backend/
├── src/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   ├── models/
│   ├── utils/
│   └── server.ts
├── challenges/
│   ├── README.md
│   ├── 01-junior-routing-bug.ts
│   ├── 02-junior-middleware-impl.ts
│   ├── 03-mid-auth-feature.ts
│   ├── 04-mid-mongodb-integration.md
│   ├── 05-senior-performance.ts
│   └── ...
├── tests/
├── package.json
├── tsconfig.json
├── .env.example
├── .eslintrc.json
└── README.md
```

**Frontend Project Structure:**
```
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── context/
│   ├── utils/
│   ├── lib/
│   └── App.tsx
├── challenges/
│   ├── README.md
│   ├── 01-junior-component-bug.tsx
│   ├── 02-junior-useState-basics.tsx
│   ├── 03-mid-custom-hook.ts
│   ├── 04-mid-context-api.tsx
│   ├── 05-senior-performance.tsx
│   └── ...
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── .env.example
├── .eslintrc.json
└── README.md
```

### Technology Stack

**Backend:**
- Runtime: Node.js
- Framework: Express.js
- Language: TypeScript
- Database: MongoDB (with Mongoose ODM)
- Dev Tools: Nodemon, ESLint, ts-node
- Testing: Jest or Vitest

**Frontend:**
- Framework: React 18+
- Build Tool: Vite
- Language: TypeScript
- Styling: Tailwind CSS
- UI Components: shadcn/ui
- Routing: React Router
- Dev Tools: ESLint, Prettier
- Testing: React Testing Library, Vitest

## Components and Interfaces

### Backend Components

#### 1. Challenge File System

**Purpose**: Organize and present learning challenges in a progressive structure

**Interface:**
```typescript
// Challenge metadata structure
interface ChallengeMetadata {
  id: number;
  title: string;
  difficulty: 'junior' | 'mid' | 'senior';
  type: 'bug-fix' | 'feature' | 'theory';
  estimatedTime: number; // minutes
  topics: string[];
  prerequisites?: number[]; // IDs of prerequisite challenges
}

// Challenge file header format (in comments)
/**
 * Challenge #01: Fix Routing Bug
 * Difficulty: Junior
 * Type: Bug Fix
 * Estimated Time: 15 minutes
 * Topics: Express routing, TypeScript types
 * 
 * Description:
 * The route handler below has a bug that causes incorrect response types.
 * Fix the bug to make the endpoint return proper JSON responses.
 * 
 * Expected Behavior:
 * GET /api/users should return { users: User[] }
 * 
 * Current Buggy Behavior:
 * Returns undefined or throws type errors
 * 
 * Hints:
 * - Check the response type definition
 * - Look at how the data is being serialized
 */
```

#### 2. Express Server Setup

**Purpose**: Provide a working Express server with TypeScript configuration

**Interface:**
```typescript
// src/server.ts
import express, { Express, Request, Response, NextFunction } from 'express';

interface ServerConfig {
  port: number;
  mongoUri: string;
  corsOrigin: string;
  nodeEnv: 'development' | 'production' | 'test';
}

class AppServer {
  private app: Express;
  private config: ServerConfig;
  
  constructor(config: ServerConfig);
  setupMiddleware(): void;
  setupRoutes(): void;
  connectDatabase(): Promise<void>;
  start(): Promise<void>;
}
```

#### 3. Challenge README Generator

**Purpose**: Generate documentation listing all challenges with metadata

**Interface:**
```typescript
interface ChallengeListEntry {
  number: number;
  title: string;
  difficulty: string;
  type: string;
  estimatedTime: number;
  file: string;
}

function generateChallengeReadme(challenges: ChallengeMetadata[]): string;
```

### Frontend Components

#### 1. Challenge Component System

**Purpose**: Provide reusable React components for challenge demonstrations

**Interface:**
```typescript
// Component props for challenge examples
interface ChallengeComponentProps {
  challengeId: number;
  title: string;
  children: React.ReactNode;
}

// Example challenge component structure
const ChallengeWrapper: React.FC<ChallengeComponentProps> = ({
  challengeId,
  title,
  children
}) => {
  return (
    <div className="challenge-container">
      <h2>Challenge #{challengeId}: {title}</h2>
      {children}
    </div>
  );
};
```

#### 2. Custom Hooks for Challenges

**Purpose**: Demonstrate and teach custom hook patterns

**Interface:**
```typescript
// Example custom hook interface for challenges
interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

function useFetch<T>(url: string): UseFetchResult<T>;

// Example state management hook
interface UseFormResult<T> {
  values: T;
  errors: Record<keyof T, string>;
  handleChange: (field: keyof T, value: any) => void;
  handleSubmit: (onSubmit: (values: T) => void) => void;
  reset: () => void;
}

function useForm<T>(initialValues: T): UseFormResult<T>;
```

#### 3. Context Providers for State Management

**Purpose**: Demonstrate Context API patterns for mid-level challenges

**Interface:**
```typescript
// Auth context example
interface AuthContextValue {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

function useAuth(): AuthContextValue;
```

### Challenge Type Interfaces

#### Bug Fix Challenge

```typescript
/**
 * Bug Fix Challenge Structure
 * 
 * File contains:
 * 1. Header comment with metadata
 * 2. Description of expected vs actual behavior
 * 3. Hints section
 * 4. Intentionally buggy code
 * 5. Test cases or usage examples showing the bug
 */

// Example bug fix challenge
/**
 * Challenge #05: Fix useState Infinite Loop
 * Difficulty: Junior
 * Type: Bug Fix
 * 
 * Expected: Component renders once and displays count
 * Actual: Component enters infinite render loop
 * 
 * Hint: Check the useEffect dependencies
 */

// Buggy code here...
```

#### Feature Implementation Challenge

```typescript
/**
 * Feature Implementation Challenge Structure
 * 
 * File contains:
 * 1. Header comment with metadata
 * 2. Feature description
 * 3. Acceptance criteria (numbered list)
 * 4. Starter code or file structure guidance
 * 5. Examples of expected input/output
 * 6. Files to create/modify list
 */

// Example feature challenge
/**
 * Challenge #10: Implement JWT Authentication Middleware
 * Difficulty: Mid
 * Type: Feature Implementation
 * 
 * Feature Description:
 * Create middleware that validates JWT tokens and attaches user info to requests
 * 
 * Acceptance Criteria:
 * 1. Middleware extracts token from Authorization header
 * 2. Middleware validates token signature and expiration
 * 3. Middleware attaches decoded user to req.user
 * 4. Middleware returns 401 for invalid/missing tokens
 * 
 * Files to Create:
 * - src/middleware/auth.ts
 * 
 * Files to Modify:
 * - src/routes/protected.ts (apply middleware)
 */

// Starter code here...
```

#### Theory Challenge

```typescript
/**
 * Theory Challenge Structure
 * 
 * File contains:
 * 1. Header comment with metadata
 * 2. Questions (numbered)
 * 3. Space for answers (comment blocks or markdown)
 * 4. Optional code examples to reference
 */

// Example theory challenge (in .md file)
/**
 * Challenge #15: React Hooks Theory
 * Difficulty: Mid
 * Type: Theory
 * 
 * Questions:
 * 
 * 1. What is the difference between useState and useReducer? When would you choose one over the other?
 * 
 * YOUR ANSWER:
 * 
 * 
 * 2. Explain the purpose of the dependency array in useEffect. What happens if you omit it?
 * 
 * YOUR ANSWER:
 * 
 * 
 * 3. What are the rules of hooks? Why do these rules exist?
 * 
 * YOUR ANSWER:
 * 
 */
```

### Full-Stack Integration Interface

```typescript
/**
 * Full-Stack Challenge Structure
 * 
 * Challenges that span both frontend and backend
 */

interface FullStackChallenge {
  id: number;
  title: string;
  difficulty: 'mid' | 'senior';
  backendPart: {
    files: string[];
    description: string;
    acceptanceCriteria: string[];
  };
  frontendPart: {
    files: string[];
    description: string;
    acceptanceCriteria: string[];
  };
  integrationTests: string[];
}

// Example: Authentication Flow Challenge
/**
 * Challenge #20: Implement Full Authentication Flow
 * Difficulty: Mid
 * Type: Full-Stack Integration
 * 
 * Backend Part:
 * - Create POST /api/auth/login endpoint
 * - Create POST /api/auth/register endpoint
 * - Implement JWT token generation
 * - Create auth middleware
 * 
 * Frontend Part:
 * - Create Login component with form
 * - Create Register component with form
 * - Implement AuthContext for state management
 * - Add protected route wrapper
 * - Handle loading and error states
 * 
 * Integration Requirements:
 * - Frontend stores JWT in localStorage
 * - Frontend includes token in API requests
 * - Frontend redirects on auth failure
 * - Error messages display properly
 */
```

## Data Models

### Challenge Metadata Model

```typescript
interface Challenge {
  id: number;
  title: string;
  filename: string;
  difficulty: DifficultyLevel;
  type: ChallengeType;
  estimatedTime: number; // minutes
  topics: string[];
  prerequisites: number[]; // challenge IDs
  layer: 'backend' | 'frontend' | 'fullstack';
  learningObjectives: string[];
}

type DifficultyLevel = 'junior' | 'mid' | 'senior';
type ChallengeType = 'bug-fix' | 'feature' | 'theory';
```

### Backend Data Models

```typescript
// User model (for authentication challenges)
interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

// Example resource model (for CRUD challenges)
interface Resource {
  id: string;
  title: string;
  description: string;
  userId: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// MongoDB schema example
import { Schema, model } from 'mongoose';

const UserSchema = new Schema<User>({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  name: { type: String, required: true },
}, { timestamps: true });

const UserModel = model<User>('User', UserSchema);
```

### Frontend Data Models

```typescript
// Form state models
interface LoginFormData {
  email: string;
  password: string;
}

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
}

// API response models
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

// Component state models
interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}
```

### Configuration Models

```typescript
// Backend configuration
interface BackendConfig {
  port: number;
  mongoUri: string;
  jwtSecret: string;
  jwtExpiration: string;
  corsOrigin: string;
  nodeEnv: 'development' | 'production' | 'test';
}

// Frontend configuration
interface FrontendConfig {
  apiBaseUrl: string;
  apiTimeout: number;
  environment: 'development' | 'production';
}
```





## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Challenge File Naming Convention

*For any* challenge file in either backend or frontend challenges/ directory, the filename must follow the pattern `{number}-{difficulty}-{topic}.{extension}` where number is zero-padded, difficulty is one of (junior|mid|senior), and the topic clearly describes the challenge content.

**Validates: Requirements 2.2, 2.4, 12.2, 12.4**

### Property 2: Challenge Difficulty Progression

*For any* sequence of challenge files in a challenges/ directory, when sorted by challenge number, the difficulty levels must progress in non-decreasing order (junior → mid → senior), ensuring learners encounter foundational concepts before advanced ones.

**Validates: Requirements 2.3, 12.3**

### Property 3: Junior Challenge Documentation Completeness

*For any* challenge file marked with junior difficulty level, the file content must include both a detailed explanation section and a hints section to support learners who are new to the concepts.

**Validates: Requirements 3.6, 13.7**

### Property 4: Bug Challenge Structure Completeness

*For any* challenge file identified as a bug-fix type, the file must contain: (1) executable TypeScript/TSX code, (2) comments describing expected behavior, (3) comments describing current buggy behavior, and (4) a hints section.

**Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5, 16.1, 16.2, 16.3, 16.5**

### Property 5: Feature Challenge Structure Completeness

*For any* challenge file identified as a feature implementation type, the file must contain: (1) a feature description section, (2) numbered acceptance criteria, (3) starter code or file structure guidance, (4) a list of files to create/modify, and (5) input/output examples or UI behavior descriptions.

**Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5, 18.1, 18.2, 18.3, 18.4, 18.5**

### Property 6: Theory Challenge Structure Completeness

*For any* challenge file identified as a theory type, the file must contain: (1) numbered questions in markdown or code comments, (2) designated answer spaces for each question, and (3) code examples or file references where applicable.

**Validates: Requirements 8.1, 8.2, 8.5, 19.1, 19.2, 19.5, 19.6**

### Property 7: Challenge Metadata Consistency

*For any* challenge file, the difficulty indicator in the filename must match the difficulty level specified in the file's header comment metadata.

**Validates: Requirements 10.1**

### Property 8: State Management Challenge Hook Usage

*For any* challenge file identified as a State_Management_Challenge, the file content must reference at least one of the following React hooks: useState, useReducer, useContext, or demonstrate custom hook implementation.

**Validates: Requirements 17.1**

### Property 9: State Management Challenge Examples

*For any* challenge file identified as a State_Management_Challenge, the file must include either example code demonstrating different state management approaches or explanatory comments comparing approaches.

**Validates: Requirements 17.3**

### Property 10: Styling Challenge Tailwind Focus

*For any* challenge file identified as a Styling_Challenge, the file content must reference Tailwind CSS utility classes, responsive design patterns, or Tailwind configuration.

**Validates: Requirements 20.1**

### Property 11: Full-Stack Challenge Layer Indicators

*For any* challenge file that spans both frontend and backend implementation, the file must clearly indicate which parts of the implementation belong to the backend layer and which belong to the frontend layer through section headers or comments.

**Validates: Requirements 22.6**

### Property 12: TypeScript Code Validity

*For any* challenge file with .ts or .tsx extension, the file content must be parseable as valid TypeScript syntax (though it may contain intentional logical bugs for bug-fix challenges).

**Validates: Requirements 6.5, 16.5**

## Error Handling

### Challenge File Parsing Errors

**Error Scenario**: Challenge file cannot be parsed or has malformed metadata

**Handling Strategy**:
- Validation scripts should check all challenge files during project setup
- Invalid challenge files should be reported with specific error messages indicating which required sections are missing
- The validation script should continue checking remaining files rather than failing fast
- Error messages should reference the specific requirement that was violated

**Example Error Message**:
```
Error in backend/challenges/05-mid-auth-feature.ts:
- Missing required section: "Acceptance Criteria"
- Violates Requirement 7.2: Feature challenges must include acceptance criteria
```

### Missing Required Files

**Error Scenario**: Required configuration files or directories are missing from the project structure

**Handling Strategy**:
- Setup validation script should check for all required files and directories
- Missing items should be reported in a checklist format
- The script should provide guidance on how to create missing items
- Critical missing items (package.json, tsconfig.json) should be flagged as blocking issues

**Example Error Message**:
```
Project Structure Validation Failed:
✗ backend/challenges/ directory not found (Required by 2.1)
✗ backend/.env.example not found (Required by 9.1)
✓ backend/package.json found
✓ backend/tsconfig.json found

Run 'npm run setup' to create missing directories and files.
```

### Dependency Installation Failures

**Error Scenario**: npm install fails due to missing or incompatible dependencies

**Handling Strategy**:
- package.json should specify exact or compatible version ranges for all dependencies
- Installation errors should be caught and reported with troubleshooting steps
- Common issues (Node version mismatch, network errors) should have specific guidance
- The README should document minimum Node.js version requirements

**Example Error Message**:
```
Dependency Installation Failed:
- Node.js version 16.x or higher required (current: 14.x)
- Please upgrade Node.js and run 'npm install' again
- See README.md for installation instructions
```

### Development Server Startup Failures

**Error Scenario**: npm run dev fails to start the development server

**Handling Strategy**:
- Check for common issues: port already in use, missing environment variables, MongoDB connection failures
- Provide specific error messages for each failure mode
- Suggest remediation steps (change port, copy .env.example, start MongoDB)
- Log the specific error from Express or Vite for debugging

**Example Error Message**:
```
Development Server Failed to Start:
- Port 3000 is already in use
- Try: lsof -ti:3000 | xargs kill (to free the port)
- Or: Change PORT in .env file to use a different port
```

### Challenge Difficulty Ordering Violations

**Error Scenario**: Challenge files are not ordered correctly by difficulty level

**Handling Strategy**:
- Validation script should detect when a junior challenge comes after a mid/senior challenge
- Report all ordering violations with suggested renumbering
- Provide a command to automatically renumber challenges in correct order
- This is a warning rather than a blocking error

**Example Warning Message**:
```
Challenge Ordering Warning:
- Challenge 08 (junior) appears after Challenge 07 (mid)
- Recommended: Renumber challenges to maintain difficulty progression
- Run 'npm run reorder-challenges' to fix automatically
```

### Invalid TypeScript Syntax in Non-Bug Challenges

**Error Scenario**: A feature or theory challenge contains TypeScript syntax errors

**Handling Strategy**:
- Validation script should parse all .ts/.tsx files
- Bug challenges are exempt from syntax validation (intentional bugs)
- Feature and theory challenges must have valid syntax
- Report syntax errors with line numbers and suggestions

**Example Error Message**:
```
Syntax Error in frontend/challenges/10-mid-custom-hook.ts:
Line 15: Expected ';' after return statement
- This is a feature challenge and should have valid syntax
- Bug challenges should be marked with type: 'bug-fix' in metadata
```

## Testing Strategy

### Dual Testing Approach

This project requires both unit tests and property-based tests to ensure correctness:

- **Unit tests**: Verify specific examples, edge cases, and error conditions for the validation scripts and setup utilities
- **Property tests**: Verify universal properties about challenge file structure, naming conventions, and content requirements across all challenge files

Both testing approaches are complementary and necessary for comprehensive coverage. Unit tests catch concrete bugs in specific scenarios, while property tests verify general correctness across the entire challenge file collection.

### Property-Based Testing Configuration

**Library Selection**:
- **Backend (Node.js/TypeScript)**: Use `fast-check` library for property-based testing
- **Frontend (React/TypeScript)**: Use `fast-check` library for property-based testing of validation utilities

**Test Configuration**:
- Each property test must run a minimum of 100 iterations to ensure comprehensive input coverage
- Each property test must include a comment tag referencing the design document property
- Tag format: `// Feature: mern-learning-system, Property {number}: {property_text}`

**Example Property Test Structure**:
```typescript
import fc from 'fast-check';

// Feature: mern-learning-system, Property 1: Challenge File Naming Convention
describe('Challenge File Naming Convention', () => {
  it('should validate challenge filenames follow the required pattern', () => {
    fc.assert(
      fc.property(
        fc.array(challengeFileArbitrary()),
        (challengeFiles) => {
          const invalidFiles = challengeFiles.filter(
            file => !validateChallengeFilename(file.name)
          );
          return invalidFiles.length === 0;
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Unit Testing Strategy

**Validation Script Tests**:
- Test that validation script correctly identifies missing required sections in challenge files
- Test that validation script correctly validates challenge file naming patterns
- Test that validation script correctly checks difficulty progression
- Test error message formatting and clarity
- Test that validation continues after encountering errors (doesn't fail fast)

**Setup Script Tests**:
- Test that setup script creates all required directories
- Test that setup script generates correct .env.example content
- Test that setup script handles existing files gracefully (doesn't overwrite)
- Test that setup script reports success/failure correctly

**Challenge File Parser Tests**:
- Test parsing of challenge metadata from file headers
- Test extraction of sections (description, hints, acceptance criteria)
- Test handling of malformed metadata
- Test parsing of different challenge types (bug, feature, theory)

**Edge Cases**:
- Empty challenge files
- Challenge files with missing metadata
- Challenge files with duplicate section headers
- Challenge files with non-standard formatting
- Directories with no challenge files
- Challenge files with numbers out of sequence

### Integration Testing

**Full Project Validation**:
- Test that a complete, valid project passes all validation checks
- Test that projects with specific violations are correctly identified
- Test the complete setup → validate → run workflow
- Test that both backend and frontend projects can be validated independently

**Development Server Integration**:
- Test that backend server starts successfully with valid configuration
- Test that frontend Vite server starts successfully with valid configuration
- Test that missing environment variables are detected before server start
- Test that port conflicts are detected and reported

### Test Organization

```
backend/
├── tests/
│   ├── unit/
│   │   ├── validation.test.ts
│   │   ├── setup.test.ts
│   │   └── parser.test.ts
│   ├── property/
│   │   ├── challenge-naming.property.test.ts
│   │   ├── challenge-structure.property.test.ts
│   │   └── difficulty-progression.property.test.ts
│   └── integration/
│       ├── full-validation.test.ts
│       └── server-startup.test.ts

frontend/
├── tests/
│   ├── unit/
│   │   ├── validation.test.ts
│   │   └── parser.test.ts
│   ├── property/
│   │   ├── challenge-naming.property.test.ts
│   │   └── challenge-structure.property.test.ts
│   └── integration/
│       └── full-validation.test.ts
```

### Property Test Implementation Mapping

Each correctness property must be implemented as a property-based test:

1. **Property 1 (Challenge File Naming)** → `challenge-naming.property.test.ts`
   - Generate random challenge filenames
   - Verify all match the required pattern
   - Test with valid and invalid patterns

2. **Property 2 (Difficulty Progression)** → `difficulty-progression.property.test.ts`
   - Generate random sequences of challenges with difficulty levels
   - Verify sorted sequences maintain non-decreasing difficulty order
   - Test with various sequence lengths

3. **Property 3 (Junior Challenge Documentation)** → `challenge-structure.property.test.ts`
   - Generate random junior-level challenge files
   - Verify all contain explanation and hints sections
   - Test with various content formats

4. **Property 4 (Bug Challenge Structure)** → `challenge-structure.property.test.ts`
   - Generate random bug-fix challenge files
   - Verify all contain required sections (code, expected behavior, buggy behavior, hints)
   - Test with TypeScript and TSX files

5. **Property 5 (Feature Challenge Structure)** → `challenge-structure.property.test.ts`
   - Generate random feature challenge files
   - Verify all contain required sections (description, criteria, starter code, files list, examples)
   - Test with various feature types

6. **Property 6 (Theory Challenge Structure)** → `challenge-structure.property.test.ts`
   - Generate random theory challenge files
   - Verify all contain questions, answer spaces, and code references
   - Test with markdown and comment formats

7. **Property 7 (Metadata Consistency)** → `challenge-naming.property.test.ts`
   - Generate random challenge files with metadata
   - Verify filename difficulty matches header metadata difficulty
   - Test with all difficulty levels

8. **Property 8 (State Management Hook Usage)** → `challenge-structure.property.test.ts`
   - Generate random state management challenge files
   - Verify all reference at least one required hook
   - Test with various hook combinations

9. **Property 9 (State Management Examples)** → `challenge-structure.property.test.ts`
   - Generate random state management challenge files
   - Verify all contain example code or explanatory comments
   - Test with various example formats

10. **Property 10 (Styling Challenge Tailwind Focus)** → `challenge-structure.property.test.ts`
    - Generate random styling challenge files
    - Verify all reference Tailwind CSS concepts
    - Test with various Tailwind patterns

11. **Property 11 (Full-Stack Layer Indicators)** → `challenge-structure.property.test.ts`
    - Generate random full-stack challenge files
    - Verify all clearly indicate backend and frontend sections
    - Test with various section marker formats

12. **Property 12 (TypeScript Code Validity)** → `typescript-validation.property.test.ts`
    - Generate random TypeScript/TSX challenge files
    - Verify all are parseable (excluding bug challenges)
    - Test with various TypeScript constructs

### Test Execution Commands

```json
{
  "scripts": {
    "test": "vitest run",
    "test:unit": "vitest run tests/unit",
    "test:property": "vitest run tests/property",
    "test:integration": "vitest run tests/integration",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
  }
}
```

### Continuous Validation

**Pre-commit Hooks**:
- Run validation script on all challenge files before allowing commits
- Ensure no invalid challenge files are committed to the repository
- Use husky and lint-staged for automated pre-commit validation

**CI/CD Integration**:
- Run full test suite (unit + property + integration) on every pull request
- Run validation script on both backend and frontend projects
- Fail the build if any validation errors are detected
- Generate test coverage reports and require minimum coverage thresholds
