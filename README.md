# FurLove - Dog Walking App

A full-featured dog walking platform connecting dog owners with trusted walkers. Built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Features

### For Dog Owners
- **Find Walkers**: Browse verified dog walkers in your area
- **Dog Profiles**: Manage multiple dogs with detailed profiles
- **Book Walks**: Schedule walks with preferred walkers
- **Real-time Tracking**: Track your dog's walk with live GPS updates
- **Secure Payments**: Stripe integration for safe transactions
- **Reviews & Ratings**: Read and leave reviews for walkers
- **In-app Messaging**: Chat directly with walkers

### For Dog Walkers
- **Flexible Schedule**: Set your own availability and rates
- **Accept Bookings**: Manage incoming walk requests
- **GPS Tracking**: Log walk routes automatically
- **Earnings Dashboard**: Track your income and walk history
- **Build Reputation**: Grow your profile with reviews

### Admin Features
- **User Management**: Overview of all users and walkers
- **Booking Management**: Monitor all platform bookings
- **Analytics Dashboard**: Platform statistics and insights

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **Payments**: Stripe
- **Maps**: Leaflet / React-Leaflet

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

3. Initialize the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## License

MIT
