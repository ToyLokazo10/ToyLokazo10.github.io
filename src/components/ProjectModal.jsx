import { useEffect } from 'react'
import ProjectImage from './ProjectImage.jsx'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="panel-grove shadow-gta w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-grove/30 bg-neutral-900/95 px-4 py-3">
          <span className="font-mono text-xs text-gold tracking-widest">
            MISIÓN · {project.year}
          </span>
          <button
            onClick={onClose}
            className="font-mono text-xs text-neutral-400 hover:text-grove-light px-2 py-1 border border-neutral-700 hover:border-grove-light transition-colors"
            aria-label="Cerrar"
          >
            X
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-neutral-500">
            <span className="text-grove-light">{project.engine}</span>
            <span>·</span>
            <span>{project.status}</span>
          </div>
          <h3 className="mt-2 font-display text-4xl text-white title-shadow">{project.title}</h3>
          <p className="mt-1 font-mono text-xs text-grove-light tracking-widest">
            {project.tagline}
          </p>

          <ProjectImage project={project} className="mt-5 h-56 md:h-64 w-full" />

          <p className="mt-5 text-neutral-400 leading-relaxed">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tag text-grove-light border-grove/40">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 border-t border-neutral-800 pt-5">
            <h4 className="font-display text-sm tracking-widest text-gold">DETALLES TÉCNICOS</h4>
            <ul className="mt-3 space-y-2">
              {project.details.map((d, i) => (
                <li key={i} className="flex gap-2 text-sm text-neutral-400">
                  <span className="font-mono text-grove-light">▸</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-neutral-800 pt-5">
            <h4 className="font-display text-sm tracking-widest text-gold">GALERÍA</h4>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-24 border border-neutral-800 bg-neutral-950 flex items-center justify-center font-mono text-xs text-neutral-700"
                >
                  IMG {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
