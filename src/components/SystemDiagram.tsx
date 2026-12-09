const nodes = [
  { label: 'Web & Software', x: '50%', y: '16%' },
  { label: 'AI & ERP', x: '18%', y: '70%' },
  { label: 'Network & Consulting', x: '82%', y: '70%' },
] as const

export function SystemDiagram() {
  return (
    <figure
      aria-label="Web and software, AI and ERP, and network and consulting connect through ONYATTA"
      className="relative mx-auto aspect-square w-full max-w-[460px] overflow-visible"
    >
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#d4af37" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="92" fill="url(#core-glow)" />
        <line x1="200" y1="200" x2="200" y2="78" stroke="rgba(212,175,55,0.55)" strokeWidth="1.25" />
        <line x1="200" y1="200" x2="72" y2="292" stroke="rgba(212,175,55,0.55)" strokeWidth="1.25" />
        <line x1="200" y1="200" x2="328" y2="292" stroke="rgba(212,175,55,0.55)" strokeWidth="1.25" />
      </svg>

      <div className="absolute top-1/2 left-1/2 flex h-[7.5rem] w-[7.5rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/70 bg-white/[0.04] shadow-[0_0_40px_rgba(212,175,55,0.28)] backdrop-blur-md">
        <p className="font-display text-xs tracking-[0.22em] text-white">ONYATTA</p>
      </div>

      {nodes.map((node) => (
        <div
          key={node.label}
          className="absolute flex w-32 -translate-x-1/2 flex-col items-center text-center"
          style={{ left: node.x, top: node.y }}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#d4af37] shadow-[0_0_16px_#d4af37]" />
          <p className="mt-2 text-[11px] leading-snug tracking-wide text-white/80">{node.label}</p>
        </div>
      ))}
    </figure>
  )
}
