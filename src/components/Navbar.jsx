import { useState } from 'react'
import { navLinks } from '../data/portfolioData'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-neutral-800 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3 group">
            <span className="font-gothic text-2xl text-gold leading-none pt-1">TL</span>
            <span className="font-display text-sm tracking-widest text-neutral-200 group-hover:text-grove-light transition-colors">
              LOS SANTOS
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="font-mono text-xs uppercase tracking-widest text-neutral-400 hover:text-grove-light transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 border border-grove/40 bg-grove/10 px-3 py-1.5">
              <span className="font-mono text-[10px] tracking-widest text-grove-light">
                RESPECT
              </span>
              <span className="font-display text-sm text-gold leading-none">+</span>
            </div>
            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center border border-gold bg-gold text-black font-display text-sm tracking-widest px-4 py-2 shadow-gta hover:bg-gold/90 transition-colors"
            >
              HABLEMOS
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden text-neutral-200 p-2 border border-neutral-700"
              aria-label="Menú"
            >
              <span className="font-mono text-xs">{open ? 'X' : 'MENÚ'}</span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-neutral-800 bg-ink/95 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="font-mono text-sm uppercase tracking-widest text-neutral-300 hover:text-grove-light py-2 border-b border-neutral-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center border border-gold bg-gold text-black font-display text-sm tracking-widest px-4 py-2 shadow-gta"
            >
              HABLEMOS
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
