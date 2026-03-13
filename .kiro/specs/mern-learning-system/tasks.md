# Implementation Plan: MERN Learning System

## Overview

This implementation plan creates two separate learning projects (backend and frontend) with embedded challenge files. The focus is on project scaffolding, configuration, and generating initial challenge files that learners will work through. This is NOT a learning platform app with databases or user tracking - it's a codebase with challenge files that developers work through locally.

## Tasks

- [x] 1. Set up backend project structure and configuration
  - [x] 1.1 Create backend project directory structure
    - Create `backend/` root directory
    - Create `backend/src/` with subdirectories: `routes/`, `middleware/`, `controllers/`, `models/`, `utils/`
    - Create `backend/challenges/` directory
    - Create `backend/tests/` with subdirectories: `unit/`, `property/`, `integration/`
    - _Requirements: 1.6, 2.1_

  - [x] 1.2 Create backend package.json with dependencies
    - Initialize npm project with TypeScript, Express, Nodemon
    - Add dependencies: `express`, `mongoose`, `dotenv`, `cors`, `bcryptjs`, `jsonwebtoken`
    - Add dev dependencies: `typescript`, `@types/node`, `@types/express`, `@types/cors`, `@types/bcryptjs`, `@types/jsonwebtoken`, `nodemon`, `ts-node`, `eslint`, `@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin`, `vitest`, `@vitest/coverage-v8`, `fast-check`
    - Add scripts: `dev` (nodemon), `build` (tsc), `start` (node dist), `test`, `test:unit`, `test:property`, `test:integration`, `validate-challenges`
    - _Requirements: 1.1, 1.3, 1.5, 9.5_

  - [x] 1.3 Create backend TypeScript configuration
    - Create `tsconfig.json` with strict mode, ES2020 target, CommonJS module
    - Configure paths: `outDir: "./dist"`, `rootDir: "./src"`
    - Enable `esModuleInterop`, `resolveJsonModule`, `skipLibCheck`
    - Include `src/**/*`, exclude `node_modules`, `dist`, `tests`
    - _Requirements: 1.4_

  - [x] 1.4 Create backend ESLint configuration
    - Create `.eslintrc.json` with TypeScript parser
    - Configure rules for code quality and consistency
    - Add scripts integration in package.json
    - _Requirements: 9.3_

  - [x] 1.5 Create backend environment configuration files
    - Create `.env.example` with: `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRATION`, `CORS_ORIGIN`, `NODE_ENV`
    - Create `.gitignore` excluding `node_modules/`, `.env`, `dist/`, `coverage/`
    - _Requirements: 9.1, 9.2_

  - [x] 1.6 Create backend server entry point
    - Create `src/server.ts` with basic Express setup
    - Implement middleware setup (cors, express.json, express.urlencoded)
    - Implement basic route structure
    - Add MongoDB connection logic (for challenges to use)
    - Add error handling middleware
    - _Requirements: 1.1, 9.6_

  - [x] 1.7 Create backend root README.md
    - Document project purpose and learning approach
    - Include setup instructions (npm install, .env configuration)
    - Include how to start development server (npm run dev)
    - Link to challenges/ directory
    - _Requirements: 9.4_

- [x] 2. Create backend challenge files (junior level)
  - [x] 2.1 Create challenges/README.md with challenge index
    - Create table listing all challenges with: number, title, difficulty, type, estimated time, file
    - Include recommended order for completing challenges
    - Include instructions on how to work through challenges
    - _Requirements: 2.5, 10.2, 10.3, 10.4_

  - [x] 2.2 Create junior routing bug challenge
    - Create `challenges/01-junior-routing-bug.ts`
    - Include metadata header with difficulty, type, estimated time, topics
    - Include intentionally buggy Express route handler with type errors
    - Include expected vs actual behavior comments
    - Include hints section
    - _Requirements: 3.1, 3.6, 6.1, 6.2, 6.3, 6.4, 6.5, 10.1_

  - [x] 2.3 Create junior middleware implementation challenge
    - Create `challenges/02-junior-middleware-impl.ts`
    - Include feature description for implementing logging middleware
    - Include acceptance criteria (log method, path, timestamp)
    - Include starter code with function signature
    - Include usage example
    - _Requirements: 3.3, 3.6, 7.1, 7.2, 7.3, 7.5_

  - [x] 2.4 Create junior TypeScript types challenge
    - Create `challenges/03-junior-typescript-types.ts`
    - Include theory questions about TypeScript interfaces and types
    - Include code examples demonstrating type definitions
    - Include answer spaces in comments
    - _Requirements: 3.2, 3.6, 8.1, 8.2, 8.3, 8.5_

  - [x] 2.5 Create junior error handling challenge
    - Create `challenges/04-junior-error-handling.ts`
    - Include buggy error handling middleware
    - Include expected vs actual behavior
    - Include hints about proper error response format
    - _Requirements: 3.4, 3.6, 6.1, 6.2, 6.3, 6.4_

  - [x] 2.6 Create junior request/response challenge
    - Create `challenges/05-junior-request-response.ts`
    - Include feature to implement POST endpoint with validation
    - Include acceptance criteria for request body parsing and response format
    - Include starter code and examples
    - _Requirements: 3.5, 3.6, 7.1, 7.2, 7.3, 7.5_

- [x] 3. Create backend challenge files (mid-level)
  - [x] 3.1 Create mid-level authentication challenge
    - Create `challenges/06-mid-auth-jwt.ts`
    - Include feature description for JWT authentication middleware
    - Include acceptance criteria (extract token, validate, attach user, handle errors)
    - Include files to create/modify list
    - Include input/output examples
    - _Requirements: 4.1, 7.1, 7.2, 7.3, 7.4, 7.5_

  - [x] 3.2 Create mid-level API design challenge
    - Create `challenges/07-mid-api-design.md`
    - Include theory questions about RESTful principles
    - Include scenario-based questions about endpoint design
    - Include answer spaces
    - _Requirements: 4.2, 8.1, 8.2, 8.3_

  - [x] 3.3 Create mid-level MongoDB integration challenge
    - Create `challenges/08-mid-mongodb-integration.ts`
    - Include feature to implement Mongoose model and CRUD operations
    - Include acceptance criteria for schema definition and operations
    - Include starter code with model structure
    - _Requirements: 4.3, 7.1, 7.2, 7.3, 7.5_

  - [x] 3.4 Create mid-level validation challenge
    - Create `challenges/09-mid-input-validation.ts`
    - Include feature to implement validation middleware using a validation library
    - Include acceptance criteria for sanitization and error responses
    - Include examples of valid and invalid inputs
    - _Requirements: 4.4, 7.1, 7.2, 7.5_

  - [x] 3.5 Create mid-level async/await challenge
    - Create `challenges/10-mid-async-patterns.ts`
    - Include buggy async code with unhandled promise rejections
    - Include expected vs actual behavior
    - Include hints about try-catch and error propagation
    - _Requirements: 4.5, 6.1, 6.2, 6.3, 6.4_

  - [x] 3.6 Create mid-level environment config challenge
    - Create `challenges/11-mid-env-config.ts`
    - Include feature to implement configuration module
    - Include acceptance criteria for loading and validating env variables
    - Include starter code structure
    - _Requirements: 4.6, 7.1, 7.2, 7.3_

- [x] 4. Create backend challenge files (senior level)
  - [x] 4.1 Create senior performance optimization challenge
    - Create `challenges/12-senior-performance.ts`
    - Include feature to implement caching middleware
    - Include acceptance criteria for cache invalidation and performance metrics
    - Include examples of cacheable vs non-cacheable requests
    - _Requirements: 5.1, 7.1, 7.2, 7.5_

  - [x] 4.2 Create senior security best practices challenge
    - Create `challenges/13-senior-security.md`
    - Include theory questions about OWASP top 10, SQL injection, XSS, CSRF
    - Include code review scenarios with security vulnerabilities
    - Include answer spaces and references
    - _Requirements: 5.2, 8.1, 8.2, 8.3, 8.5_

  - [x] 4.3 Create senior testing strategies challenge
    - Create `challenges/14-senior-testing.ts`
    - Include feature to implement unit tests and integration tests for an endpoint
    - Include acceptance criteria for test coverage and edge cases
    - Include examples of test structure
    - _Requirements: 5.3, 7.1, 7.2, 7.3_

  - [x] 4.4 Create senior scalability patterns challenge
    - Create `challenges/15-senior-scalability.md`
    - Include theory questions about horizontal scaling, load balancing, database sharding
    - Include system design scenarios
    - Include answer spaces
    - _Requirements: 5.4, 8.1, 8.2, 8.3_

  - [x] 4.5 Create senior advanced TypeScript challenge
    - Create `challenges/16-senior-typescript-advanced.ts`
    - Include feature to implement generic utility functions with constraints
    - Include acceptance criteria for type safety and reusability
    - Include examples using generics and utility types
    - _Requirements: 5.5, 7.1, 7.2, 7.5_

  - [x] 4.6 Create senior system design challenge
    - Create `challenges/17-senior-system-design.md`
    - Include theory questions about microservices, event-driven architecture, CAP theorem
    - Include design scenarios requiring architectural decisions
    - Include answer spaces and diagram areas
    - _Requirements: 5.6, 8.1, 8.2, 8.3_

- [ ] 5. Set up frontend project structure and configuration
  - [x] 5.1 Create frontend project with Vite
    - Run `npm create vite@latest frontend -- --template react-ts`
    - Create `frontend/src/` with subdirectories: `components/`, `pages/`, `hooks/`, `context/`, `utils/`, `lib/`
    - Create `frontend/challenges/` directory
    - Create `frontend/tests/` with subdirectories: `unit/`, `property/`, `integration/`
    - _Requirements: 11.1, 11.2, 11.8, 12.1_

  - [x] 5.2 Install and configure Tailwind CSS
    - Install `tailwindcss`, `postcss`, `autoprefixer`
    - Run `npx tailwindcss init -p`
    - Configure `tailwind.config.js` with content paths
    - Create `src/index.css` with Tailwind directives
    - _Requirements: 11.3_

  - [x] 5.3 Install and configure shadcn/ui
    - Install shadcn/ui CLI and initialize
    - Configure `components.json` for shadcn
    - Install initial components: Button, Card, Input, Label, Form
    - Create `src/lib/utils.ts` for cn() helper
    - _Requirements: 11.4_

  - [ ] 5.4 Update frontend package.json
    - Add dependencies: `react-router-dom`, `axios`, `zod`, `react-hook-form`, `@hookform/resolvers`
    - Add dev dependencies: `eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin`, `prettier`, `eslint-config-prettier`, `vitest`, `@vitest/ui`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `fast-check`
    - Add scripts: `dev`, `build`, `preview`, `test`, `test:unit`, `test:property`, `test:integration`, `lint`, `format`, `validate-challenges`
    - _Requirements: 11.5, 11.7, 21.2, 21.3, 21.5_

  - [~] 5.5 Create frontend TypeScript configuration
    - Update `tsconfig.json` with strict mode, paths for @ alias
    - Configure for React JSX
    - Enable `esModuleInterop`, `resolveJsonModule`, `skipLibCheck`
    - _Requirements: 11.6_

  - [~] 5.6 Create frontend ESLint and Prettier configuration
    - Create `.eslintrc.json` with React and TypeScript rules
    - Create `.prettierrc` with formatting rules
    - Add `.prettierignore`
    - _Requirements: 21.2, 21.3_

  - [~] 5.7 Create frontend environment configuration files
    - Create `.env.example` with: `VITE_API_BASE_URL`, `VITE_API_TIMEOUT`
    - Update `.gitignore` to exclude `.env`, `dist/`, `coverage/`
    - _Requirements: 21.1_

  - [~] 5.8 Create frontend root README.md
    - Document project purpose and learning approach
    - Include setup instructions (npm install, .env configuration)
    - Include how to start development server (npm run dev)
    - Link to challenges/ directory
    - _Requirements: 21.4_

  - [~] 5.9 Create basic App.tsx structure
    - Set up React Router with basic routes
    - Create layout component structure
    - Add placeholder pages for challenge demonstrations
    - _Requirements: 11.1, 11.8, 21.6_

- [ ] 6. Create frontend challenge files (junior level)
  - [~] 6.1 Create frontend challenges/README.md
    - Create table listing all frontend challenges with metadata
    - Include recommended order for completing challenges
    - Include instructions on how to work through frontend challenges
    - _Requirements: 12.5, 10.2, 10.3, 10.4_

  - [~] 6.2 Create junior component basics challenge
    - Create `challenges/01-junior-component-basics.tsx`
    - Include buggy functional component with props type errors
    - Include expected vs actual behavior
    - Include hints about TypeScript interfaces for props
    - _Requirements: 13.1, 13.7, 16.1, 16.2, 16.3_

  - [~] 6.3 Create junior useState challenge
    - Create `challenges/02-junior-useState-bug.tsx`
    - Include component with useState infinite loop bug
    - Include expected vs actual behavior
    - Include hints about useEffect dependencies
    - _Requirements: 13.2, 13.7, 16.1, 16.2, 16.3, 16.4_

  - [~] 6.4 Create junior useEffect challenge
    - Create `challenges/03-junior-useEffect-basics.tsx`
    - Include feature to implement data fetching with useEffect
    - Include acceptance criteria for loading states and cleanup
    - Include starter code and examples
    - _Requirements: 13.2, 13.7, 18.1, 18.2, 18.3_

  - [~] 6.5 Create junior TypeScript props challenge
    - Create `challenges/04-junior-typescript-props.tsx`
    - Include theory questions about prop types and interfaces
    - Include code examples with type definitions
    - Include answer spaces in comments
    - _Requirements: 13.3, 13.7, 19.1, 19.2, 19.6_

  - [~] 6.6 Create junior event handling challenge
    - Create `challenges/05-junior-event-handling.tsx`
    - Include feature to implement form with event handlers
    - Include acceptance criteria for input changes and form submission
    - Include starter code with TypeScript event types
    - _Requirements: 13.4, 13.7, 18.1, 18.2, 18.3_

  - [~] 6.7 Create junior conditional rendering challenge
    - Create `challenges/06-junior-conditional-rendering.tsx`
    - Include buggy conditional rendering with incorrect logic
    - Include expected vs actual behavior
    - Include hints about ternary operators and logical AND
    - _Requirements: 13.5, 13.7, 16.1, 16.2, 16.3_

  - [~] 6.8 Create junior list rendering challenge
    - Create `challenges/07-junior-list-rendering.tsx`
    - Include buggy list rendering with missing/incorrect keys
    - Include expected vs actual behavior
    - Include hints about key prop importance
    - _Requirements: 13.5, 13.7, 16.1, 16.2, 16.3, 16.4_

  - [~] 6.9 Create junior Tailwind CSS challenge
    - Create `challenges/08-junior-tailwind-basics.tsx`
    - Include feature to style a card component with Tailwind
    - Include acceptance criteria for responsive design
    - Include examples of utility classes
    - _Requirements: 13.6, 13.7, 20.1, 20.3_

- [ ] 7. Create frontend challenge files (mid-level)
  - [~] 7.1 Create mid-level custom hooks challenge
    - Create `challenges/09-mid-custom-hook.ts`
    - Include feature to implement useFetch custom hook
    - Include acceptance criteria for loading, error, and data states
    - Include usage examples
    - _Requirements: 14.1, 18.1, 18.2, 18.3_

  - [~] 7.2 Create mid-level useContext challenge
    - Create `challenges/10-mid-context-api.tsx`
    - Include feature to implement theme context provider
    - Include acceptance criteria for context value and consumer usage
    - Include starter code structure
    - _Requirements: 14.2, 17.1, 17.4, 18.1, 18.2_

  - [~] 7.3 Create mid-level useReducer challenge
    - Create `challenges/11-mid-useReducer.tsx`
    - Include feature to implement shopping cart with useReducer
    - Include acceptance criteria for actions and state updates
    - Include examples of reducer logic
    - _Requirements: 14.3, 17.1, 17.2, 18.1, 18.2_

  - [~] 7.4 Create mid-level form handling challenge
    - Create `challenges/12-mid-form-validation.tsx`
    - Include feature to implement form with react-hook-form and zod
    - Include acceptance criteria for validation and error display
    - Include examples of schema and form setup
    - _Requirements: 14.4, 18.1, 18.2, 18.3, 18.5_

  - [~] 7.5 Create mid-level API integration challenge
    - Create `challenges/13-mid-api-integration.tsx`
    - Include feature to implement CRUD operations with axios
    - Include acceptance criteria for error handling and loading states
    - Include examples of API calls
    - _Requirements: 14.5, 18.1, 18.2, 18.5_

  - [~] 7.6 Create mid-level React Router challenge
    - Create `challenges/14-mid-react-router.tsx`
    - Include feature to implement protected routes and navigation
    - Include acceptance criteria for route guards and redirects
    - Include examples of route configuration
    - _Requirements: 14.6, 18.1, 18.2, 18.3_

  - [~] 7.7 Create mid-level component composition challenge
    - Create `challenges/15-mid-component-composition.tsx`
    - Include feature to implement compound component pattern
    - Include acceptance criteria for component API design
    - Include examples of composition patterns
    - _Requirements: 14.7, 18.1, 18.2, 18.3_

  - [~] 7.8 Create mid-level shadcn customization challenge
    - Create `challenges/16-mid-shadcn-customization.tsx`
    - Include feature to customize shadcn Button component with variants
    - Include acceptance criteria for styling and props
    - Include examples of variant usage
    - _Requirements: 14.8, 20.2, 20.4_

- [ ] 8. Create frontend challenge files (senior level)
  - [~] 8.1 Create senior performance optimization challenge
    - Create `challenges/17-senior-performance.tsx`
    - Include buggy component with unnecessary re-renders
    - Include expected vs actual behavior (render counts)
    - Include hints about useMemo, useCallback, React.memo
    - _Requirements: 15.1, 16.1, 16.2, 16.3_

  - [~] 8.2 Create senior advanced TypeScript challenge
    - Create `challenges/18-senior-typescript-advanced.ts`
    - Include feature to implement generic components with constraints
    - Include acceptance criteria for type safety and reusability
    - Include examples using discriminated unions and utility types
    - _Requirements: 15.2, 18.1, 18.2, 18.3_

  - [~] 8.3 Create senior error boundaries challenge
    - Create `challenges/19-senior-error-boundaries.tsx`
    - Include feature to implement error boundary component
    - Include acceptance criteria for error catching and fallback UI
    - Include examples of error boundary usage
    - _Requirements: 15.3, 18.1, 18.2, 18.3_

  - [~] 8.4 Create senior code splitting challenge
    - Create `challenges/20-senior-code-splitting.tsx`
    - Include feature to implement lazy loading with Suspense
    - Include acceptance criteria for loading states and error handling
    - Include examples of dynamic imports
    - _Requirements: 15.4, 18.1, 18.2, 18.3_

  - [~] 8.5 Create senior accessibility challenge
    - Create `challenges/21-senior-accessibility.tsx`
    - Include buggy component with accessibility issues
    - Include expected vs actual behavior (ARIA, keyboard nav)
    - Include hints about semantic HTML and ARIA attributes
    - _Requirements: 15.5, 16.1, 16.2, 16.3_

  - [~] 8.6 Create senior testing strategies challenge
    - Create `challenges/22-senior-testing.tsx`
    - Include feature to implement component tests with Testing Library
    - Include acceptance criteria for user interaction testing
    - Include examples of test structure
    - _Requirements: 15.6, 18.1, 18.2, 18.3_

  - [~] 8.7 Create senior state architecture challenge
    - Create `challenges/23-senior-state-architecture.md`
    - Include theory questions about state management patterns
    - Include scenarios for choosing between Context, Redux, Zustand
    - Include answer spaces and architecture diagrams
    - _Requirements: 15.7, 19.1, 19.2, 19.3, 19.5_

  - [~] 8.8 Create senior design patterns challenge
    - Create `challenges/24-senior-design-patterns.tsx`
    - Include feature to implement render props and HOC patterns
    - Include acceptance criteria for pattern implementation
    - Include examples comparing different patterns
    - _Requirements: 15.8, 18.1, 18.2, 18.3_

  - [~] 8.9 Create senior dark mode challenge
    - Create `challenges/25-senior-dark-mode.tsx`
    - Include feature to implement dark mode with Tailwind
    - Include acceptance criteria for theme persistence and transitions
    - Include examples of dark: variants
    - _Requirements: 20.5, 18.1, 18.2, 18.3_

- [ ] 9. Create full-stack integration challenges
  - [~] 9.1 Create full-stack authentication flow challenge
    - Create `challenges/26-fullstack-auth-flow.md`
    - Include backend part: JWT endpoints, auth middleware
    - Include frontend part: Login/Register components, AuthContext, protected routes
    - Include acceptance criteria for both layers
    - Include integration requirements
    - _Requirements: 22.1, 22.2, 22.3, 22.6_

  - [~] 9.2 Create full-stack CRUD operations challenge
    - Create `challenges/27-fullstack-crud.md`
    - Include backend part: RESTful API endpoints with MongoDB
    - Include frontend part: List, Create, Update, Delete UI components
    - Include acceptance criteria for both layers
    - Include data flow documentation
    - _Requirements: 22.1, 22.2, 22.6_

  - [~] 9.3 Create full-stack error handling challenge
    - Create `challenges/28-fullstack-error-handling.md`
    - Include backend part: Error middleware and response formatting
    - Include frontend part: Error boundaries and user-friendly messages
    - Include acceptance criteria for error propagation
    - Include examples of error scenarios
    - _Requirements: 22.1, 22.4, 22.6_

  - [~] 9.4 Create full-stack data fetching patterns challenge
    - Create `challenges/29-fullstack-data-fetching.md`
    - Include backend part: Pagination and filtering endpoints
    - Include frontend part: Infinite scroll or pagination UI with loading states
    - Include acceptance criteria for both layers
    - Include performance considerations
    - _Requirements: 22.1, 22.5, 22.6_

- [ ] 10. Create validation and testing infrastructure
  - [~] 10.1 Create backend challenge validation script
    - Create `scripts/validate-challenges.ts` for backend
    - Implement validation for challenge file naming convention (Property 1)
    - Implement validation for difficulty progression (Property 2)
    - Implement validation for challenge structure completeness (Properties 3-6)
    - Implement validation for metadata consistency (Property 7)
    - Generate validation report with specific error messages
    - _Requirements: 2.2, 2.3, 2.4, 10.1_

  - [~] 10.2 Create frontend challenge validation script
    - Create `scripts/validate-challenges.ts` for frontend
    - Implement validation for challenge file naming convention (Property 1)
    - Implement validation for difficulty progression (Property 2)
    - Implement validation for challenge structure completeness (Properties 3-11)
    - Implement validation for TypeScript syntax (Property 12)
    - Generate validation report with specific error messages
    - _Requirements: 12.2, 12.3, 12.4, 10.1_

  - [~] 10.3 Create property-based tests for backend challenges
    - Create `tests/property/challenge-naming.property.test.ts`
    - **Property 1: Challenge File Naming Convention**
    - **Validates: Requirements 2.2, 2.4**
    - Implement test using fast-check to verify filename patterns
    - Create `tests/property/difficulty-progression.property.test.ts`
    - **Property 2: Difficulty Progression**
    - **Validates: Requirements 2.3**
    - Implement test using fast-check to verify non-decreasing difficulty order
    - Create `tests/property/challenge-structure.property.test.ts`
    - **Properties 3-7: Challenge Structure Completeness**
    - **Validates: Requirements 3.6, 6.1-6.5, 7.1-7.5, 8.1-8.5, 10.1**
    - Implement tests for each challenge type structure

  - [~] 10.4 Create property-based tests for frontend challenges
    - Create `tests/property/challenge-naming.property.test.ts`
    - **Property 1: Challenge File Naming Convention**
    - **Validates: Requirements 12.2, 12.4**
    - Create `tests/property/difficulty-progression.property.test.ts`
    - **Property 2: Difficulty Progression**
    - **Validates: Requirements 12.3**
    - Create `tests/property/challenge-structure.property.test.ts`
    - **Properties 3-11: Challenge Structure Completeness**
    - **Validates: Requirements 13.7, 16.1-16.5, 17.1-17.3, 18.1-18.5, 19.1-19.6, 20.1-20.5**
    - Create `tests/property/typescript-validation.property.test.ts`
    - **Property 12: TypeScript Code Validity**
    - **Validates: Requirements 16.5**

  - [~] 10.5 Create unit tests for validation scripts
    - Create `tests/unit/validation.test.ts` for backend
    - Test validation script correctly identifies missing sections
    - Test validation script correctly validates filename patterns
    - Test validation script correctly checks difficulty progression
    - Test error message formatting
    - Create `tests/unit/validation.test.ts` for frontend
    - Test frontend-specific validation logic

  - [~] 10.6 Create integration tests for project setup
    - Create `tests/integration/full-validation.test.ts` for backend
    - Test complete project validation workflow
    - Test server startup with valid configuration
    - Create `tests/integration/full-validation.test.ts` for frontend
    - Test complete frontend validation workflow
    - Test Vite dev server startup

- [ ] 11. Final integration and documentation
  - [~] 11.1 Create root-level README.md
    - Document the MERN Learning System overview
    - Explain the two-project structure (backend + frontend)
    - Include setup instructions for both projects
    - Include learning path recommendations
    - Link to both challenges/ directories
    - _Requirements: 9.4, 21.4_

  - [~] 11.2 Create root-level package.json for workspace management
    - Set up npm workspaces for backend and frontend
    - Add scripts to run both projects: `dev:backend`, `dev:frontend`, `dev:all`
    - Add scripts to validate both projects: `validate:all`
    - Add scripts to test both projects: `test:all`

  - [~] 11.3 Update challenges README files with difficulty grouping
    - Update backend `challenges/README.md` to group challenges by skill level
    - Update frontend `challenges/README.md` to group challenges by skill level
    - Add visual indicators for challenge types (🐛 bug, ✨ feature, 📚 theory, 🔗 full-stack)
    - _Requirements: 10.5_

  - [~] 11.4 Verify all configuration files are correct
    - Run validation scripts on both projects
    - Verify npm install works without errors in both projects
    - Verify TypeScript compilation works in both projects
    - Verify ESLint runs without errors in both projects
    - _Requirements: 9.5, 21.5_

- [ ] 12. Checkpoint - Ensure all validation passes
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- The checkpoint ensures all validation passes before completion
- This workflow creates the learning infrastructure, not a learning platform app
- Challenge files are the core deliverable - they contain the actual learning content
- Both projects should be independently runnable with `npm run dev`
- Validation scripts ensure challenge files maintain quality and consistency
