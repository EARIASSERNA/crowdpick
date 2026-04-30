"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const groups = [
  { name: "Group A", teams: ["Mexico", "South Korea", "South Africa", "Czechia"] },
  { name: "Group B", teams: ["Canada", "Switzerland", "Qatar", "Bosnia-Herzegovina"] },
  { name: "Group C", teams: ["Brazil", "Morocco", "Scotland", "Haiti"] },
  { name: "Group D", teams: ["United States", "Paraguay", "Australia", "Turkiye"] },
  { name: "Group E", teams: ["Germany", "Ecuador", "Ivory Coast", "Curacao"] },
  { name: "Group F", teams: ["Netherlands", "Japan", "Tunisia", "Sweden"] },
  { name: "Group G", teams: ["Belgium", "Iran", "Egypt", "New Zealand"] },
  { name: "Group H", teams: ["Spain", "Uruguay", "Saudi Arabia", "Cape Verde"] },
  { name: "Group I", teams: ["France", "Senegal", "Norway", "Iraq"] },
  { name: "Group J", teams: ["Argentina", "Algeria", "Austria", "Jordan"] },
  { name: "Group K", teams: ["Portugal", "Colombia", "Uzbekistan", "Jamaica"] },
  { name: "Group L", teams: ["England", "Croatia", "Ghana", "Panama"] },
];

const roundNames = [
  "Round of 32",
  "Round of 16",
  "Quarterfinals",
  "Semifinals",
  "Final",
] as const;

const savedBracketKey = "crowdpick-saved-bracket";

const mockCrowdStrength: Record<string, number> = {
  Argentina: 86,
  Brazil: 88,
  France: 84,
  England: 80,
  Spain: 78,
  Portugal: 77,
  Germany: 76,
  Netherlands: 74,
  Italy: 72,
  Belgium: 69,
  Croatia: 68,
  Uruguay: 66,
  Colombia: 64,
  USA: 62,
  Mexico: 61,
  Morocco: 60,
  Japan: 58,
  Senegal: 56,
  Switzerland: 55,
  Denmark: 54,
  Poland: 52,
  "South Korea": 51,
  Serbia: 49,
  Canada: 48,
  Ecuador: 47,
  Australia: 46,
  Nigeria: 45,
  Cameroon: 44,
  Ghana: 43,
  Scotland: 42,
  Chile: 41,
  Peru: 40,
  Iran: 39,
  Norway: 38,
  "Ivory Coast": 37,
  Egypt: 36,
  Austria: 35,
  Tunisia: 34,
  Panama: 33,
  "Costa Rica": 32,
  Jamaica: 31,
  Paraguay: 30,
  "South Africa": 29,
  Qatar: 28,
  "New Zealand": 27,
  Wales: 26,
  "Saudi Arabia": 25,
  Honduras: 24,
};

type GroupPick = {
  first: string;
  second: string;
  third: string;
};

type RoundSelections = string[][];

type PickTier = "safe" | "balanced" | "upset";

type PickDetails = {
  isUpset: boolean;
  percentage: number;
  team: string;
  tier: PickTier;
};

type UpsetMeterData = {
  balancedPicks: number;
  label: string;
  safePicks: number;
  score: number;
  upsetPicks: number;
};

type SavedBracket = {
  bracketLabel: string;
  champion: string | null;
  groupPicks: GroupPick[];
  savedAt: string;
  selections: RoundSelections;
  bestThirdTeams: string[];
  summaryStats: {
    totalPicks: number;
    upsetPicks: number;
    safePicks: number;
    balancedPicks: number;
  };
  upsetScore: number;
};

function createEmptyGroupPicks(): GroupPick[] {
  return groups.map(() => ({ first: "", second: "", third: "" }));
}

function createEmptySelections(): RoundSelections {
  return [[], [], [], [], []];
}

function makeMatchups(roundTeams: Array<string | null>) {
  const matchups: Array<[string | null, string | null]> = [];

  for (let index = 0; index < roundTeams.length; index += 2) {
    matchups.push([roundTeams[index] ?? null, roundTeams[index + 1] ?? null]);
  }

  return matchups;
}

const bracketGridRows = 64;
const bracketRowHeight = 72;
const bracketCardRowSpan = 4;

function getMatchupGridRow(roundIndex: number, matchupIndex: number) {
  const rowsPerMatchup = bracketCardRowSpan * 2 ** roundIndex;
  const centerOffset = (rowsPerMatchup - bracketCardRowSpan) / 2;

  return `${matchupIndex * rowsPerMatchup + centerOffset + 1} / span ${bracketCardRowSpan}`;
}

function getCrowdPercentage(team: string | null, opponent: string | null) {
  if (!team || !opponent) {
    return null;
  }

  const teamStrength = mockCrowdStrength[team] ?? 50;
  const opponentStrength = mockCrowdStrength[opponent] ?? 50;

  return Math.round((teamStrength / (teamStrength + opponentStrength)) * 100);
}

function getPickDetails(
  team: string,
  teamOne: string | null,
  teamTwo: string | null,
): PickDetails {
  const opponent = team === teamOne ? teamTwo : teamOne;
  const percentage = getCrowdPercentage(team, opponent);
  const opponentPercentage = getCrowdPercentage(opponent, team);
  const pickPercentage = percentage ?? 0;

  return {
    isUpset:
      percentage !== null &&
      opponentPercentage !== null &&
      percentage < opponentPercentage,
    percentage: pickPercentage,
    team,
    tier: getPickTier(pickPercentage),
  };
}

function getPickTier(percentage: number): PickTier {
  if (percentage >= 70) {
    return "safe";
  }

  if (percentage >= 40) {
    return "balanced";
  }

  return "upset";
}

function getUpsetMeterLabel(score: number) {
  if (score <= 25) {
    return "Safe Bracket";
  }

  if (score <= 50) {
    return "Balanced Bracket";
  }

  if (score <= 75) {
    return "Bold Bracket";
  }

  return "Chaos Bracket";
}

function calculateUpsetMeter(picks: PickDetails[]): UpsetMeterData {
  const safePicks = picks.filter((pick) => pick.tier === "safe").length;
  const balancedPicks = picks.filter((pick) => pick.tier === "balanced").length;
  const upsetPicks = picks.filter((pick) => pick.tier === "upset").length;

  if (picks.length === 0) {
    return {
      balancedPicks,
      label: "Safe Bracket",
      safePicks,
      score: 0,
      upsetPicks,
    };
  }

  const totalPoints = picks.reduce((total, pick) => {
    // Lower crowd support means a bolder pick, so each pick earns points from
    // the inverse of its crowd percentage with a small bonus for true longshots.
    const inverseCrowdSupport = 100 - pick.percentage;
    const tierBonus = pick.tier === "upset" ? 20 : pick.tier === "balanced" ? 8 : 0;

    return total + Math.min(100, inverseCrowdSupport + tierBonus);
  }, 0);
  const score = Math.round(totalPoints / picks.length);

  return {
    balancedPicks,
    label: getUpsetMeterLabel(score),
    safePicks,
    score,
    upsetPicks,
  };
}

function UpsetMeter({ meter }: { meter: UpsetMeterData }) {
  return (
    <div className="mt-4 border border-slate-700 bg-slate-950/75 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
            Upset Meter
          </p>
          <h3 className="mt-2 text-2xl font-bold">{meter.label}</h3>
        </div>
        <p className="text-4xl font-bold text-white">{meter.score}</p>
      </div>

      <div className="mt-4 h-3 overflow-hidden bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-emerald-300 via-amber-300 to-rose-400 transition-all"
          style={{ width: `${meter.score}%` }}
        />
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-300">
        Your bracket is {meter.label.toLowerCase()} because you picked{" "}
        {meter.upsetPicks} underdogs.
      </p>

      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
        <div className="border border-slate-800 bg-slate-900/70 p-3">
          <p className="text-slate-400">Safe picks</p>
          <p className="mt-1 text-xl font-bold">{meter.safePicks}</p>
        </div>
        <div className="border border-slate-800 bg-slate-900/70 p-3">
          <p className="text-slate-400">Balanced picks</p>
          <p className="mt-1 text-xl font-bold">{meter.balancedPicks}</p>
        </div>
        <div className="border border-slate-800 bg-slate-900/70 p-3">
          <p className="text-slate-400">Upset picks</p>
          <p className="mt-1 text-xl font-bold text-amber-200">
            {meter.upsetPicks}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BracketPage() {
  const [groupPicks, setGroupPicks] = useState<GroupPick[]>(
    createEmptyGroupPicks,
  );
  const [bestThirdTeams, setBestThirdTeams] = useState<string[]>([]);
  const [selections, setSelections] = useState<RoundSelections>(
    createEmptySelections,
  );
  const [saveMessage, setSaveMessage] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  const automaticQualifiers = useMemo(
    () =>
      groupPicks.flatMap((pick) => [pick.first, pick.second].filter(Boolean)),
    [groupPicks],
  );
  const thirdPlaceTeams = useMemo(
    () => groupPicks.map((pick) => pick.third).filter(Boolean),
    [groupPicks],
  );
  const knockoutTeamCount = automaticQualifiers.length + bestThirdTeams.length;
  const bracketIsReady = knockoutTeamCount === 32;
  const knockoutTeams = useMemo(
    () =>
      bracketIsReady
        ? [...automaticQualifiers, ...bestThirdTeams]
        : Array<string | null>(32).fill(null),
    [automaticQualifiers, bestThirdTeams, bracketIsReady],
  );

  const rounds = useMemo(() => {
    const builtRounds: Array<Array<[string | null, string | null]>> = [];
    let currentTeams: Array<string | null> = knockoutTeams;

    roundNames.forEach((_, roundIndex) => {
      const matchups = makeMatchups(currentTeams);
      builtRounds.push(matchups);
      currentTeams = matchups.map(
        (_, matchupIndex) => selections[roundIndex][matchupIndex] ?? null,
      );
    });

    return builtRounds;
  }, [knockoutTeams, selections]);

  const champion = selections[4][0];
  const selectedPickDetails = useMemo(
    () =>
      selections.flatMap((roundSelections, roundIndex) =>
        roundSelections.flatMap((selectedTeam, matchupIndex) => {
          if (!selectedTeam) {
            return [];
          }

          const [teamOne, teamTwo] = rounds[roundIndex][matchupIndex] ?? [
            null,
            null,
          ];

          return [getPickDetails(selectedTeam, teamOne, teamTwo)];
        }),
      ),
    [rounds, selections],
  );
  const upsetPickCount = selectedPickDetails.filter(
    (pick) => pick.isUpset,
  ).length;
  const mostPopularPick = selectedPickDetails.reduce<
    (typeof selectedPickDetails)[number] | null
  >(
    (currentBest, pick) =>
      !currentBest || pick.percentage > currentBest.percentage
        ? pick
        : currentBest,
    null,
  );
  const mostUniquePick = selectedPickDetails.reduce<
    (typeof selectedPickDetails)[number] | null
  >(
    (currentBest, pick) =>
      !currentBest || pick.percentage < currentBest.percentage
        ? pick
        : currentBest,
    null,
  );
  const upsetMeterData = useMemo(
    () => calculateUpsetMeter(selectedPickDetails),
    [selectedPickDetails],
  );
  const bracketSummaryText = `My CrowdPick champion is ${
    champion ?? "undecided"
  }. Upset Score: ${upsetMeterData.score}/100 - ${upsetMeterData.label}. I made ${
    upsetMeterData.upsetPicks
  } upset picks.`;

  useEffect(() => {
    window.setTimeout(() => {
      const savedBracket = window.localStorage.getItem(savedBracketKey);

      if (!savedBracket) {
        return;
      }

      try {
        const parsedBracket = JSON.parse(savedBracket) as SavedBracket;
        setGroupPicks(parsedBracket.groupPicks);
        setBestThirdTeams(parsedBracket.bestThirdTeams);
        setSelections(parsedBracket.selections);
        setSaveMessage("Saved bracket loaded.");
      } catch {
        setSaveMessage("Saved bracket could not be loaded.");
      }
    }, 0);
  }, []);

  function updateGroupPick(
    groupIndex: number,
    field: keyof GroupPick,
    team: string,
  ) {
    setGroupPicks((currentPicks) =>
      currentPicks.map((pick, index) => {
        if (index !== groupIndex) {
          return pick;
        }

        const nextPick = { ...pick, [field]: team };

        if (team && field !== "first" && nextPick.first === team) {
          nextPick.first = "";
        }

        if (team && field !== "second" && nextPick.second === team) {
          nextPick.second = "";
        }

        if (team && field !== "third" && nextPick.third === team) {
          nextPick.third = "";
        }

        return nextPick;
      }),
    );

    setBestThirdTeams([]);
    setSelections(createEmptySelections());
  }

  function toggleBestThirdTeam(team: string) {
    setBestThirdTeams((currentTeams) => {
      if (currentTeams.includes(team)) {
        return currentTeams.filter((selectedTeam) => selectedTeam !== team);
      }

      if (currentTeams.length >= 8) {
        return currentTeams;
      }

      return [...currentTeams, team];
    });

    setSelections(createEmptySelections());
  }

  function selectWinner(
    roundIndex: number,
    matchupIndex: number,
    team: string | null,
  ) {
    if (!team || !bracketIsReady) {
      return;
    }

    setSelections((currentSelections) =>
      currentSelections.map((roundSelections, index) => {
        if (index < roundIndex) {
          return roundSelections;
        }

        if (index === roundIndex) {
          const nextRoundSelections = [...roundSelections];
          nextRoundSelections[matchupIndex] = team;
          return nextRoundSelections;
        }

        return [];
      }),
    );
  }

  function resetGroupsAndBracket() {
    setGroupPicks(createEmptyGroupPicks());
    setBestThirdTeams([]);
    setSelections(createEmptySelections());
  }

  function resetBracket() {
    setSelections(createEmptySelections());
  }

  function saveBracket() {
    const savedBracket: SavedBracket = {
      bestThirdTeams,
      bracketLabel: upsetMeterData.label,
      champion: champion ?? null,
      groupPicks,
      savedAt: new Date().toISOString(),
      selections,
      summaryStats: {
        balancedPicks: upsetMeterData.balancedPicks,
        safePicks: upsetMeterData.safePicks,
        totalPicks: selectedPickDetails.length,
        upsetPicks: upsetMeterData.upsetPicks,
      },
      upsetScore: upsetMeterData.score,
    };

    window.localStorage.setItem(savedBracketKey, JSON.stringify(savedBracket));
    setSaveMessage("Bracket saved in this browser.");
  }

  function clearSavedBracket() {
    window.localStorage.removeItem(savedBracketKey);
    setSaveMessage("Saved bracket cleared.");
  }

  async function copySummary() {
    try {
      await window.navigator.clipboard.writeText(bracketSummaryText);
      setCopyMessage("Summary copied.");
    } catch {
      setCopyMessage("Summary could not be copied.");
    }
  }

  return (
    <main className="min-h-screen bg-[#05080f] text-white">
      <section className="relative overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.08)_1px,transparent_1px)] bg-[size:56px_56px]" />
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-emerald-400/15 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 border-b border-slate-700/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <nav className="flex flex-wrap gap-3 text-sm font-semibold text-slate-300">
                <Link href="/" className="transition hover:text-cyan-200">
                  Home
                </Link>
                <Link href="/bracket" className="text-emerald-200">
                  Bracket
                </Link>
                <Link
                  href="/leaderboard"
                  className="transition hover:text-cyan-200"
                >
                  Leaderboard
                </Link>
                <Link href="/about" className="transition hover:text-cyan-200">
                  About
                </Link>
              </nav>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                CrowdPick Bracket
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Build a 2026-style knockout field from 12 groups, then pick
                winners through the final.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={resetGroupsAndBracket}
                className="h-11 border border-slate-500 px-4 text-sm font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-200"
              >
                Reset Groups
              </button>
              <button
                type="button"
                onClick={resetBracket}
                className="h-11 border border-slate-500 px-4 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
              >
                Reset Bracket
              </button>
            </div>
          </div>

          <section className="mt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold">Group Stage Selector</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  Pick 1st, 2nd, and optional 3rd place for each group. Then
                  choose 8 third-place teams to complete the knockout field.
                </p>
              </div>
              <div className="border border-emerald-300/30 bg-emerald-300/10 px-4 py-3">
                <p className="text-sm font-semibold text-emerald-100">
                  {knockoutTeamCount} of 32 knockout teams selected
                </p>
              </div>
            </div>

            {!bracketIsReady ? (
              <div className="mt-4 border border-amber-300/35 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
                Select all 24 automatic qualifiers and exactly 8 best
                third-place teams to unlock the knockout bracket. Start by
                choosing 1st and 2nd place in each group, then pick your best
                eight third-place teams.
              </div>
            ) : null}

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {groups.map((group, groupIndex) => {
                const pick = groupPicks[groupIndex];

                return (
                  <div
                    key={group.name}
                    className="border border-slate-700 bg-slate-950/80 p-4 shadow-lg shadow-black/20"
                  >
                    <h3 className="text-lg font-bold text-white">
                      {group.name}
                    </h3>
                    <div className="mt-4 grid gap-3">
                      {(["first", "second", "third"] as const).map((field) => {
                        const label =
                          field === "first"
                            ? "1st place"
                            : field === "second"
                              ? "2nd place"
                              : "3rd place";

                        return (
                          <label key={field} className="grid gap-1">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                              {label}
                            </span>
                            <select
                              value={pick[field]}
                              onChange={(event) =>
                                updateGroupPick(
                                  groupIndex,
                                  field,
                                  event.target.value,
                                )
                              }
                              className="h-10 border border-slate-700 bg-slate-900 px-3 text-sm font-semibold text-white outline-none transition focus:border-emerald-300"
                            >
                              <option value="">Choose team</option>
                              {group.teams.map((team) => {
                                const teamIsUsed =
                                  pick.first === team ||
                                  pick.second === team ||
                                  pick.third === team;
                                const selectedInThisField = pick[field] === team;

                                return (
                                  <option
                                    key={team}
                                    value={team}
                                    disabled={
                                      teamIsUsed && !selectedInThisField
                                    }
                                  >
                                    {team}
                                  </option>
                                );
                              })}
                            </select>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 border border-slate-700 bg-slate-950/70 p-4">
              <h3 className="text-lg font-bold">Best Third-Place Qualifiers</h3>
              <p className="mt-2 text-sm text-slate-300">
                {bestThirdTeams.length} of 8 selected
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {thirdPlaceTeams.length > 0 ? (
                  thirdPlaceTeams.map((team) => {
                    const isSelected = bestThirdTeams.includes(team);
                    const isDisabled =
                      !isSelected && bestThirdTeams.length >= 8;

                    return (
                      <button
                        key={team}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => toggleBestThirdTeam(team)}
                        className={`border px-3 py-2 text-sm font-semibold transition ${
                          isSelected
                            ? "border-emerald-300 bg-emerald-300 text-slate-950"
                            : isDisabled
                              ? "cursor-not-allowed border-slate-800 text-slate-600"
                              : "border-slate-600 text-white hover:border-cyan-300 hover:text-cyan-200"
                        }`}
                      >
                        {team}
                      </button>
                    );
                  })
                ) : (
                  <p className="text-sm text-slate-500">
                    Add 3rd-place teams above to choose the best eight.
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="mt-12 space-y-5">
            <div className="border border-emerald-300/25 bg-emerald-300/10 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                Champion
              </p>
              <p className="mt-2 text-2xl font-bold text-white">
                {champion ?? "Make picks to crown a champion"}
              </p>
            </div>

            <div className="grid gap-3 border border-slate-700 bg-slate-950/75 p-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Total Picks
                </p>
                <p className="mt-2 text-2xl font-bold">
                  {selectedPickDetails.length}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Upset Picks
                </p>
                <p className="mt-2 text-2xl font-bold text-amber-200">
                  {upsetPickCount}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Most Popular
                </p>
                <p className="mt-2 truncate text-lg font-bold">
                  {mostPopularPick
                    ? `${mostPopularPick.team} (${mostPopularPick.percentage}%)`
                    : "None yet"}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Most Unique
                </p>
                <p className="mt-2 truncate text-lg font-bold">
                  {mostUniquePick
                    ? `${mostUniquePick.team} (${mostUniquePick.percentage}%)`
                    : "None yet"}
                </p>
              </div>
            </div>

            <UpsetMeter meter={upsetMeterData} />

            <div className="grid gap-4 border border-slate-700 bg-slate-950/75 p-4 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
                  Bracket Summary
                </p>
                <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-5">
                  <div>
                    <p className="text-slate-400">Champion pick</p>
                    <p className="mt-1 font-bold">{champion ?? "Undecided"}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Upset score</p>
                    <p className="mt-1 font-bold">
                      {upsetMeterData.score}/100
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Bracket label</p>
                    <p className="mt-1 font-bold">{upsetMeterData.label}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Total picks</p>
                    <p className="mt-1 font-bold">
                      {selectedPickDetails.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Upset picks</p>
                    <p className="mt-1 font-bold text-amber-200">
                      {upsetMeterData.upsetPicks}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {bracketSummaryText}
                </p>
                {saveMessage ? (
                  <p className="mt-3 text-sm font-semibold text-emerald-200">
                    {saveMessage}
                  </p>
                ) : null}
                {copyMessage ? (
                  <p className="mt-3 text-sm font-semibold text-cyan-200">
                    {copyMessage}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <button
                  type="button"
                  onClick={saveBracket}
                  className="h-11 border border-emerald-300 bg-emerald-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200"
                >
                  Save Bracket
                </button>
                <button
                  type="button"
                  onClick={copySummary}
                  className="h-11 border border-cyan-300/60 px-4 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:text-white"
                >
                  Copy Summary
                </button>
                <button
                  type="button"
                  onClick={clearSavedBracket}
                  className="h-11 border border-slate-500 px-4 text-sm font-semibold text-white transition hover:border-amber-300 hover:text-amber-100"
                >
                  Clear Saved Bracket
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="border border-cyan-300/40 px-2 py-1 text-cyan-200">
                Crowd Favorite
              </span>
              <span className="border border-amber-300/50 bg-amber-300/10 px-2 py-1 text-amber-100">
                Upset Pick
              </span>
            </div>

            <div className="mt-10 border border-slate-700/80 bg-slate-950/45 p-4 shadow-2xl shadow-black/20 sm:p-5 lg:mt-12">
              <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold">Knockout Bracket</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Scroll sideways to view every round.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto overflow-y-hidden pb-5">
                <div className="grid min-w-[1810px] grid-cols-[repeat(6,250px)] gap-7 pr-4">
                {rounds.map((round, roundIndex) => (
                  <section key={roundNames[roundIndex]}>
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                      {roundNames[roundIndex]}
                    </h2>

                    <div
                      className="grid"
                      style={{
                        gridTemplateRows: `repeat(${bracketGridRows}, ${bracketRowHeight}px)`,
                        minHeight: `${bracketGridRows * bracketRowHeight}px`,
                      }}
                    >
                      {round.map(([teamOne, teamTwo], matchupIndex) => {
                        const selectedTeam =
                          selections[roundIndex][matchupIndex] ?? null;
                        const selectedDetails = selectedTeam
                          ? getPickDetails(selectedTeam, teamOne, teamTwo)
                          : null;

                        return (
                          <div
                            key={`${roundNames[roundIndex]}-${matchupIndex}`}
                            className="flex min-h-[200px] flex-col self-center border border-slate-700 bg-slate-950/85 p-3 shadow-lg shadow-black/20"
                            style={{
                              gridRow: getMatchupGridRow(
                                roundIndex,
                                matchupIndex,
                              ),
                            }}
                          >
                            <p className="mb-2 h-4 text-xs font-medium text-slate-400">
                              Match {matchupIndex + 1}
                            </p>

                            {[teamOne, teamTwo].map((team, teamIndex) => {
                              const isSelected = team === selectedTeam;
                              const opponent = teamIndex === 0 ? teamTwo : teamOne;
                              const percentage = getCrowdPercentage(
                                team,
                                opponent,
                              );
                              const opponentPercentage = getCrowdPercentage(
                                opponent,
                                team,
                              );
                              const isCrowdFavorite =
                                percentage !== null &&
                                opponentPercentage !== null &&
                                percentage > opponentPercentage;

                              return (
                                <button
                                  key={`${team ?? "TBD"}-${teamIndex}`}
                                  type="button"
                                  disabled={!team || !bracketIsReady}
                                  onClick={() =>
                                    selectWinner(roundIndex, matchupIndex, team)
                                  }
                                  className={`mb-2 flex min-h-10 w-full items-center justify-between gap-2 border px-3 py-1 text-left text-sm font-semibold transition last:mb-0 ${
                                    isSelected
                                      ? "border-emerald-300 bg-emerald-300 text-slate-950"
                                      : team && bracketIsReady
                                        ? "border-slate-700 bg-slate-900 text-white hover:border-cyan-300 hover:text-cyan-100"
                                      : "cursor-not-allowed border-slate-800 bg-slate-950 text-slate-600"
                                  }`}
                                >
                                  <span className="truncate">
                                    {team ?? "TBD"}
                                  </span>
                                  {percentage !== null ? (
                                    <span className="flex shrink-0 items-center gap-1 text-xs">
                                      <span>{percentage}%</span>
                                      {isCrowdFavorite ? (
                                        <span
                                          className={`hidden border px-1.5 py-0.5 sm:inline ${
                                            isSelected
                                              ? "border-slate-950/40"
                                              : "border-cyan-300/40 text-cyan-200"
                                          }`}
                                        >
                                          Crowd Favorite
                                        </span>
                                      ) : null}
                                    </span>
                                  ) : null}
                                </button>
                              );
                            })}

                            {selectedDetails ? (
                              <div className="mt-1 border-t border-slate-800 pt-2">
                                <p className="text-xs text-slate-300">
                                  You picked {selectedDetails.team}.{" "}
                                  {selectedDetails.percentage}% of fans agree.
                                </p>
                                {selectedDetails.isUpset ? (
                                  <span className="mt-2 inline-flex border border-amber-300/50 bg-amber-300/10 px-2 py-1 text-xs font-semibold text-amber-100">
                                    Upset Pick
                                  </span>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}

                <section>
                  <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
                    Champion
                  </h2>
                  <div
                    className="grid"
                    style={{
                      gridTemplateRows: `repeat(${bracketGridRows}, ${bracketRowHeight}px)`,
                      minHeight: `${bracketGridRows * bracketRowHeight}px`,
                    }}
                  >
                    <div
                      className="flex min-h-[200px] w-full flex-col justify-center self-center border border-emerald-300/40 bg-slate-950/85 p-4 shadow-lg shadow-black/20"
                      style={{ gridRow: getMatchupGridRow(4, 0) }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                        Winner
                      </p>
                      <p className="mt-3 truncate text-xl font-bold">
                        {champion ?? "TBD"}
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
