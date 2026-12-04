import { useState } from 'react'

const THEMES = {
  'wiped-out': { from: '#2e7d32', to: '#0b2410', label: 'WO' },
  'hell-protocol': { from: '#b91c1c', to: '#2a0a0a', label: 'HP' },
  'car-without-brakes': { from: '#f59e0b', to: '#3a2003', label: 'CB' },
  'visit-desert': { from: '#d4af37', to: '#3d2f05', label: 'VD' },
  'project-bigfoot': { from: '#15803d', to: '#04170c', label: 'BF' },
  artemisq: { from: '#7c3aed', to: '#1c0a3a', label: 'AQ' },
  winaypaq: { from: '#14b8a6', to: '#052e2a', label: 'WQ' },
  'novela-junin': { from: '#dc2626', to: '#2a0505', label: 'NJ' },
}

function backdrop(theme) {
  const t = theme || { from: '#4caf50', to: '#080808', label: 'TL' }
  return {
    background: `linear-gradient(135deg, ${t.from} 0%, ${t.to} 70%)`,
  }
}

export default function ProjectImage({ project, className = '' }) {
  const [step, setStep] = useState(0)
  const png = project.image
  const svg = png.replace(/\.(png|jpe?g|webp)$/i, '.svg')
  const theme = THEMES[project.id]

  return (
    <div className={`relative overflow-hidden ${className}`} style={backdrop(theme)}>
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${project.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="800" height="450" fill={`url(#grid-${project.id})`} />
      </svg>

      {step < 2 && (
        <img
          src={step === 0 ? png : svg}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setStep((s) => s + 1)}
        />
      )}

      <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="font-display text-6xl md:text-7xl text-white/90 title-shadow select-none"
          style={{ letterSpacing: '0.02em' }}
        >
          {theme?.label || project.title.slice(0, 2).toUpperCase()}
        </span>
      </div>
      <div className="absolute bottom-2 left-2 font-mono text-[10px] uppercase tracking-wider text-white/70 bg-black/60 px-1.5 py-0.5 border border-white/10">
        {project.engine}
      </div>
    </div>
  )
}
