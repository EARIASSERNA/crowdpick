# CrowdPick

CrowdPick is a World Cup 2026 bracket prediction demo. Users can build a 2026-style tournament field, choose knockout winners, compare picks against mock crowd percentages, track how bold their bracket is with an Upset Meter, save their bracket locally, and view a mock leaderboard.

## Why It Was Built

CrowdPick was built for the Handshake x Codex competition as a focused product demo. The goal is to show the core user experience of a social bracket prediction app without adding accounts, databases, real APIs, or deployment complexity too early.

## What It Does

- Models the expanded World Cup 2026 format with 12 groups of 4 teams.
- Lets users pick 1st, 2nd, and 3rd place group finishers.
- Automatically builds a 32-team knockout field from top-two finishers plus 8 best third-place teams.
- Lets users select winners through the Round of 32, Round of 16, Quarterfinals, Semifinals, Final, and Champion.
- Shows mock crowd comparison percentages for each matchup.
- Labels crowd favorites and upset picks.
- Calculates an Upset Meter score from 0 to 100.
- Saves and loads brackets in the browser with localStorage.
- Generates a short copyable bracket summary.
- Includes a mock leaderboard and demo About page.

## Main Features

- World Cup 2026 group-stage selector
- Knockout bracket builder
- Mock crowd comparison percentages
- Crowd Favorite and Upset Pick badges
- Upset Meter with Safe, Balanced, Bold, and Chaos labels
- Local save/load with localStorage
- Copyable bracket summary
- Mock leaderboard demo
- About page with project explanation and future roadmap

## Tech Stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- localStorage for browser-only saves
- Mock data only

## Demo Flow

1. Open the homepage.
2. Start a bracket.
3. Pick group qualifiers.
4. Pick knockout winners.
5. View the Upset Meter.
6. Save the bracket.
7. View the leaderboard.
8. Read the About page.

## How To Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the app:

```text
http://localhost:3000
```

Useful checks:

```bash
npm run lint
npm run build
```

## Pages

- `/` - Homepage
- `/bracket` - Group selector, knockout bracket, crowd comparison, Upset Meter, save/load
- `/leaderboard` - Mock leaderboard and saved bracket preview
- `/about` - Project explanation, feature list, demo guide, and future plans

## Future Improvements

- Real user accounts
- Real-time crowd data
- Private friend leagues
- Live match result scoring
- Persistent database-backed brackets
- Shareable public bracket links

## Notes

This version intentionally uses mock data only. It does not include Supabase, authentication, database logic, real APIs, or deployment-specific setup yet.
