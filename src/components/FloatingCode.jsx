import { useMemo } from 'react'
import { floatingCode } from '../data/portfolioData'

function prand(i) {
  const x = Math.sin(i * 97.31 + 13) * 10000
  return x - Math.floor(x)
}

export default function FloatingCode({ animated }) {
  const items = useMemo(() => {
    return floatingCode.map((code, i) => {
      const left = Math.floor(prand(i) * 92)
      const top = Math.floor(prand(i + 7) * 90)
      const size = 11 + Math.floor(prand(i + 3) * 10)
      const duration = 9 + prand(i + 11) * 16
      const delay = prand(i + 5) * -20
      const kind = i % 3
      const color =
        kind === 0
          ? 'rgba(76,175,80,0.28)'
          : kind === 1
            ? 'rgba(212,175,55,0.22)'
            : 'rgba(255,255,255,0.10)'
      return { code, left, top, size, duration, delay, color }
    })
  }, [])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-ink" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 10%, rgba(46,125,50,0.12), transparent 40%), radial-gradient(circle at 80% 90%, rgba(212,175,55,0.08), transparent 40%)',
        }}
      />
      {items.map((it, i) => (
        <span
          key={i}
          className="absolute font-mono select-none animate-float"
          style={{
            left: `${it.left}%`,
            top: `${it.top}%`,
            fontSize: `${it.size}px`,
            color: it.color,
            animationDuration: `${it.duration}s`,
            animationDelay: `${it.delay}s`,
            animationPlayState: animated ? 'running' : 'paused',
          }}
        >
          {it.code}
        </span>
      ))}
    </div>
  )
}
