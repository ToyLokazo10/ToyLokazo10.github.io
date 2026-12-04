import { identity, projects, featuredProjectId } from '../data/portfolioData'
import ProjectImage from './ProjectImage.jsx'

export default function Hero({ animated, onToggle }) {
  const featured = projects.find((p) => p.id === featuredProjectId) || projects[0]

  return (
    <section id="inicio" className="relative min-h-screen pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          {/* Left */}
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-grove-light border border-grove/40 bg-grove/10 px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-grove-light opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-grove-light" />
              </span>
              {identity.availability.label} · {identity.availability.detail}
            </span>

            <h1 className="mt-6 font-display text-6xl sm:text-7xl lg:text-8xl leading-none text-white title-shadow">
              {identity.alias}
            </h1>
            <p className="mt-4 font-sans text-2xl sm:text-3xl tracking-[0.2em] text-neutral-300">
              {identity.name}
            </p>
            <p className="mt-1 font-mono text-sm text-gold tracking-widest">{identity.role}</p>

            <p className="mt-6 max-w-xl text-neutral-400 leading-relaxed">{identity.bio}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 border border-grove bg-grove text-white font-display text-sm tracking-widest px-5 py-3 shadow-gta hover:bg-grove-light hover:border-grove-light transition-colors"
              >
                EXPLORAR PROYECTOS ↓
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 border border-neutral-700 text-neutral-200 font-display text-sm tracking-widest px-5 py-3 shadow-gta hover:border-gold hover:text-gold transition-colors"
              >
                CONTACTAR ↗
              </a>
              <button
                onClick={onToggle}
                className="inline-flex items-center gap-2 border border-neutral-700 text-neutral-400 font-mono text-xs uppercase tracking-widest px-4 py-3 hover:border-grove-light hover:text-grove-light transition-colors"
              >
                <span
                  className={`inline-block h-2.5 w-2.5 ${animated ? 'bg-grove-light' : 'bg-neutral-600'}`}
                />
                Fondo animado {animated ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="mt-10 flex gap-8">
              {identity.stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-gold pl-3">
                  <div className="font-display text-3xl text-white leading-none">{stat.value}</div>
                  <div className="mt-1 font-mono text-[10px] tracking-widest text-neutral-500 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: featured card */}
          <div>
            <div className="panel-grove shadow-gta animate-float">
              <div className="flex items-center justify-between border-b border-grove/30 px-4 py-3">
                <span className="flex items-center gap-2 font-mono text-xs text-gold tracking-widest">
                  <span className="inline-block h-2 w-2 bg-gold" />
                  En desarrollo
                </span>
                <span className="font-mono text-[10px] text-neutral-500">MISIÓN 001</span>
              </div>

              <div className="p-4">
                <h3 className="font-display text-4xl text-white title-shadow">{featured.title}</h3>
                <p className="mt-1 font-mono text-xs text-grove-light tracking-widest">
                  {featured.tagline}
                </p>

                <ProjectImage project={featured} className="mt-4 h-56 md:h-64 w-full" />

                <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                  {featured.short}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <span key={tag} className="tag text-grove-light border-grove/40">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
