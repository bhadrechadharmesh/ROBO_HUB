'use client'

import { motion } from 'framer-motion'

// Wave divider with animated waves
export function WaveDivider({ color = 'emerald', flip = false }: { color?: string; flip?: boolean }) {
  const colorMap: Record<string, string> = {
    emerald: 'fill-emerald-500/8 dark:fill-emerald-500/5',
    teal: 'fill-teal-500/8 dark:fill-teal-500/5',
    cyan: 'fill-cyan-500/8 dark:fill-cyan-500/5',
    sky: 'fill-sky-500/8 dark:fill-sky-500/5',
    amber: 'fill-amber-500/8 dark:fill-amber-500/5',
    violet: 'fill-violet-500/8 dark:fill-violet-500/5',
    primary: 'fill-primary/8 dark:fill-primary/5',
  }
  const fillClass = colorMap[color] || colorMap.primary

  return (
    <div className={`relative overflow-hidden h-[60px] ${flip ? 'rotate-180' : ''}`}>
      <svg viewBox="0 0 1440 60" className="w-full h-full" preserveAspectRatio="none">
        <path
          d="M0,30 C120,50 240,10 360,30 C480,50 600,10 720,30 C840,50 960,10 1080,30 C1200,50 1320,10 1440,30 L1440,60 L0,60 Z"
          className={fillClass}
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0,0;-72,0;0,0"
            dur="10s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M0,38 C180,18 360,52 540,32 C720,12 900,48 1080,28 C1260,8 1380,45 1440,35 L1440,60 L0,60 Z"
          className={fillClass}
          opacity="0.6"
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0,0;72,0;0,0"
            dur="7s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </div>
  )
}

// Particle dot divider with floating dots
export function ParticleDivider({ count = 7 }: { count?: number }) {
  // Deterministic particle positions
  const particles = [
    { x: 5, d: 3.2, dl: 0.5, s: 4 },
    { x: 15, d: 4.5, dl: 1.2, s: 3 },
    { x: 25, d: 3.8, dl: 0.8, s: 5 },
    { x: 35, d: 5.0, dl: 2.1, s: 3 },
    { x: 45, d: 3.5, dl: 1.5, s: 4 },
    { x: 55, d: 4.2, dl: 0.3, s: 6 },
    { x: 65, d: 5.5, dl: 2.8, s: 3 },
    { x: 75, d: 3.9, dl: 1.8, s: 4 },
    { x: 85, d: 4.8, dl: 0.9, s: 5 },
    { x: 95, d: 3.3, dl: 2.4, s: 3 },
  ]

  return (
    <div className="relative h-[40px] flex items-center justify-center overflow-hidden">
      {/* Center line */}
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
      {/* Floating dots */}
      {particles.slice(0, count).map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/30"
          style={{
            width: p.s,
            height: p.s,
            left: `${p.x}%`,
            top: '50%',
            marginTop: -p.s / 2,
          }}
          animate={{
            y: [0, -6, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            delay: p.dl,
            ease: 'easeInOut',
          }}
        />
      ))}
      {/* Center diamond */}
      <div className="relative z-10 w-2 h-2 rotate-45 bg-gradient-to-br from-emerald-400 to-cyan-400 opacity-40" />
    </div>
  )
}

// Circuit trace divider with animated dashes
export function CircuitDivider() {
  return (
    <div className="relative h-[30px] flex items-center justify-center overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 30" preserveAspectRatio="none">
        <defs>
          <linearGradient id="circuitDividerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="30%" stopColor="currentColor" stopOpacity="0.12" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="70%" stopColor="currentColor" stopOpacity="0.12" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Main horizontal line */}
        <line x1="0" y1="15" x2="1440" y2="15" stroke="url(#circuitDividerGrad)" strokeWidth="1" strokeDasharray="8,12">
          <animate attributeName="stroke-dashoffset" from="0" to="-40" dur="4s" repeatCount="indefinite" />
        </line>
        {/* Connection nodes */}
        {[180, 360, 540, 720, 900, 1080, 1260].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="15" r="3" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.15">
              <animate attributeName="r" values="3;4;3" dur="3s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
              <animate attributeName="opacity" values="0.15;0.3;0.15" dur="3s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
            </circle>
            <circle cx={x} cy="15" r="1.5" fill="currentColor" opacity="0.12" />
          </g>
        ))}
        {/* Small vertical branches */}
        {[270, 630, 990].map((x, i) => (
          <g key={`branch-${i}`}>
            <line x1={x} y1="8" x2={x} y2="22" stroke="currentColor" strokeWidth="0.5" opacity="0.08" strokeDasharray="3,5">
              <animate attributeName="stroke-dashoffset" from="0" to="-16" dur="3s" repeatCount="indefinite" />
            </line>
          </g>
        ))}
      </svg>
    </div>
  )
}

// Mountain/layered divider for dramatic section transitions
export function LayeredDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`relative overflow-hidden h-[50px] ${flip ? 'rotate-180' : ''}`}>
      <svg viewBox="0 0 1440 50" className="w-full h-full" preserveAspectRatio="none">
        <path
          d="M0,35 Q180,10 360,25 Q540,40 720,20 Q900,0 1080,15 Q1260,30 1440,18 L1440,50 L0,50 Z"
          className="fill-muted/20"
        />
        <path
          d="M0,40 Q240,20 480,32 Q720,44 960,28 Q1200,12 1440,30 L1440,50 L0,50 Z"
          className="fill-muted/15"
        />
      </svg>
    </div>
  )
}
