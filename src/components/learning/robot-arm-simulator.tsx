'use client'

import { useState, useReducer, useCallback, useRef, useMemo, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RotateCcw, Play, Pause, Save, Bookmark,
  Crosshair, Info, ChevronDown, Move3d, Target, Zap
} from 'lucide-react'

// --- Types ---
interface Point { x: number; y: number }
interface TrailPoint extends Point { opacity: number }
interface BookmarkPose { name: string; theta1: number; theta2: number; L1: number; L2: number }

interface ArmState {
  theta1: number
  theta2: number
  L1: number
  L2: number
  trail: TrailPoint[]
  showTrail: boolean
}

type ArmAction =
  | { type: 'SET_THETA1'; value: number }
  | { type: 'SET_THETA2'; value: number }
  | { type: 'SET_L1'; value: number }
  | { type: 'SET_L2'; value: number }
  | { type: 'SET_ANGLES'; theta1: number; theta2: number }
  | { type: 'FADE_TRAIL' }
  | { type: 'CLEAR_TRAIL' }
  | { type: 'TOGGLE_TRAIL' }
  | { type: 'RESET' }

// --- Constants ---
const SVG_W = 500
const SVG_H = 420
const ORIGIN_X = SVG_W / 2
const ORIGIN_Y = SVG_H * 0.7
const DEG = Math.PI / 180
const MAX_TRAIL = 200

// --- Preset Poses ---
const PRESETS = [
  { name: 'Home', theta1: 0, theta2: 0, icon: '🏠' },
  { name: 'Right Reach', theta1: 90, theta2: 0, icon: '→' },
  { name: 'Folded', theta1: 0, theta2: 180, icon: '↩' },
  { name: 'Extended', theta1: 45, theta2: 0, icon: '↗' },
]

// --- Kinematics helpers ---
function fk(theta1Deg: number, theta2Deg: number, L1: number, L2: number): { j1: Point; j2: Point; ee: Point } {
  const t1 = theta1Deg * DEG
  const t12 = (theta1Deg + theta2Deg) * DEG
  const j1 = { x: 0, y: 0 }
  const j2 = { x: L1 * Math.cos(t1), y: L1 * Math.sin(t1) }
  const ee = {
    x: L1 * Math.cos(t1) + L2 * Math.cos(t12),
    y: L1 * Math.sin(t1) + L2 * Math.sin(t12),
  }
  return { j1, j2, ee }
}

function ik(x: number, y: number, L1: number, L2: number): { theta1: number; theta2: number; reachable: boolean } {
  const distSq = x * x + y * y
  const dist = Math.sqrt(distSq)
  const maxReach = L1 + L2
  const minReach = Math.abs(L1 - L2)

  if (dist > maxReach || dist < minReach) {
    return { theta1: 0, theta2: 0, reachable: false }
  }

  const cosT2 = (distSq - L1 * L1 - L2 * L2) / (2 * L1 * L2)
  const clampedCos = Math.max(-1, Math.min(1, cosT2))
  const t2 = Math.atan2(Math.sqrt(1 - clampedCos * clampedCos), clampedCos)
  const t1 = Math.atan2(y, x) - Math.atan2(L2 * Math.sin(t2), L1 + L2 * Math.cos(t2))

  return {
    theta1: t1 / DEG,
    theta2: t2 / DEG,
    reachable: true,
  }
}

function jacobian(theta1Deg: number, theta2Deg: number, L1: number, L2: number): number[][] {
  const t1 = theta1Deg * DEG
  const t12 = (theta1Deg + theta2Deg) * DEG
  return [
    [-L1 * Math.sin(t1) - L2 * Math.sin(t12), -L2 * Math.sin(t12)],
    [L1 * Math.cos(t1) + L2 * Math.cos(t12), L2 * Math.cos(t12)],
  ]
}

// SVG coordinate conversion (math Y-up to SVG Y-down)
function toSvg(p: Point): Point {
  return { x: ORIGIN_X + p.x, y: ORIGIN_Y - p.y }
}

// Format number
function fmt(n: number, d = 1): string {
  return n.toFixed(d)
}

// --- Reducer ---
function addTrailPoint(trail: TrailPoint[], ee: Point, showTrail: boolean): TrailPoint[] {
  if (!showTrail) return trail
  const newTrail = [...trail, { ...ee, opacity: 1 }]
  if (newTrail.length > MAX_TRAIL) newTrail.shift()
  return newTrail
}

function armReducer(state: ArmState, action: ArmAction): ArmState {
  switch (action.type) {
    case 'SET_THETA1': {
      const newTheta1 = action.value
      const ee = fk(newTheta1, state.theta2, state.L1, state.L2).ee
      return { ...state, theta1: newTheta1, trail: addTrailPoint(state.trail, ee, state.showTrail) }
    }
    case 'SET_THETA2': {
      const newTheta2 = action.value
      const ee = fk(state.theta1, newTheta2, state.L1, state.L2).ee
      return { ...state, theta2: newTheta2, trail: addTrailPoint(state.trail, ee, state.showTrail) }
    }
    case 'SET_L1': {
      const newL1 = action.value
      const ee = fk(state.theta1, state.theta2, newL1, state.L2).ee
      return { ...state, L1: newL1, trail: addTrailPoint(state.trail, ee, state.showTrail) }
    }
    case 'SET_L2': {
      const newL2 = action.value
      const ee = fk(state.theta1, state.theta2, state.L1, newL2).ee
      return { ...state, L2: newL2, trail: addTrailPoint(state.trail, ee, state.showTrail) }
    }
    case 'SET_ANGLES': {
      const ee = fk(action.theta1, action.theta2, state.L1, state.L2).ee
      return { ...state, theta1: action.theta1, theta2: action.theta2, trail: addTrailPoint(state.trail, ee, state.showTrail) }
    }
    case 'FADE_TRAIL':
      return {
        ...state,
        trail: state.trail
          .map(p => ({ ...p, opacity: p.opacity * 0.997 }))
          .filter(p => p.opacity > 0.05),
      }
    case 'CLEAR_TRAIL':
      return { ...state, trail: [] }
    case 'TOGGLE_TRAIL':
      return { ...state, showTrail: !state.showTrail }
    case 'RESET':
      return { theta1: 0, theta2: 0, L1: 100, L2: 80, trail: [], showTrail: true }
  }
}

// --- Component ---
export function RobotArmSimulator() {
  const [state, dispatch] = useReducer(armReducer, {
    theta1: 0, theta2: 0, L1: 100, L2: 80, trail: [], showTrail: true,
  })
  const { theta1, theta2, L1, L2, trail, showTrail } = state

  const [animating, setAnimating] = useState(false)
  const [animationProgress, setAnimationProgress] = useState(0)
  const animFromRef = useRef({ t1: 0, t2: 0 })
  const animToRef = useRef({ t1: 0, t2: 0 })
  const animRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null)
  const startTimeRef = useRef(0)
  const [bookmarks, setBookmarks] = useState<BookmarkPose[]>([])
  const [showBookmarkInput, setShowBookmarkInput] = useState(false)
  const [bookmarkName, setBookmarkName] = useState('')
  const [ikMode, setIkMode] = useState(false)
  const [hoveredSvg, setHoveredSvg] = useState(false)
  const [showCalculations, setShowCalculations] = useState(true)
  const [svgCursor, setSvgCursor] = useState<Point | null>(null)

  // Current FK
  const arm = useMemo(() => fk(theta1, theta2, L1, L2), [theta1, theta2, L1, L2])
  const J = useMemo(() => jacobian(theta1, theta2, L1, L2), [theta1, theta2, L1, L2])
  const maxReach = L1 + L2
  const minReach = Math.abs(L1 - L2)

  // SVG points
  const svgJ1 = toSvg(arm.j1)
  const svgJ2 = toSvg(arm.j2)
  const svgEe = toSvg(arm.ee)

  // Fade trail via interval (external timer callback - allowed)
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'FADE_TRAIL' })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  // Animation loop (rAF callbacks are async - allowed)
  useEffect(() => {
    if (!animating) return
    startTimeRef.current = performance.now()
    const duration = 1500

    const step = (now: number) => {
      const elapsed = now - startTimeRef.current
      const t = Math.min(elapsed / duration, 1)
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setAnimationProgress(ease)

      const curT1 = animFromRef.current.t1 + (animToRef.current.t1 - animFromRef.current.t1) * ease
      const curT2 = animFromRef.current.t2 + (animToRef.current.t2 - animFromRef.current.t2) * ease
      dispatch({ type: 'SET_ANGLES', theta1: curT1, theta2: curT2 })

      if (t < 1) {
        animRef.current = requestAnimationFrame(step)
      } else {
        setAnimating(false)
        setAnimationProgress(0)
      }
    }

    animRef.current = requestAnimationFrame(step)
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [animating])

  // Handle SVG click for IK
  const handleSvgClick = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!ikMode) return
    const svg = e.currentTarget
    const rect = svg.getBoundingClientRect()
    const scaleX = SVG_W / rect.width
    const scaleY = SVG_H / rect.height
    const svgX = (e.clientX - rect.left) * scaleX
    const svgY = (e.clientY - rect.top) * scaleY
    const mathX = svgX - ORIGIN_X
    const mathY = ORIGIN_Y - svgY

    const result = ik(mathX, mathY, L1, L2)
    if (result.reachable) {
      dispatch({ type: 'SET_ANGLES', theta1: result.theta1, theta2: result.theta2 })
    }
  }, [ikMode, L1, L2])

  // Handle SVG mouse move for cursor preview
  const handleSvgMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!ikMode) { setSvgCursor(null); return }
    const svg = e.currentTarget
    const rect = svg.getBoundingClientRect()
    const scaleX = SVG_W / rect.width
    const scaleY = SVG_H / rect.height
    const svgX = (e.clientX - rect.left) * scaleX
    const svgY = (e.clientY - rect.top) * scaleY
    setSvgCursor({ x: svgX, y: svgY })
  }, [ikMode])

  // Start animation to a target pose
  const animateTo = useCallback((t1: number, t2: number) => {
    animFromRef.current = { t1: theta1, t2: theta2 }
    animToRef.current = { t1, t2 }
    setAnimating(true)
  }, [theta1, theta2])

  // Reset
  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET' })
    setIkMode(false)
  }, [])

  // Save bookmark
  const handleSaveBookmark = useCallback(() => {
    if (bookmarkName.trim()) {
      setBookmarks(prev => [...prev, { name: bookmarkName.trim(), theta1, theta2, L1, L2 }])
      setBookmarkName('')
      setShowBookmarkInput(false)
    }
  }, [bookmarkName, theta1, theta2, L1, L2])

  // Check if cursor position is reachable
  const cursorReachable = useMemo(() => {
    if (!svgCursor) return false
    const mathX = svgCursor.x - ORIGIN_X
    const mathY = ORIGIN_Y - svgCursor.y
    const dist = Math.sqrt(mathX * mathX + mathY * mathY)
    return dist <= maxReach && dist >= minReach
  }, [svgCursor, maxReach, minReach])

  // Render joint angle arc
  const renderAngleArc = (cx: number, cy: number, startAngle: number, sweepAngle: number, radius: number, color: string, label: string) => {
    if (Math.abs(sweepAngle) < 0.5) return null
    const startRad = -startAngle * DEG
    const sweepRad = -sweepAngle * DEG
    const endRad = startRad + sweepRad
    const r = radius
    const x1 = cx + r * Math.cos(startRad)
    const y1 = cy + r * Math.sin(startRad)
    const x2 = cx + r * Math.cos(endRad)
    const y2 = cy + r * Math.sin(endRad)
    const largeArc = Math.abs(sweepAngle) > 180 ? 1 : 0
    const sweep = sweepAngle > 0 ? 0 : 1

    const midRad = startRad + sweepRad / 2
    const labelR = radius + 14
    const lx = cx + labelR * Math.cos(midRad)
    const ly = cy + labelR * Math.sin(midRad)

    return (
      <g>
        <path
          d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2} ${y2} Z`}
          fill={color}
          opacity={0.15}
        />
        <path
          d={`M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2} ${y2}`}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          opacity={0.6}
        />
        <text
          x={lx}
          y={ly}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-foreground select-none"
          style={{ fontSize: '9px', fontWeight: 600 }}
        >
          {label}
        </text>
      </g>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
          <Move3d className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h2 className="text-lg font-semibold">Robot Arm Simulator</h2>
        <Badge variant="outline" className="text-[10px] gap-1 ml-2">
          <Zap className="h-3 w-3" /> Interactive
        </Badge>
      </div>

      {/* Gradient border wrapper */}
      <div className="p-[2px] rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500">
        <Card className="border-0 rounded-xl overflow-hidden">
          <CardContent className="p-0">
            <div className="flex flex-col lg:flex-row">
              {/* SVG Visualization - Left */}
              <div className="flex-1 min-w-0 relative bg-card">
                <motion.svg
                  viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                  className="w-full h-auto"
                  style={{ cursor: ikMode ? (cursorReachable ? 'crosshair' : 'not-allowed') : 'default' }}
                  onClick={handleSvgClick}
                  onMouseMove={handleSvgMouseMove}
                  onMouseEnter={() => setHoveredSvg(true)}
                  onMouseLeave={() => { setHoveredSvg(false); setSvgCursor(null) }}
                >
                  <defs>
                    <radialGradient id="workspaceGrad" cx="50%" cy="70%" r="50%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.04} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </radialGradient>
                    <linearGradient id="link1Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient id="link2Grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#0891b2" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Background */}
                  <rect width={SVG_W} height={SVG_H} fill="hsl(var(--card))" />
                  <rect width={SVG_W} height={SVG_H} fill="url(#workspaceGrad)" />

                  {/* Grid */}
                  <pattern id="armGrid" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M 25 0 L 0 0 0 25" fill="none" stroke="currentColor" strokeWidth="0.3" opacity={0.08} />
                  </pattern>
                  <rect width={SVG_W} height={SVG_H} fill="url(#armGrid)" />

                  {/* Coordinate axes */}
                  <line x1={ORIGIN_X} y1={ORIGIN_Y} x2={ORIGIN_X + 60} y2={ORIGIN_Y} stroke="#ef4444" strokeWidth={1.5} opacity={0.5} />
                  <line x1={ORIGIN_X} y1={ORIGIN_Y} x2={ORIGIN_X} y2={ORIGIN_Y - 60} stroke="#22c55e" strokeWidth={1.5} opacity={0.5} />
                  <text x={ORIGIN_X + 65} y={ORIGIN_Y + 4} className="fill-red-500 select-none" style={{ fontSize: '10px', fontWeight: 600 }}>X</text>
                  <text x={ORIGIN_X - 5} y={ORIGIN_Y - 65} className="fill-green-500 select-none" style={{ fontSize: '10px', fontWeight: 600 }}>Y</text>

                  {/* Workspace boundary (max reach) */}
                  <circle
                    cx={ORIGIN_X}
                    cy={ORIGIN_Y}
                    r={maxReach}
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth={1}
                    opacity={0.2}
                    strokeDasharray="6,4"
                  />

                  {/* Inner workspace boundary (min reach) */}
                  {minReach > 5 && (
                    <circle
                      cx={ORIGIN_X}
                      cy={ORIGIN_Y}
                      r={minReach}
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth={0.5}
                      opacity={0.15}
                      strokeDasharray="3,3"
                    />
                  )}

                  {/* Workspace fill */}
                  <circle
                    cx={ORIGIN_X}
                    cy={ORIGIN_Y}
                    r={maxReach}
                    fill="hsl(var(--primary))"
                    opacity={0.02}
                  />

                  {/* Trail */}
                  {showTrail && trail.map((p, i) => {
                    const svg = toSvg(p)
                    return (
                      <circle
                        key={i}
                        cx={svg.x}
                        cy={svg.y}
                        r={1.5}
                        fill="#06b6d4"
                        opacity={p.opacity * 0.6}
                      />
                    )
                  })}

                  {/* IK mode cursor crosshair */}
                  {ikMode && svgCursor && hoveredSvg && (
                    <g opacity={cursorReachable ? 0.6 : 0.3}>
                      <line x1={svgCursor.x - 10} y1={svgCursor.y} x2={svgCursor.x + 10} y2={svgCursor.y} stroke={cursorReachable ? '#10b981' : '#ef4444'} strokeWidth={1} />
                      <line x1={svgCursor.x} y1={svgCursor.y - 10} x2={svgCursor.x} y2={svgCursor.y + 10} stroke={cursorReachable ? '#10b981' : '#ef4444'} strokeWidth={1} />
                      <circle cx={svgCursor.x} cy={svgCursor.y} r={3} fill="none" stroke={cursorReachable ? '#10b981' : '#ef4444'} strokeWidth={1} />
                      {cursorReachable && (() => {
                        const mx = svgCursor.x - ORIGIN_X
                        const my = ORIGIN_Y - svgCursor.y
                        const ikResult = ik(mx, my, L1, L2)
                        if (!ikResult.reachable) return null
                        const preview = fk(ikResult.theta1, ikResult.theta2, L1, L2)
                        const pj2 = toSvg(preview.j2)
                        const pee = toSvg(preview.ee)
                        return (
                          <g opacity={0.35}>
                            <line x1={svgJ1.x} y1={svgJ1.y} x2={pj2.x} y2={pj2.y} stroke="#10b981" strokeWidth={4} strokeLinecap="round" />
                            <line x1={pj2.x} y1={pj2.y} x2={pee.x} y2={pee.y} stroke="#06b6d4" strokeWidth={3} strokeLinecap="round" />
                          </g>
                        )
                      })()}
                    </g>
                  )}

                  {/* Joint angle arc - theta1 */}
                  {renderAngleArc(svgJ1.x, svgJ1.y, 0, theta1, 25, '#10b981', `θ₁=${fmt(theta1)}°`)}

                  {/* Joint angle arc - theta2 */}
                  {renderAngleArc(svgJ2.x, svgJ2.y, theta1, theta2, 20, '#06b6d4', `θ₂=${fmt(theta2)}°`)}

                  {/* Link 1 */}
                  <motion.line
                    x1={svgJ1.x}
                    y1={svgJ1.y}
                    x2={svgJ2.x}
                    y2={svgJ2.y}
                    stroke="url(#link1Grad)"
                    strokeWidth={8}
                    strokeLinecap="round"
                    animate={{ x2: svgJ2.x, y2: svgJ2.y }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />

                  {/* Link 2 */}
                  <motion.line
                    x1={svgJ2.x}
                    y1={svgJ2.y}
                    x2={svgEe.x}
                    y2={svgEe.y}
                    stroke="url(#link2Grad)"
                    strokeWidth={6}
                    strokeLinecap="round"
                    animate={{ x1: svgJ2.x, y1: svgJ2.y, x2: svgEe.x, y2: svgEe.y }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />

                  {/* Joint 1 (base) */}
                  <circle cx={svgJ1.x} cy={svgJ1.y} r={8} fill="hsl(var(--card))" stroke="#10b981" strokeWidth={2.5} />
                  <circle cx={svgJ1.x} cy={svgJ1.y} r={3} fill="#10b981" />

                  {/* Base platform */}
                  <rect x={svgJ1.x - 18} y={svgJ1.y + 8} width={36} height={8} rx={3} fill="currentColor" opacity={0.15} />
                  <rect x={svgJ1.x - 22} y={svgJ1.y + 14} width={44} height={4} rx={2} fill="currentColor" opacity={0.1} />

                  {/* Joint 2 */}
                  <circle cx={svgJ2.x} cy={svgJ2.y} r={6} fill="hsl(var(--card))" stroke="#06b6d4" strokeWidth={2} />
                  <circle cx={svgJ2.x} cy={svgJ2.y} r={2.5} fill="#06b6d4" />

                  {/* End effector */}
                  <motion.g
                    animate={{ x: svgEe.x, y: svgEe.y }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  >
                    <circle cx={0} cy={0} r={8} fill="none" stroke="#f59e0b" strokeWidth={1} opacity={0.4} transform={`translate(${svgEe.x}, ${svgEe.y})`}>
                      <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.4;0.15;0.4" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx={svgEe.x} cy={svgEe.y} r={5} fill="#f59e0b" filter="url(#glow)" opacity={0.9} />
                    <circle cx={svgEe.x} cy={svgEe.y} r={2} fill="white" opacity={0.8} />
                  </motion.g>

                  {/* End effector coordinates label */}
                  <g transform={`translate(${svgEe.x + 12}, ${svgEe.y - 12})`}>
                    <rect x={0} y={-9} width={80} height={20} rx={4} fill="hsl(var(--popover))" stroke="hsl(var(--border))" strokeWidth={0.5} opacity={0.9} />
                    <text x={5} y={5} className="fill-foreground select-none" style={{ fontSize: '8px', fontFamily: 'monospace' }}>
                      ({fmt(arm.ee.x)}, {fmt(arm.ee.y)})
                    </text>
                  </g>

                  {/* Link labels */}
                  <text
                    x={(svgJ1.x + svgJ2.x) / 2}
                    y={(svgJ1.y + svgJ2.y) / 2 - 10}
                    textAnchor="middle"
                    className="fill-emerald-600 dark:fill-emerald-400 select-none"
                    style={{ fontSize: '9px', fontWeight: 600 }}
                  >
                    L₁={L1}
                  </text>
                  <text
                    x={(svgJ2.x + svgEe.x) / 2}
                    y={(svgJ2.y + svgEe.y) / 2 - 8}
                    textAnchor="middle"
                    className="fill-cyan-600 dark:fill-cyan-400 select-none"
                    style={{ fontSize: '9px', fontWeight: 600 }}
                  >
                    L₂={L2}
                  </text>
                </motion.svg>

                {/* IK Mode indicator */}
                <AnimatePresence>
                  {ikMode && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-3 left-3 flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-1.5"
                    >
                      <Crosshair className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">IK Mode — Click workspace to move arm</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Animation progress bar */}
                <AnimatePresence>
                  {animating && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-3 left-3 right-3"
                    >
                      <div className="h-1 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                          style={{ width: `${animationProgress * 100}%` }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Controls - Right */}
              <div className="lg:w-[380px] border-t lg:border-t-0 lg:border-l border-border p-4 sm:p-5 space-y-5 bg-card overflow-y-auto max-h-[700px] custom-scrollbar">

                {/* Joint Angle Controls */}
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Target className="h-3.5 w-3.5" /> Joint Angles
                  </h3>
                  <div className="space-y-4">
                    {/* Theta 1 */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-medium text-emerald-600 dark:text-emerald-400">θ₁ (Joint 1)</label>
                        <span className="text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded">
                          {fmt(theta1)}°
                        </span>
                      </div>
                      <Slider
                        value={[theta1]}
                        min={0}
                        max={360}
                        step={1}
                        onValueChange={([v]) => dispatch({ type: 'SET_THETA1', value: v })}
                        className="[&_[data-slot=slider-range]]:bg-emerald-500 [&_[data-slot=slider-thumb]]:border-emerald-500"
                      />
                    </div>
                    {/* Theta 2 */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-medium text-cyan-600 dark:text-cyan-400">θ₂ (Joint 2)</label>
                        <span className="text-xs font-mono bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 px-2 py-0.5 rounded">
                          {fmt(theta2)}°
                        </span>
                      </div>
                      <Slider
                        value={[theta2]}
                        min={0}
                        max={360}
                        step={1}
                        onValueChange={([v]) => dispatch({ type: 'SET_THETA2', value: v })}
                        className="[&_[data-slot=slider-range]]:bg-cyan-500 [&_[data-slot=slider-thumb]]:border-cyan-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Link Length Controls */}
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Move3d className="h-3.5 w-3.5" /> Link Lengths
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-1 block">L₁</label>
                      <Input
                        type="number"
                        min={50}
                        max={150}
                        value={L1}
                        onChange={e => dispatch({ type: 'SET_L1', value: Math.max(50, Math.min(150, Number(e.target.value) || 50)) })}
                        className="h-8 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-cyan-600 dark:text-cyan-400 mb-1 block">L₂</label>
                      <Input
                        type="number"
                        min={50}
                        max={150}
                        value={L2}
                        onChange={e => dispatch({ type: 'SET_L2', value: Math.max(50, Math.min(150, Number(e.target.value) || 50)) })}
                        className="h-8 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Mode & Actions */}
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5" /> Controls
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant={ikMode ? 'default' : 'outline'}
                      className={`text-xs gap-1.5 ${ikMode ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0' : ''}`}
                      onClick={() => setIkMode(!ikMode)}
                    >
                      <Crosshair className="h-3.5 w-3.5" />
                      {ikMode ? 'IK Mode ON' : 'IK Mode'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs gap-1.5"
                      onClick={() => dispatch({ type: 'TOGGLE_TRAIL' })}
                    >
                      {showTrail ? 'Hide' : 'Show'} Trail
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs gap-1.5"
                      onClick={() => {
                        const t1 = Math.random() * 360
                        const t2 = Math.random() * 360
                        animateTo(t1, t2)
                      }}
                      disabled={animating}
                    >
                      {animating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {animating ? 'Animating...' : 'Animate'}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs gap-1.5"
                      onClick={handleReset}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset
                    </Button>
                  </div>
                </div>

                {/* Preset Poses */}
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Bookmark className="h-3.5 w-3.5" /> Preset Poses
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {PRESETS.map((preset) => (
                      <Button
                        key={preset.name}
                        size="sm"
                        variant="outline"
                        className="text-xs justify-start gap-2 h-8"
                        onClick={() => animateTo(preset.theta1, preset.theta2)}
                        disabled={animating}
                      >
                        <span className="text-sm">{preset.icon}</span>
                        {preset.name}
                      </Button>
                    ))}
                    {/* Custom bookmark save */}
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs justify-start gap-2 h-8 col-span-2"
                      onClick={() => setShowBookmarkInput(!showBookmarkInput)}
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save Current Pose
                    </Button>
                  </div>
                  {/* Bookmark input */}
                  <AnimatePresence>
                    {showBookmarkInput && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 flex gap-2"
                      >
                        <Input
                          placeholder="Pose name..."
                          value={bookmarkName}
                          onChange={e => setBookmarkName(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && handleSaveBookmark()}
                          className="h-8 text-xs flex-1"
                          autoFocus
                        />
                        <Button size="sm" className="text-xs" onClick={handleSaveBookmark}>
                          Save
                        </Button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {/* Bookmarks list */}
                  {bookmarks.length > 0 && (
                    <div className="mt-2 space-y-1 max-h-24 overflow-y-auto custom-scrollbar">
                      {bookmarks.map((bm, i) => (
                        <button
                          key={i}
                          className="w-full text-left text-xs px-2 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors flex items-center justify-between group"
                          onClick={() => {
                            dispatch({ type: 'SET_L1', value: bm.L1 })
                            dispatch({ type: 'SET_L2', value: bm.L2 })
                            animateTo(bm.theta1, bm.theta2)
                          }}
                          disabled={animating}
                        >
                          <span className="truncate flex items-center gap-1.5">
                            <Bookmark className="h-3 w-3 text-teal-500" />
                            {bm.name}
                          </span>
                          <span className="text-muted-foreground text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                            ({fmt(bm.theta1)}°, {fmt(bm.theta2)}°)
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Real-time Calculations */}
                <div>
                  <button
                    className="flex items-center justify-between w-full text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2"
                    onClick={() => setShowCalculations(!showCalculations)}
                  >
                    <span className="flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5" /> Calculations
                    </span>
                    <motion.span
                      animate={{ rotate: showCalculations ? 0 : -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {showCalculations && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 overflow-hidden"
                      >
                        {/* FK Equations */}
                        <div className="bg-muted/50 rounded-lg p-3 space-y-1.5">
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase">Forward Kinematics</p>
                          <div className="text-xs font-mono space-y-1">
                            <p>
                              <span className="text-muted-foreground">x = </span>
                              <span className="text-emerald-600 dark:text-emerald-400">L₁</span>cos(<span className="text-emerald-600 dark:text-emerald-400">θ₁</span>) + <span className="text-cyan-600 dark:text-cyan-400">L₂</span>cos(<span className="text-emerald-600 dark:text-emerald-400">θ₁</span>+<span className="text-cyan-600 dark:text-cyan-400">θ₂</span>)
                            </p>
                            <p>
                              <span className="text-muted-foreground">y = </span>
                              <span className="text-emerald-600 dark:text-emerald-400">L₁</span>sin(<span className="text-emerald-600 dark:text-emerald-400">θ₁</span>) + <span className="text-cyan-600 dark:text-cyan-400">L₂</span>sin(<span className="text-emerald-600 dark:text-emerald-400">θ₁</span>+<span className="text-cyan-600 dark:text-cyan-400">θ₂</span>)
                            </p>
                          </div>
                        </div>

                        {/* Current Values */}
                        <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase">Current Values</p>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">θ₁</span>
                              <span className="font-mono text-emerald-600 dark:text-emerald-400">{fmt(theta1)}°</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">θ₂</span>
                              <span className="font-mono text-cyan-600 dark:text-cyan-400">{fmt(theta2)}°</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">x</span>
                              <span className="font-mono">{fmt(arm.ee.x)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">y</span>
                              <span className="font-mono">{fmt(arm.ee.y)}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <span className="text-[10px] text-muted-foreground">Reach:</span>
                            <Badge
                              variant="outline"
                              className={`text-[9px] ${
                                Math.sqrt(arm.ee.x ** 2 + arm.ee.y ** 2) <= maxReach && Math.sqrt(arm.ee.x ** 2 + arm.ee.y ** 2) >= minReach
                                  ? 'border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                                  : 'border-red-500/30 text-red-700 dark:text-red-300'
                              }`}
                            >
                              {Math.sqrt(arm.ee.x ** 2 + arm.ee.y ** 2) <= maxReach && Math.sqrt(arm.ee.x ** 2 + arm.ee.y ** 2) >= minReach ? '✓ Reachable' : '✗ Unreachable'}
                            </Badge>
                          </div>
                        </div>

                        {/* Jacobian Matrix */}
                        <div className="bg-muted/50 rounded-lg p-3 space-y-1.5">
                          <p className="text-[10px] font-semibold text-muted-foreground uppercase">Jacobian Matrix</p>
                          <div className="font-mono text-[11px] space-y-0.5">
                            <p className="flex gap-2">
                              <span className="text-muted-foreground">│</span>
                              <span className="w-16 text-right">{fmt(J[0][0])}</span>
                              <span className="w-16 text-right">{fmt(J[0][1])}</span>
                              <span className="text-muted-foreground">│</span>
                            </p>
                            <p className="flex gap-2">
                              <span className="text-muted-foreground">│</span>
                              <span className="w-16 text-right">{fmt(J[1][0])}</span>
                              <span className="w-16 text-right">{fmt(J[1][1])}</span>
                              <span className="text-muted-foreground">│</span>
                            </p>
                          </div>
                          <p className="text-[9px] text-muted-foreground mt-1">
                            det(J) = {fmt(J[0][0] * J[1][1] - J[0][1] * J[1][0])}
                            {Math.abs(J[0][0] * J[1][1] - J[0][1] * J[1][0]) < 1 && (
                              <span className="text-amber-500 ml-1">⚠ Near singularity</span>
                            )}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
