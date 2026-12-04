import { skills } from '../data/portfolioData'
import { SectionHeading } from './About.jsx'

export default function Skills() {
  return (
    <section id="habilidades" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="HABILIDADES" gothic="H" index="02" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="group panel p-6 hover:border-grove hover:shadow-glow transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-gold border border-gold/40 px-2 py-1">
                  {skill.icon}
                </span>
                <span className="font-mono text-[10px] text-neutral-600 group-hover:text-grove-light transition-colors">
                  +STAT
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg text-white tracking-wide group-hover:text-grove-light transition-colors">
                {skill.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
