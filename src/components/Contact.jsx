import { useState } from 'react'
import { identity, contactLinks } from '../data/portfolioData'
import { SectionHeading } from './About.jsx'

const ORBIT_DURATION = '24s'

export default function Contact() {
  const [paused, setPaused] = useState(false)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email)
    } catch {
      const el = document.createElement('textarea')
      el.value = identity.email
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Proyecto — ${form.name || 'Nuevo contacto'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contacto" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="CONTACTO" gothic="C" index="04" />

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <p className="text-lg text-neutral-400 leading-relaxed max-w-md">
              Cuéntame qué proyecto tienes en mente o qué mecánicas necesitas desarrollar.
            </p>

            <button
              onClick={copyEmail}
              className="mt-6 group inline-flex items-center gap-3 font-mono text-sm text-grove-light border border-grove/40 bg-grove/10 px-4 py-3 hover:border-gold hover:text-gold transition-colors"
            >
              <span className="text-neutral-300 group-hover:text-gold transition-colors">
                {identity.email}
              </span>
              <span className="text-[10px] tracking-widest text-neutral-500">
                {copied ? '¡COPIADO!' : 'COPIAR'}
              </span>
            </button>

            {/* Orbit */}
            <div className="mt-12 flex flex-col items-center">
              <Orbit links={contactLinks} paused={paused} />
              <button
                onClick={() => setPaused((v) => !v)}
                className="mt-8 font-mono text-xs uppercase tracking-widest text-neutral-400 border border-neutral-700 px-4 py-2 hover:border-grove-light hover:text-grove-light transition-colors"
              >
                {paused ? '▶ Reanudar órbita' : '❚❚ Pausar órbita'}
              </button>
            </div>
          </div>

          {/* Right: form */}
          <div className="panel border-grove/40 shadow-gta p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full bg-neutral-950 border border-neutral-700 px-3 py-2.5 text-neutral-200 focus:border-grove-light focus:outline-none transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full bg-neutral-950 border border-neutral-700 px-3 py-2.5 text-neutral-200 focus:border-grove-light focus:outline-none transition-colors"
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  Mensaje
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1 w-full bg-neutral-950 border border-neutral-700 px-3 py-2.5 text-neutral-200 focus:border-grove-light focus:outline-none transition-colors resize-none"
                  placeholder="Háblame de tu proyecto, mecánicas o idea…"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 border border-gold bg-gold text-black font-display text-sm tracking-widest px-5 py-3 shadow-gta hover:bg-gold/90 transition-colors"
              >
                ABRIR EN MI CORREO →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Orbit({ links, paused }) {
  const radius = 108
  const style = {
    animation: `orbitSpin ${ORBIT_DURATION} linear infinite`,
    animationPlayState: paused ? 'paused' : 'running',
  }

  return (
    <div className="relative w-72 h-72">
      <style>{`@keyframes orbitSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>

      {/* Rings */}
      <div className="absolute inset-0 rounded-full border border-neutral-800" />
      <div className="absolute inset-8 rounded-full border border-neutral-800/60" />
      <div className="absolute inset-16 rounded-full border border-grove/30" />

      {/* Center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-gothic text-4xl text-gold select-none">TL</span>
      </div>

      {/* Orbit items */}
      <div className="absolute inset-0" style={style}>
        {links.map((link, i) => {
          const angle = (360 / links.length) * i
          return (
            <div
              key={link.id}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${angle}deg) translateX(${radius}px) rotate(${-angle}deg)` }}
            >
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="block -translate-x-1/2 -translate-y-1/2"
              >
                <span
                  className="block w-14 h-14 rounded-full border border-grove/50 bg-neutral-900/90 flex items-center justify-center font-mono text-[9px] text-neutral-200 hover:border-gold hover:text-gold hover:bg-neutral-900 transition-colors text-center leading-tight px-1"
                  style={{ animation: `orbitSpin ${ORBIT_DURATION} linear infinite reverse`, animationPlayState: paused ? 'paused' : 'running' }}
                >
                  {link.label}
                </span>
              </a>
            </div>
          )
        })}
      </div>
    </div>
  )
}
