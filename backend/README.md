# Calafdoon Backend API

Production-ready backend API for the Calafdoon Halal Matrimonial & Referral Platform.

## Tech Stack
- **Runtime**: Node.js (v20+) & TypeScript
- **Framework**: Express.js
- **Database & ORM**: MongoDB Atlas with Prisma ORM
- **Security**: Rate limiting, CORS, reverse-proxy trust

## Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
DATABASE_URL="mongodb+srv://<username>:<password>@cluster0.fspljg5.mongodb.net/calafdoon?retryWrites=true&w=majority"
FRONTEND_URL="http://localhost:3000,http://localhost:3001"
NODE_ENV="production"
```

## Setup & Run
```bash
# Install dependencies
npm install

# Generate Prisma Client
npx prisma generate

# Push Database Schema to MongoDB
npx prisma db push

# Build TypeScript
npm run build

# Start Production Server
npm start
```
