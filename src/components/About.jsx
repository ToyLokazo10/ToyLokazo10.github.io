import { about, terminal } from '../data/portfolioData'

export default function About() {
  return (
    <section id="sobre-mi" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="SOBRE MÍ" gothic="S" index="01" />

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-neutral-400 leading-relaxed text-lg mb-5">
                {p}
              </p>
            ))}
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 font-mono text-sm text-grove-light hover:text-gold transition-colors"
            >
              Ver cómo se aplica en mis juegos →
            </a>
          </div>

          {/* Right: terminal */}
          <div className="panel border-grove/40 shadow-gta overflow-hidden">
            <div className="flex items-center gap-2 border-b border-neutral-800 bg-neutral-950 px-4 py-2.5">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-grove-light/80" />
              <span className="ml-2 font-mono text-xs text-neutral-500">
                {terminal.user}@{terminal.host}: {terminal.path}
              </span>
            </div>

            <div className="p-4 font-mono text-sm space-y-2.5 min-h-[240px]">
              {terminal.lines.map((line, i) => (
                <div key={i}>
                  <div className="text-grove-light">
                    <span className="text-gold">$</span> {line.cmd}
                  </div>
                  <div className="text-neutral-300 pl-4">{line.out}</div>
                </div>
              ))}
              <div className="text-grove-light">
                <span className="text-gold">$</span>{' '}
                <span className="animate-blink text-grove-light">▊</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionHeading({ title, gothic, index }) {
  return (
    <div className="flex items-end gap-4">
      <span className="font-gothic text-4xl text-gold leading-none select-none">{gothic}</span>
      <h2 className="font-display text-4xl sm:text-5xl text-white title-shadow tracking-wide">
        {title}
      </h2>
      <span className="font-mono text-xs text-neutral-600 ml-auto hidden sm:block">{index}</span>
    </div>
  )
}
