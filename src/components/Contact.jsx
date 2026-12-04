import { useState } from 'react'
import { identity, contactLinks } from '../data/portfolioData'
import { SectionHeading } from './About.jsx'

export default function Contact() {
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

            <SocialRadio links={contactLinks} />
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

function SocialRadio({ links }) {
  return (
    <div className="mt-10">
      <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-600 mb-3">
        ▸ Emisoras / Enlaces
      </p>
      <div className="space-y-2">
        {links.map((link, i) => {
          const gold = i % 2 === 1
          return (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`group flex items-center gap-4 border-l-4 px-4 py-3 bg-neutral-900/50 hover:bg-neutral-900 transition-all ${
                gold
                  ? 'border-gold/50 hover:border-gold'
                  : 'border-grove/50 hover:border-grove-light'
              }`}
            >
              <span className="font-mono text-xs text-neutral-600 group-hover:text-neutral-400 transition-colors">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 font-display text-lg tracking-widest text-neutral-300 group-hover:text-white transition-colors">
                {link.label}
              </span>
              <span
                className={`font-mono text-xs transition-colors ${
                  gold ? 'text-gold' : 'text-grove-light'
                }`}
              >
                {gold ? '◆' : '►'}
              </span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
