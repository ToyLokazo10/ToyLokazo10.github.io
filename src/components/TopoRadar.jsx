const markers = [
  { id: 'mission', x: '14%', y: '24%', type: 'label', text: 'M', color: 'grove', delay: '0s' },
  { id: 'safehouse', x: '83%', y: '18%', type: 'label', text: 'S', color: 'gold', delay: '0.8s' },
  { id: 'dot-gold', x: '77%', y: '72%', type: 'dot', color: 'gold', delay: '1.6s' },
  { id: 'dot-grove', x: '20%', y: '78%', type: 'dot', color: 'grove', delay: '2.4s' },
]

export default function TopoRadar() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Base */}
      <div className="absolute inset-0 bg-ink" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(46,125,50,0.10), transparent 55%), radial-gradient(circle at 100% 100%, rgba(212,175,55,0.06), transparent 45%)',
        }}
      />

      {/* Cuadrícula táctica oscura */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <pattern id="radar-grid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.035"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#radar-grid)" />
      </svg>

      {/* Curvas de nivel topográficas (verde Grove Street muy tenue) */}
      <svg
        className="absolute inset-0 w-full h-full text-grove-light opacity-15"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <g>
          <path d="M180 140 C 320 80, 460 160, 430 300 C 400 440, 240 480, 150 420 C 60 360, 60 200, 180 140 Z" />
          <path d="M205 165 C 315 120, 430 185, 405 300 C 380 415, 250 445, 180 395 C 110 345, 110 210, 205 165 Z" />
          <path d="M230 190 C 310 160, 400 210, 380 300 C 360 390, 260 410, 210 370 C 160 330, 160 220, 230 190 Z" />
        </g>
        <g>
          <path d="M1050 620 C 1190 560, 1340 620, 1320 750 C 1300 880, 1150 920, 1060 870 C 970 820, 930 680, 1050 620 Z" />
          <path d="M1075 645 C 1175 600, 1295 645, 1275 750 C 1255 855, 1145 885, 1075 840 C 1005 795, 970 690, 1075 645 Z" />
          <path d="M1100 670 C 1160 640, 1250 670, 1230 750 C 1210 830, 1140 850, 1090 810 C 1040 770, 1015 700, 1100 670 Z" />
        </g>
        <g>
          <path d="M640 80 C 760 40, 860 110, 820 220 C 780 330, 660 340, 590 290 C 520 240, 520 120, 640 80 Z" />
          <path d="M665 105 C 745 75, 825 130, 795 220 C 765 310, 670 315, 615 275 C 560 235, 560 140, 665 105 Z" />
        </g>
      </svg>

      {/* Puntos / íconos de radar */}
      {markers.map((m) => {
        const color =
          m.color === 'grove'
            ? { text: 'text-grove-light', border: 'border-grove-light', bg: 'bg-grove-light' }
            : { text: 'text-gold', border: 'border-gold', bg: 'bg-gold' }

        return (
          <div
            key={m.id}
            className="absolute animate-pulse-soft"
            style={{ left: m.x, top: m.y, animationDelay: m.delay }}
          >
            {m.type === 'label' ? (
              <span
                className={`inline-flex h-7 w-7 items-center justify-center border ${color.border} ${color.text} bg-ink/50 font-mono text-xs`}
              >
                [{m.text}]
              </span>
            ) : (
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${color.bg}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
