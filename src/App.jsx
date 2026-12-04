import { useState } from 'react'
import FloatingCode from './components/FloatingCode.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [animated, setAnimated] = useState(true)

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <FloatingCode animated={animated} />
      <Navbar />
      <main className="relative z-10">
        <Hero animated={animated} onToggle={() => setAnimated((v) => !v)} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-neutral-800 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-gothic text-2xl text-gold leading-none">TL</span>
          <span className="font-mono text-xs text-neutral-600 tracking-widest">
            © {new Date().getFullYear()} TOYLOKAZO · GROVE STREET
          </span>
          <a
            href="#inicio"
            className="font-mono text-xs text-neutral-500 hover:text-grove-light transition-colors"
          >
            ↑ VOLVER ARRIBA
          </a>
        </div>
      </footer>
    </div>
  )
}
