# MERN Learning System - Backend

A hands-on Express + TypeScript learning project with embedded challenges covering backend development, from junior to senior level.

## What is This?

This is NOT a traditional learning platform. It's a real Express + TypeScript codebase with challenge files embedded in the `challenges/` directory. You'll work through these challenges directly in the code, learning by doing.

## Setup Instructions

### Prerequisites
- Node.js 16.x or higher
- MongoDB installed and running locally
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start MongoDB (if not already running):
```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

4. Start the development server:
```bash
npm run dev
```

The server will start at `http://localhost:3000` with hot-reloading enabled.

## Available Scripts

- `npm run dev` - Start development server with Nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `npm test` - Run all tests
- `npm run test:unit` - Run unit tests only
- `npm run test:property` - Run property-based tests only
- `npm run test:integration` - Run integration tests only
- `npm run validate-challenges` - Validate all challenge files

## Learning Path

All challenges are located in the `challenges/` directory. Start with the README there to see the complete list and recommended order.

### Quick Start
1. Open `challenges/README.md` to see all available challenges
2. Start with challenge 01 (junior level)
3. Work through challenges sequentially
4. Run the server to test your implementations

## Project Structure

```
backend/
├── src/
│   ├── routes/         # Express route handlers
│   ├── middleware/     # Custom middleware
│   ├── controllers/    # Request controllers
│   ├── models/         # Mongoose models
│   ├── utils/          # Utility functions
│   └── server.ts       # Server entry point
├── challenges/         # Learning challenges (START HERE)
├── tests/              # Test files
├── package.json
├── tsconfig.json
└── .env.example
```

## Need Help?

- Check the hints section in each challenge file
- Review the TypeScript types and interfaces
- Run `npm run validate-challenges` to check your work
- Refer to the Express and TypeScript documentation

Happy learning!
