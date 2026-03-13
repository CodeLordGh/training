# Requirements Document

## Introduction

The MERN Learning System is a hands-on full-stack project with embedded learning challenges covering both backend (Express + TypeScript) and frontend (React + Vite + TypeScript) development. The project serves as both a functional application and a progressive learning curriculum where developers work through challenge files directly in the codebase. Challenges progress from junior to mid/senior level, covering practical MERN + TypeScript concepts, modern frontend patterns, and interview preparation topics for both backend and frontend roles.

## Glossary

- **Backend_Project**: The Express + TypeScript application that serves as the learning environment
- **Frontend_Project**: The React + Vite + TypeScript application that serves as the frontend learning environment
- **Challenge_File**: A file in the codebase containing theoretical questions, buggy code to fix, or feature implementation instructions
- **Challenge_Directory**: The `challenges/` folder containing all numbered challenge files
- **Frontend_Challenge_Directory**: The `frontend/challenges/` folder containing frontend-specific challenge files
- **Skill_Level**: Difficulty classification (junior, mid-level, senior)
- **Bug_Challenge**: A challenge file containing intentionally broken code that must be fixed
- **Theory_Challenge**: A challenge file containing questions to answer in comments or markdown
- **Feature_Challenge**: A challenge file with specifications and acceptance criteria for implementing new functionality
- **Development_Server**: The Express server running with Nodemon for hot-reloading during development
- **Component_Challenge**: A challenge file focused on React component implementation or debugging
- **State_Management_Challenge**: A challenge file focused on React state, hooks, or state management patterns
- **Styling_Challenge**: A challenge file focused on Tailwind CSS or shadcn component styling

## Requirements

### Requirement 1: Express + TypeScript Backend Setup

**User Story:** As a learner, I want a properly configured Express + TypeScript backend, so that I have a real project to work with while learning

#### Acceptance Criteria

1. THE Backend_Project SHALL use Express framework with TypeScript
2. THE Backend_Project SHALL use Nodemon for automatic server restart during development
3. THE Backend_Project SHALL include a package.json with all necessary dependencies (express, typescript, nodemon, @types packages)
4. THE Backend_Project SHALL include a tsconfig.json with appropriate TypeScript compiler options
5. THE Backend_Project SHALL include npm scripts for development mode and production build
6. THE Backend_Project SHALL use a standard project structure with src/ directory for source code

### Requirement 2: Challenge File Organization

**User Story:** As a learner, I want challenge files organized in a clear progression, so that I can work through them systematically

#### Acceptance Criteria

1. THE Backend_Project SHALL include a challenges/ directory at the project root
2. THE Challenge_Directory SHALL contain numbered challenge files (e.g., 01-fix-routing-bug.ts, 02-implement-middleware.md)
3. THE Challenge_Directory SHALL organize challenges in sequential order from junior to senior level
4. WHEN viewing the Challenge_Directory, THE file naming SHALL clearly indicate the challenge number and topic
5. THE Backend_Project SHALL include a README.md in the challenges/ directory explaining how to work through challenges

### Requirement 3: Junior Level Challenge Content

**User Story:** As a junior developer, I want foundational challenges, so that I can build core MERN + TypeScript skills

#### Acceptance Criteria

1. THE Challenge_Directory SHALL include challenges covering Express routing basics
2. THE Challenge_Directory SHALL include challenges covering TypeScript type definitions and interfaces
3. THE Challenge_Directory SHALL include challenges covering middleware implementation
4. THE Challenge_Directory SHALL include challenges covering basic error handling
5. THE Challenge_Directory SHALL include challenges covering request/response handling
6. WHERE a challenge is for junior level, THE Challenge_File SHALL include detailed explanations and hints

### Requirement 4: Mid-Level Challenge Content

**User Story:** As a mid-level developer, I want intermediate challenges, so that I can deepen my understanding of MERN stack patterns

#### Acceptance Criteria

1. THE Challenge_Directory SHALL include challenges covering authentication and authorization patterns
2. THE Challenge_Directory SHALL include challenges covering API design and RESTful principles
3. THE Challenge_Directory SHALL include challenges covering database integration with MongoDB
4. THE Challenge_Directory SHALL include challenges covering input validation and sanitization
5. THE Challenge_Directory SHALL include challenges covering async/await patterns and error handling
6. THE Challenge_Directory SHALL include challenges covering environment configuration management

### Requirement 5: Senior Level Challenge Content

**User Story:** As a senior developer, I want advanced challenges, so that I can master complex MERN stack concepts

#### Acceptance Criteria

1. THE Challenge_Directory SHALL include challenges covering performance optimization techniques
2. THE Challenge_Directory SHALL include challenges covering security best practices
3. THE Challenge_Directory SHALL include challenges covering testing strategies (unit, integration)
4. THE Challenge_Directory SHALL include challenges covering scalability patterns
5. THE Challenge_Directory SHALL include challenges covering advanced TypeScript patterns (generics, utility types)
6. THE Challenge_Directory SHALL include challenges covering system design considerations

### Requirement 6: Bug-Fix Challenge Format

**User Story:** As a learner, I want bug-fix challenges with intentionally broken code, so that I can practice debugging skills

#### Acceptance Criteria

1. WHERE a challenge is a Bug_Challenge, THE Challenge_File SHALL contain intentionally buggy TypeScript code
2. WHERE a challenge is a Bug_Challenge, THE Challenge_File SHALL include comments describing the expected behavior
3. WHERE a challenge is a Bug_Challenge, THE Challenge_File SHALL include comments describing the current buggy behavior
4. WHERE a challenge is a Bug_Challenge, THE Challenge_File SHALL include hints about what to look for
5. THE Bug_Challenge SHALL be executable code that demonstrates the bug when run

### Requirement 7: Feature Implementation Challenge Format

**User Story:** As a learner, I want feature implementation challenges with clear specifications, so that I can practice building real functionality

#### Acceptance Criteria

1. WHERE a challenge is a Feature_Challenge, THE Challenge_File SHALL include a feature description
2. WHERE a challenge is a Feature_Challenge, THE Challenge_File SHALL include acceptance criteria defining success
3. WHERE a challenge is a Feature_Challenge, THE Challenge_File SHALL include starter code or file structure guidance
4. WHERE a challenge is a Feature_Challenge, THE Challenge_File SHALL specify which files to create or modify
5. THE Feature_Challenge SHALL include examples of expected input and output

### Requirement 8: Theory Challenge Format

**User Story:** As a learner, I want theoretical questions embedded in the codebase, so that I can test my conceptual understanding

#### Acceptance Criteria

1. WHERE a challenge is a Theory_Challenge, THE Challenge_File SHALL contain questions in markdown or code comments
2. WHERE a challenge is a Theory_Challenge, THE Challenge_File SHALL include space for answers (comment blocks or markdown sections)
3. THE Theory_Challenge SHALL cover concepts relevant to MERN stack development
4. THE Theory_Challenge SHALL include questions that prepare for technical interviews
5. THE Theory_Challenge SHALL reference specific code examples where applicable

### Requirement 9: Development Environment Configuration

**User Story:** As a learner, I want a properly configured development environment, so that I can focus on learning rather than setup

#### Acceptance Criteria

1. THE Backend_Project SHALL include a .env.example file documenting required environment variables
2. THE Backend_Project SHALL include a .gitignore file excluding node_modules and environment files
3. THE Backend_Project SHALL include ESLint configuration for code quality
4. THE Backend_Project SHALL include a root README.md explaining project setup and how to start learning
5. WHEN running npm install, THE Backend_Project SHALL install all dependencies without errors
6. WHEN running npm run dev, THE Development_Server SHALL start and display the server URL

### Requirement 10: Progressive Difficulty Indicators

**User Story:** As a learner, I want to know the difficulty level of each challenge, so that I can gauge my progress

#### Acceptance Criteria

1. THE Challenge_File SHALL include a difficulty indicator in the filename or header comment (junior/mid/senior)
2. THE challenges/ README.md SHALL include a table listing all challenges with their difficulty levels
3. THE challenges/ README.md SHALL include recommended order for completing challenges
4. THE challenges/ README.md SHALL include estimated time to complete each challenge
5. THE Backend_Project SHALL group challenges by Skill_Level in the documentation


### Requirement 11: React + Vite + TypeScript Frontend Setup

**User Story:** As a learner, I want a properly configured React frontend with modern tooling, so that I have a real frontend project to work with while learning

#### Acceptance Criteria

1. THE Frontend_Project SHALL use React with Vite as the build tool
2. THE Frontend_Project SHALL use TypeScript for type safety
3. THE Frontend_Project SHALL include Tailwind CSS for styling
4. THE Frontend_Project SHALL include shadcn/ui components library
5. THE Frontend_Project SHALL include a package.json with all necessary dependencies (react, vite, typescript, tailwindcss, shadcn)
6. THE Frontend_Project SHALL include a tsconfig.json with appropriate TypeScript compiler options for React
7. THE Frontend_Project SHALL include npm scripts for development mode and production build
8. THE Frontend_Project SHALL use a standard project structure with src/ directory containing components, pages, and utilities

### Requirement 12: Frontend Challenge File Organization

**User Story:** As a learner, I want frontend challenge files organized separately from backend challenges, so that I can focus on frontend skills systematically

#### Acceptance Criteria

1. THE Frontend_Project SHALL include a challenges/ directory within the frontend project root
2. THE Frontend_Challenge_Directory SHALL contain numbered challenge files (e.g., 01-fix-useState-bug.tsx, 02-implement-custom-hook.md)
3. THE Frontend_Challenge_Directory SHALL organize challenges in sequential order from junior to senior level
4. WHEN viewing the Frontend_Challenge_Directory, THE file naming SHALL clearly indicate the challenge number and topic
5. THE Frontend_Project SHALL include a README.md in the challenges/ directory explaining how to work through frontend challenges

### Requirement 13: Junior Level Frontend Challenge Content

**User Story:** As a junior frontend developer, I want foundational React challenges, so that I can build core React + TypeScript skills

#### Acceptance Criteria

1. THE Frontend_Challenge_Directory SHALL include challenges covering React component basics (functional components, props, JSX)
2. THE Frontend_Challenge_Directory SHALL include challenges covering useState and useEffect hooks
3. THE Frontend_Challenge_Directory SHALL include challenges covering TypeScript interfaces for props and state
4. THE Frontend_Challenge_Directory SHALL include challenges covering event handling in React
5. THE Frontend_Challenge_Directory SHALL include challenges covering conditional rendering and list rendering
6. THE Frontend_Challenge_Directory SHALL include challenges covering basic Tailwind CSS styling
7. WHERE a challenge is for junior level, THE Challenge_File SHALL include detailed explanations and hints

### Requirement 14: Mid-Level Frontend Challenge Content

**User Story:** As a mid-level frontend developer, I want intermediate React challenges, so that I can deepen my understanding of React patterns and state management

#### Acceptance Criteria

1. THE Frontend_Challenge_Directory SHALL include challenges covering custom hooks implementation
2. THE Frontend_Challenge_Directory SHALL include challenges covering useContext and Context API patterns
3. THE Frontend_Challenge_Directory SHALL include challenges covering useReducer for complex state management
4. THE Frontend_Challenge_Directory SHALL include challenges covering form handling and validation
5. THE Frontend_Challenge_Directory SHALL include challenges covering API integration with fetch or axios
6. THE Frontend_Challenge_Directory SHALL include challenges covering React Router for navigation
7. THE Frontend_Challenge_Directory SHALL include challenges covering component composition patterns
8. THE Frontend_Challenge_Directory SHALL include challenges covering shadcn/ui component integration and customization

### Requirement 15: Senior Level Frontend Challenge Content

**User Story:** As a senior frontend developer, I want advanced React challenges, so that I can master complex frontend patterns and performance optimization

#### Acceptance Criteria

1. THE Frontend_Challenge_Directory SHALL include challenges covering performance optimization (useMemo, useCallback, React.memo)
2. THE Frontend_Challenge_Directory SHALL include challenges covering advanced TypeScript patterns (generics, utility types, discriminated unions)
3. THE Frontend_Challenge_Directory SHALL include challenges covering error boundaries and error handling strategies
4. THE Frontend_Challenge_Directory SHALL include challenges covering code splitting and lazy loading
5. THE Frontend_Challenge_Directory SHALL include challenges covering accessibility (ARIA, keyboard navigation, screen readers)
6. THE Frontend_Challenge_Directory SHALL include challenges covering testing strategies (React Testing Library, component testing)
7. THE Frontend_Challenge_Directory SHALL include challenges covering state management architecture decisions
8. THE Frontend_Challenge_Directory SHALL include challenges covering design patterns (render props, compound components, HOCs)

### Requirement 16: React Component Bug-Fix Challenges

**User Story:** As a learner, I want React component bug-fix challenges, so that I can practice debugging common React issues

#### Acceptance Criteria

1. WHERE a challenge is a Component_Challenge Bug_Challenge, THE Challenge_File SHALL contain intentionally buggy React component code
2. WHERE a challenge is a Component_Challenge Bug_Challenge, THE Challenge_File SHALL include comments describing the expected component behavior
3. WHERE a challenge is a Component_Challenge Bug_Challenge, THE Challenge_File SHALL include comments describing the current buggy behavior
4. THE Component_Challenge Bug_Challenge SHALL cover common React pitfalls (infinite loops, stale closures, missing dependencies, incorrect key usage)
5. THE Component_Challenge Bug_Challenge SHALL be executable code that demonstrates the bug when rendered

### Requirement 17: State Management Challenge Format

**User Story:** As a learner, I want state management challenges that cover hooks and patterns, so that I can master React state handling

#### Acceptance Criteria

1. WHERE a challenge is a State_Management_Challenge, THE Challenge_File SHALL focus on useState, useReducer, useContext, or custom hooks
2. WHERE a challenge is a State_Management_Challenge, THE Challenge_File SHALL include scenarios requiring state synchronization or complex state logic
3. THE State_Management_Challenge SHALL include examples demonstrating when to use different state management approaches
4. THE State_Management_Challenge SHALL cover prop drilling problems and solutions
5. THE State_Management_Challenge SHALL include challenges on lifting state up and state colocation

### Requirement 18: Frontend Feature Implementation Challenges

**User Story:** As a learner, I want to implement real frontend features, so that I can practice building production-ready React components

#### Acceptance Criteria

1. WHERE a challenge is a Frontend Feature_Challenge, THE Challenge_File SHALL include a feature description with UI requirements
2. WHERE a challenge is a Frontend Feature_Challenge, THE Challenge_File SHALL include acceptance criteria defining success
3. WHERE a challenge is a Frontend Feature_Challenge, THE Challenge_File SHALL specify which components to create or modify
4. WHERE a challenge is a Frontend Feature_Challenge, THE Challenge_File SHALL include mockups or descriptions of expected UI behavior
5. THE Frontend Feature_Challenge SHALL include examples of expected user interactions and component states

### Requirement 19: Frontend Theory Challenges

**User Story:** As a learner, I want React and frontend theory questions, so that I can prepare for frontend technical interviews

#### Acceptance Criteria

1. WHERE a challenge is a Frontend Theory_Challenge, THE Challenge_File SHALL contain questions about React concepts, lifecycle, and patterns
2. WHERE a challenge is a Frontend Theory_Challenge, THE Challenge_File SHALL include questions about TypeScript type system and best practices
3. THE Frontend Theory_Challenge SHALL cover questions about browser APIs, performance, and web fundamentals
4. THE Frontend Theory_Challenge SHALL include questions about accessibility and responsive design principles
5. THE Frontend Theory_Challenge SHALL include space for answers in markdown or code comment format
6. THE Frontend Theory_Challenge SHALL reference specific React code examples where applicable

### Requirement 20: Styling and UI Component Challenges

**User Story:** As a learner, I want challenges focused on Tailwind CSS and shadcn components, so that I can master modern styling approaches

#### Acceptance Criteria

1. WHERE a challenge is a Styling_Challenge, THE Challenge_File SHALL focus on Tailwind CSS utility classes and responsive design
2. WHERE a challenge is a Styling_Challenge, THE Challenge_File SHALL include challenges on customizing shadcn/ui components
3. THE Styling_Challenge SHALL cover responsive design patterns using Tailwind breakpoints
4. THE Styling_Challenge SHALL include challenges on creating reusable styled components
5. THE Styling_Challenge SHALL cover dark mode implementation with Tailwind
6. THE Styling_Challenge SHALL include challenges on component variants and composition patterns

### Requirement 21: Frontend Development Environment

**User Story:** As a learner, I want a properly configured frontend development environment, so that I can focus on learning React rather than tooling setup

#### Acceptance Criteria

1. THE Frontend_Project SHALL include a .env.example file documenting required environment variables for API endpoints
2. THE Frontend_Project SHALL include ESLint configuration for React and TypeScript
3. THE Frontend_Project SHALL include Prettier configuration for consistent code formatting
4. THE Frontend_Project SHALL include a root README.md explaining frontend setup and how to start learning
5. WHEN running npm install in the frontend directory, THE Frontend_Project SHALL install all dependencies without errors
6. WHEN running npm run dev, THE Frontend_Project SHALL start the Vite dev server and display the local URL

### Requirement 22: Full-Stack Integration Challenges

**User Story:** As a full-stack learner, I want challenges that connect frontend and backend, so that I can practice building complete features

#### Acceptance Criteria

1. THE Challenge_Directory SHALL include challenges requiring both frontend and backend implementation
2. THE Challenge_Directory SHALL include challenges covering API integration from React to Express endpoints
3. THE Challenge_Directory SHALL include challenges covering authentication flow (login UI + backend auth)
4. THE Challenge_Directory SHALL include challenges covering error handling across the full stack
5. THE Challenge_Directory SHALL include challenges covering data fetching patterns and loading states
6. WHERE a challenge spans frontend and backend, THE Challenge_File SHALL clearly indicate which parts belong to each layer
