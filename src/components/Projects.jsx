import { useState } from 'react'
import { projects, projectCategories } from '../data/portfolioData'
import { SectionHeading } from './About.jsx'
import ProjectImage from './ProjectImage.jsx'
import ProjectModal from './ProjectModal.jsx'

export default function Projects() {
  const [active, setActive] = useState('todo')
  const [selected, setSelected] = useState(null)

  const filtered =
    active === 'todo' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="proyectos" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="PROYECTOS" gothic="P" index="03" />

        <div className="mt-10 flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`font-mono text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
                active === cat.id
                  ? 'bg-grove border-grove text-white'
                  : 'border-neutral-700 text-neutral-400 hover:border-grove-light hover:text-grove-light'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group panel hover:border-grove transition-colors flex flex-col"
            >
              <ProjectImage project={project} className="h-44 w-full" />
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-neutral-500">
                  <span className="text-gold">{project.year}</span>
                  <span>·</span>
                  <span className="text-grove-light">{project.engine}</span>
                </div>
                <h3 className="mt-2 font-display text-xl text-white group-hover:text-grove-light transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-500 leading-relaxed flex-1">
                  {project.short}
                </p>
                <button
                  onClick={() => setSelected(project)}
                  className="mt-4 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-grove-light hover:text-gold transition-colors self-start"
                >
                  Ver proyecto <span>+</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
