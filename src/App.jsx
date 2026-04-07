import { lazy, Suspense } from 'react'

const HeroCanvas = lazy(() => import('./components/HeroCanvas'))

const stats = [
  { value: '60fps', label: 'Adaptive render target' },
  { value: '24/7', label: 'Real-time scene telemetry' },
  { value: '3.2x', label: 'Faster signal discovery' },
]

const featureCards = [
  {
    id: '01',
    title: 'Signal Mapping',
    text: 'Turn dense telemetry into a living spatial model with layered visual states and instant cross-team clarity.',
  },
  {
    id: '02',
    title: 'Predictive Flow',
    text: 'Surface movement patterns before they become incidents with a rendering pipeline tuned for continuous insight.',
  },
  {
    id: '03',
    title: 'Secure Runtime',
    text: 'Deploy cinematic interfaces with production-grade control, observability, and low-latency interaction loops.',
  },
]

const controlPoints = [
  'Live node orchestration across distributed environments',
  'Glass-panel analytics designed for focus under pressure',
  'Hardware-aware rendering that scales from mobile to retina displays',
]

const timeline = [
  {
    phase: 'Phase 01',
    title: 'Ingest',
    text: 'Stream telemetry, event traces, and product signals into one continuous spatial layer.',
  },
  {
    phase: 'Phase 02',
    title: 'Interpret',
    text: 'Transform raw activity into readable structure with focused visual states and ranking logic.',
  },
  {
    phase: 'Phase 03',
    title: 'React',
    text: 'Ship decisions faster with shared context, low-latency updates, and cinematic feedback loops.',
  },
]

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-obsidian text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.22),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(34,211,238,0.16),_transparent_24%),linear-gradient(180deg,_rgba(15,23,42,0.94),_rgba(15,23,42,1))]" />
      <div className="absolute inset-0 bg-grid bg-[size:72px_72px] opacity-20" />
      <div className="absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-violet/20 blur-3xl" />

      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-cyan shadow-glow backdrop-blur">
              Cyber-Minimalist SaaS
            </span>
            <h1 className="mt-7 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              Architecting the Neural Web
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Experience the next generation of data visualization with our real-time 3D
              engine.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button className="inline-flex min-h-14 items-center justify-center rounded-full border border-cyan/80 bg-cyan/10 px-8 text-sm font-semibold uppercase tracking-[0.22em] text-cyan shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-cyan/15 animate-pulseBorder">
                Launch the Engine
              </button>
              <p className="text-sm text-slate-400">
                Built for teams that need cinematic clarity at product speed.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-panel backdrop-blur-sm"
                >
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-panel backdrop-blur-xl">
              <div className="absolute inset-x-12 top-0 h-24 rounded-full bg-violet/20 blur-3xl" />
              <div className="grid gap-3 lg:grid-rows-[minmax(320px,1fr)_auto]">
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                  <Suspense
                    fallback={
                      <div className="flex h-[360px] items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.12),_transparent_55%)] text-sm uppercase tracking-[0.3em] text-slate-400">
                        Loading scene
                      </div>
                    }
                  >
                    <HeroCanvas />
                  </Suspense>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                  <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10">
                    <img
                      src="https://img.freepik.com/free-vector/abstract-technology-particle-background_52683-25766.jpg"
                      alt="Abstract technology particle background"
                      className="h-48 w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 rounded-full border border-cyan/30 bg-cyan/10 blur-2xl" />
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-12 lg:pb-32">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-panel backdrop-blur-xl">
            <span className="inline-flex rounded-full border border-cyan/20 bg-cyan/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-cyan">
              Platform Layer
            </span>
            <h2 className="mt-6 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              A control surface built for ambient intelligence.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
              The product layer extends the hero aesthetic into an operational narrative:
              luminous data, restrained typography, and panels that feel premium without
              sacrificing speed.
            </p>

            <div className="mt-8 space-y-4">
              {controlPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-4"
                >
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
                  <p className="text-sm leading-7 text-slate-300">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              {featureCards.map((feature) => (
                <article
                  key={feature.id}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 shadow-panel backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan/30"
                >
                  <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan/80">
                    {feature.id}
                  </p>
                  <h3 className="mt-5 text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{feature.text}</p>
                </article>
              ))}
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(139,92,246,0.14),rgba(15,23,42,0.35)_40%,rgba(34,211,238,0.12))] p-7 shadow-panel backdrop-blur-xl">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan/80">
                    Neural Throughput
                  </p>
                  <p className="mt-4 max-w-2xl text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                    Precision visuals, cinematic restraint, and performance-first delivery in
                    one interface system.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:min-w-[18rem]">
                  <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
                    <p className="text-3xl font-semibold text-white">12ms</p>
                    <p className="mt-2 text-sm text-slate-400">Interaction latency target</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
                    <p className="text-3xl font-semibold text-white">99.9%</p>
                    <p className="mt-2 text-sm text-slate-400">Pipeline stability window</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:px-12 lg:pb-36">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-panel backdrop-blur-xl">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-cyan/10 blur-3xl" />
              <span className="relative inline-flex rounded-full border border-violet/20 bg-violet/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-violet">
                Deployment Arc
              </span>
              <h2 className="relative mt-6 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                From raw streams to lucid decisions in three precise moves.
              </h2>
              <p className="relative mt-5 max-w-2xl text-base leading-8 text-slate-300">
                This section keeps the same restrained, futuristic tone while giving the user a
                cleaner mental model of how the platform works and why it feels fast.
              </p>

              <div className="relative mt-10 space-y-4">
                {timeline.map((item) => (
                  <div
                    key={item.phase}
                    className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5"
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.28em] text-cyan/80">
                      {item.phase}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative p-8 sm:p-10">
              <div className="absolute right-0 top-12 h-32 w-32 rounded-full bg-violet/15 blur-3xl" />
              <div className="relative rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.6),rgba(15,23,42,0.9))] p-6">
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan/80">
                  Ready to Deploy
                </p>
                <p className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Neural-grade interfaces for teams shipping at full velocity.
                </p>
                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300">
                  Pair immersive 3D storytelling with practical execution layers, then hand your
                  users a product that feels premium on first contact.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-3xl font-semibold text-white">48h</p>
                    <p className="mt-2 text-sm text-slate-400">Prototype-to-demo sprint</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-3xl font-semibold text-white">A+</p>
                    <p className="mt-2 text-sm text-slate-400">Visual cohesion target</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button className="inline-flex min-h-14 items-center justify-center rounded-full border border-cyan/80 bg-cyan/10 px-8 text-sm font-semibold uppercase tracking-[0.22em] text-cyan shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-cyan/15 animate-pulseBorder">
                    Book a Demo
                  </button>
                  <button className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-8 text-sm font-semibold uppercase tracking-[0.22em] text-white transition duration-300 hover:border-violet/40 hover:bg-violet/10">
                    View Runtime
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
