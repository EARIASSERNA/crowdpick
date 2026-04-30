"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const savedBracketKey = "crowdpick-saved-bracket";

const leaderboardRows = [
  {
    rank: 1,
    username: "BracketBoss",
    champion: "Brazil",
    upsetScore: 82,
    totalPoints: 1840,
    label: "Chaos",
  },
  {
    rank: 2,
    username: "PitchVision",
    champion: "Argentina",
    upsetScore: 64,
    totalPoints: 1775,
    label: "Bold",
  },
  {
    rank: 3,
    username: "GoalGrid",
    champion: "France",
    upsetScore: 48,
    totalPoints: 1690,
    label: "Balanced",
  },
  {
    rank: 4,
    username: "ExtraTimeFC",
    champion: "England",
    upsetScore: 42,
    totalPoints: 1625,
    label: "Balanced",
  },
  {
    rank: 5,
    username: "UnderdogMode",
    champion: "Morocco",
    upsetScore: 91,
    totalPoints: 1590,
    label: "Chaos",
  },
  {
    rank: 6,
    username: "CleanSheet",
    champion: "Spain",
    upsetScore: 23,
    totalPoints: 1510,
    label: "Safe",
  },
  {
    rank: 7,
    username: "CounterPress",
    champion: "Portugal",
    upsetScore: 57,
    totalPoints: 1465,
    label: "Bold",
  },
  {
    rank: 8,
    username: "SetPieceLab",
    champion: "Germany",
    upsetScore: 31,
    totalPoints: 1390,
    label: "Balanced",
  },
  {
    rank: 9,
    username: "MatchdayMax",
    champion: "Netherlands",
    upsetScore: 38,
    totalPoints: 1345,
    label: "Balanced",
  },
  {
    rank: 10,
    username: "FinalWhistle",
    champion: "USA",
    upsetScore: 73,
    totalPoints: 1280,
    label: "Bold",
  },
];

const topChampionPicks = [
  ["Brazil", "28%"],
  ["Argentina", "21%"],
  ["France", "17%"],
  ["England", "12%"],
];

const mostPickedUpsets = [
  "Morocco over Spain",
  "Colombia over England",
  "Japan over Germany",
  "USA over Portugal",
];

type SavedBracketPreview = {
  bracketLabel: string;
  champion: string | null;
  summaryStats: {
    totalPicks: number;
  };
  upsetScore: number;
};

export default function LeaderboardPage() {
  const [savedBracket, setSavedBracket] =
    useState<SavedBracketPreview | null>(null);

  useEffect(() => {
    window.setTimeout(() => {
      const savedValue = window.localStorage.getItem(savedBracketKey);

      if (!savedValue) {
        return;
      }

      try {
        setSavedBracket(JSON.parse(savedValue) as SavedBracketPreview);
      } catch {
        setSavedBracket(null);
      }
    }, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#05080f] text-white">
      <section className="relative overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.08)_1px,transparent_1px)] bg-[size:56px_56px]" />
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-emerald-400/15 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <nav className="flex flex-wrap gap-3 text-sm font-semibold text-slate-300">
            <Link href="/" className="transition hover:text-cyan-200">
              Home
            </Link>
            <Link href="/bracket" className="transition hover:text-cyan-200">
              Bracket
            </Link>
            <Link href="/leaderboard" className="text-emerald-200">
              Leaderboard
            </Link>
            <Link href="/about" className="transition hover:text-cyan-200">
              About
            </Link>
          </nav>

          <div className="mt-8 border-b border-slate-700/70 pb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Demo Mode
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              CrowdPick Leaderboard
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              A mock competition view for testing how saved brackets, upset
              scores, and crowd trends could feel later.
            </p>
          </div>

          <div
            className={`mt-6 border p-4 ${
              savedBracket
                ? "border-emerald-300/30 bg-emerald-300/10"
                : "border-slate-700 bg-slate-950/70"
            }`}
          >
            {savedBracket ? (
              <>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                Your Saved Bracket
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-4">
                <div>
                  <p className="text-sm text-slate-300">Champion</p>
                  <p className="mt-1 font-bold">
                    {savedBracket.champion ?? "Undecided"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-300">Upset score</p>
                  <p className="mt-1 font-bold">
                    {savedBracket.upsetScore}/100
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-300">Bracket label</p>
                  <p className="mt-1 font-bold">
                    {savedBracket.bracketLabel}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-300">Total picks made</p>
                  <p className="mt-1 font-bold">
                    {savedBracket.summaryStats.totalPicks}
                  </p>
                </div>
              </div>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Your Saved Bracket
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  No saved bracket yet. Build a bracket, click Save Bracket,
                  then return here to see your demo card.
                </p>
                <Link
                  href="/bracket"
                  className="mt-4 inline-flex h-10 items-center justify-center border border-emerald-300 px-4 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-300 hover:text-slate-950"
                >
                  Start Bracket
                </Link>
              </>
            )}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
            <section className="border border-slate-700 bg-slate-950/75 p-4 shadow-2xl shadow-black/20">
              <h2 className="text-xl font-bold">Mock Leaderboard</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <thead className="border-b border-slate-700 text-xs uppercase tracking-[0.16em] text-slate-400">
                    <tr>
                      <th className="py-3 pr-4">Rank</th>
                      <th className="py-3 pr-4">Username</th>
                      <th className="py-3 pr-4">Champion</th>
                      <th className="py-3 pr-4">Upset Score</th>
                      <th className="py-3 pr-4">Total Points</th>
                      <th className="py-3">Label</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboardRows.map((row) => (
                      <tr key={row.username} className="border-b border-slate-800">
                        <td className="py-4 pr-4 font-bold text-emerald-200">
                          #{row.rank}
                        </td>
                        <td className="py-4 pr-4 font-semibold">
                          {row.username}
                        </td>
                        <td className="py-4 pr-4 text-slate-300">
                          {row.champion}
                        </td>
                        <td className="py-4 pr-4 text-slate-300">
                          {row.upsetScore}/100
                        </td>
                        <td className="py-4 pr-4 text-slate-300">
                          {row.totalPoints}
                        </td>
                        <td className="py-4">
                          <span className="border border-cyan-300/40 px-2 py-1 text-xs font-semibold text-cyan-200">
                            {row.label}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <aside className="grid gap-6">
              <section className="border border-slate-700 bg-slate-950/75 p-4">
                <h2 className="text-xl font-bold">Top Champion Picks</h2>
                <div className="mt-4 grid gap-3">
                  {topChampionPicks.map(([team, percentage]) => (
                    <div
                      key={team}
                      className="flex items-center justify-between border border-slate-800 bg-slate-900/70 px-3 py-2"
                    >
                      <span className="font-semibold">{team}</span>
                      <span className="text-emerald-200">{percentage}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="border border-slate-700 bg-slate-950/75 p-4">
                <h2 className="text-xl font-bold">Most Picked Upsets</h2>
                <div className="mt-4 grid gap-3">
                  {mostPickedUpsets.map((upset) => (
                    <div
                      key={upset}
                      className="border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm font-semibold text-amber-100"
                    >
                      {upset}
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
