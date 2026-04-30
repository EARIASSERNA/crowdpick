import Link from "next/link";

const featurePreviews = [
  "48-team group stage flow",
  "32-team knockout bracket",
  "Crowd pick percentages",
  "Upset Meter and local saves",
];

const demoSteps = [
  "Start a bracket",
  "Pick group qualifiers",
  "Choose knockout winners",
  "Save and compare your bracket",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05080f] text-white">
      <section className="relative px-6 py-8 sm:px-10 lg:px-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.1)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-400/15 to-transparent" />
        <div className="absolute bottom-10 right-6 hidden h-72 w-72 rounded-full border border-emerald-300/25 md:block" />
        <div className="absolute bottom-24 right-20 hidden h-40 w-40 rounded-full border border-cyan-300/20 md:block" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <nav className="flex flex-wrap gap-3 text-sm font-semibold text-slate-300">
            <Link href="/" className="text-emerald-200">
              Home
            </Link>
            <Link href="/bracket" className="transition hover:text-cyan-200">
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

          <div className="grid min-h-[calc(100vh-96px)] items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-4 inline-flex items-center border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-sm font-medium text-emerald-100">
                Built for World Cup 2026
              </div>
              <div className="mb-8 inline-flex items-center border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-sm font-medium text-cyan-100 sm:ml-3">
                Mock demo, no accounts required
              </div>

              <h1 className="text-5xl font-bold leading-tight text-white sm:text-7xl">
                CrowdPick
              </h1>

              <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300 sm:text-2xl">
                Build a 2026 World Cup bracket, compare your picks with mock
                crowd trends, and see how bold your path to the champion really
                is.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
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

            <div className="grid gap-4">
              <section className="border border-slate-700 bg-slate-950/75 p-5 shadow-2xl shadow-black/20">
                <h2 className="text-xl font-bold">Feature Preview</h2>
                <div className="mt-4 grid gap-3">
                  {featurePreviews.map((feature) => (
                    <div
                      key={feature}
                      className="border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm font-semibold"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </section>

              <section className="border border-slate-700 bg-slate-950/75 p-5 shadow-2xl shadow-black/20">
                <h2 className="text-xl font-bold">Demo Guide</h2>
                <div className="mt-4 grid gap-3">
                  {demoSteps.map((step, index) => (
                    <div
                      key={step}
                      className="border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-sm font-semibold text-emerald-100"
                    >
                      Step {index + 1}: {step}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
