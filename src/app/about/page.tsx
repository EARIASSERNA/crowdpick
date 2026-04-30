import Link from "next/link";

const features = [
  "World Cup 2026 group-stage selector",
  "Knockout bracket builder",
  "Crowd comparison percentages",
  "Upset Meter",
  "Save/load bracket locally",
  "Leaderboard demo",
];

const futureImprovements = [
  "Real user accounts",
  "Real-time crowd data",
  "Private friend leagues",
  "Live match result scoring",
];

const demoSteps = [
  "Start a bracket",
  "Pick group qualifiers",
  "Choose knockout winners",
  "Save and compare your bracket",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#05080f] text-white">
      <section className="relative overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.08)_1px,transparent_1px)] bg-[size:56px_56px]" />
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-emerald-400/15 to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <nav className="flex flex-wrap gap-3 text-sm font-semibold text-slate-300">
            <Link href="/" className="transition hover:text-cyan-200">
              Home
            </Link>
            <Link href="/bracket" className="transition hover:text-cyan-200">
              Bracket
            </Link>
            <Link href="/leaderboard" className="transition hover:text-cyan-200">
              Leaderboard
            </Link>
            <Link href="/about" className="text-emerald-200">
              About
            </Link>
          </nav>

          <div className="mt-8 border-b border-slate-700/70 pb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              About CrowdPick
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              A World Cup 2026 bracket demo built for bold picks.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              CrowdPick is a bracket prediction website for the expanded 2026
              World Cup. It was built as a competition demo to show how fans
              could create a tournament path, compare picks against crowd
              sentiment, and see whether their bracket is safe or chaotic.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="border border-slate-700 bg-slate-950/75 p-5">
              <h2 className="text-xl font-bold">Why it connects to 2026</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                The 2026 World Cup introduces a larger 48-team group stage,
                which feeds a 32-team knockout bracket. CrowdPick models that
                flow with mock data today, leaving room for real users and live
                data later.
              </p>
            </section>

            <section className="border border-slate-700 bg-slate-950/75 p-5">
              <h2 className="text-xl font-bold">Demo Guide</h2>
              <div className="mt-4 grid gap-3">
                {demoSteps.map((step, index) => (
                  <div
                    key={step}
                    className="border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm font-semibold"
                  >
                    Step {index + 1}: {step}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="border border-slate-700 bg-slate-950/75 p-5">
              <h2 className="text-xl font-bold">Main Features</h2>
              <div className="mt-4 grid gap-3">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-sm font-semibold text-emerald-100"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </section>

            <section className="border border-slate-700 bg-slate-950/75 p-5">
              <h2 className="text-xl font-bold">Future Improvements</h2>
              <div className="mt-4 grid gap-3">
                {futureImprovements.map((item) => (
                  <div
                    key={item}
                    className="border border-cyan-300/25 bg-cyan-300/10 px-3 py-2 text-sm font-semibold text-cyan-100"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/bracket"
              className="inline-flex h-12 items-center justify-center border border-emerald-300 bg-emerald-300 px-6 text-base font-semibold text-slate-950 transition hover:bg-emerald-200"
            >
              Start Bracket
            </Link>
            <Link
              href="/leaderboard"
              className="inline-flex h-12 items-center justify-center border border-slate-500 px-6 text-base font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              View Demo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
