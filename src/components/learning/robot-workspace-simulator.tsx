'use client'

import { useState, useCallback, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw, Play, Pause, Target, Move, Info, Zap } from 'lucide-react'

interface TrailPoint {
  x: number
  y: number
  opacity: number
}

export function RobotWorkspaceSimulator({ defaultMode = 'fk' }: { defaultMode?: 'fk' | 'ik' }) {
  const [mode, setMode] = useState<'fk' | 'ik'>(defaultMode)
  const [theta1, setTheta1State] = useState(45)
  const [theta2, setTheta2State] = useState(30)
  const [l1, setL1State] = useState(100)
  const [l2, setL2State] = useState(80)
  const [trail, setTrail] = useState<TrailPoint[]>([])
  const [ikTarget, setIkTarget] = useState<{ x: number; y: number } | null>(null)
  const [ikSolution, setIkSolution] = useState<{ t1: number; t2: number } | null>(null)
  const [ikError, setIkError] = useState('')
  const [animating, setAnimating] = useState(false)
  const [showWorkspace, setShowWorkspace] = useState(true)
  const svgRef = useRef<SVGSVGElement>(null)

  // SVG dimensions
  const width = 600
  const height = 400
  const originX = width / 2
  const originY = height / 2

  // Forward Kinematics calculation
  const fkCalc = useCallback((t1Deg: number, t2Deg: number, link1: number, link2: number) => {
    const t1 = (t1Deg * Math.PI) / 180
    const t2 = (t2Deg * Math.PI) / 180
    const x1 = link1 * Math.cos(t1)
    const y1 = link1 * Math.sin(t1)
    const x2 = x1 + link2 * Math.cos(t1 + t2)
    const y2 = y1 + link2 * Math.sin(t1 + t2)
    return { j1: { x: x1, y: y1 }, ee: { x: x2, y: y2 } }
  }, [])

  // Inverse Kinematics calculation
  const ikCalc = useCallback((tx: number, ty: number, link1: number, link2: number) => {
    const d = Math.sqrt(tx * tx + ty * ty)
    const maxReach = link1 + link2
    const minReach = Math.abs(link1 - link2)

    if (d > maxReach) {
      return { error: 'Target is out of reach!', solutions: [] }
    }
    if (d < minReach) {
      return { error: 'Target too close to base!', solutions: [] }
    }

    const cosT2 = (d * d - link1 * link1 - link2 * link2) / (2 * link1 * link2)
    const clampedCos = Math.max(-1, Math.min(1, cosT2))

    const t2a = Math.acos(clampedCos)
    const t2b = -t2a

    const k1a = link1 + link2 * Math.cos(t2a)
    const k2a = link2 * Math.sin(t2a)
    const t1a = Math.atan2(ty, tx) - Math.atan2(k2a, k1a)

    const k1b = link1 + link2 * Math.cos(t2b)
    const k2b = link2 * Math.sin(t2b)
    const t1b = Math.atan2(ty, tx) - Math.atan2(k2b, k1b)

    return {
      error: '',
      solutions: [
        { t1: (t1a * 180) / Math.PI, t2: (t2a * 180) / Math.PI },
        { t1: (t1b * 180) / Math.PI, t2: (t2b * 180) / Math.PI },
      ],
    }
  }, [])

  // Add trail point helper (called from event handlers, not effects)
  const addTrailPoint = useCallback((eeX: number, eeY: number) => {
    setTrail(prev => {
      const newTrail = [...prev, { x: eeX, y: eeY, opacity: 1 }]
      const faded = newTrail.map((p, i) => ({
        ...p,
        opacity: Math.max(0, 1 - (newTrail.length - 1 - i) * 0.015),
      }))
      return faded.slice(-200)
    })
  }, [])

  // Wrapper setters that also update trail
  const setTheta1 = useCallback((v: number) => {
    const { ee } = fkCalc(v, theta2, l1, l2)
    setTheta1State(v)
    addTrailPoint(ee.x, ee.y)
  }, [theta2, l1, l2, fkCalc, addTrailPoint])

  const setTheta2 = useCallback((v: number) => {
    const { ee } = fkCalc(theta1, v, l1, l2)
    setTheta2State(v)
    addTrailPoint(ee.x, ee.y)
  }, [theta1, l1, l2, fkCalc, addTrailPoint])

  const setL1 = useCallback((v: number) => {
    const { ee } = fkCalc(theta1, theta2, v, l2)
    setL1State(v)
    addTrailPoint(ee.x, ee.y)
  }, [theta1, theta2, l2, fkCalc, addTrailPoint])

  const setL2 = useCallback((v: number) => {
    const { ee } = fkCalc(theta1, theta2, l1, v)
    setL2State(v)
    addTrailPoint(ee.x, ee.y)
  }, [theta1, theta2, l1, fkCalc, addTrailPoint])

  // Current FK positions
  const { j1, ee } = fkCalc(theta1, theta2, l1, l2)

  // Convert world coords to SVG coords (Y flipped)
  const toSvg = (wx: number, wy: number) => ({
    x: originX + wx,
    y: originY - wy,
  })

  const j1Svg = toSvg(j1.x, j1.y)
  const eeSvg = toSvg(ee.x, ee.y)
  const originSvg = { x: originX, y: originY }

  // Handle canvas click for IK mode
  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (mode !== 'ik') return
      const svg = svgRef.current
      if (!svg) return

      const rect = svg.getBoundingClientRect()
      const scaleX = width / rect.width
      const scaleY = height / rect.height
      const svgX = (e.clientX - rect.left) * scaleX
      const svgY = (e.clientY - rect.top) * scaleY

      const worldX = svgX - originX
      const worldY = -(svgY - originY)

      setIkTarget({ x: worldX, y: worldY })
      setIkError('')

      const result = ikCalc(worldX, worldY, l1, l2)
      if (result.error) {
        setIkError(result.error)
        setIkSolution(null)
      } else if (result.solutions.length > 0) {
        setIkSolution(result.solutions[0])
        // Animate to solution
        setAnimating(true)
        const target = result.solutions[0]
        const startT1 = theta1
        const startT2 = theta2
        const duration = 500
        const startTime = Date.now()

        const animateStep = () => {
          const elapsed = Date.now() - startTime
          const progress = Math.min(1, elapsed / duration)
          const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic

          const newT1 = startT1 + (target.t1 - startT1) * eased
          const newT2 = startT2 + (target.t2 - startT2) * eased
          setTheta1State(newT1)
          setTheta2State(newT2)

          // Update trail during animation
          const { ee: animEe } = fkCalc(newT1, newT2, l1, l2)
          addTrailPoint(animEe.x, animEe.y)

          if (progress < 1) {
            requestAnimationFrame(animateStep)
          } else {
            setAnimating(false)
          }
        }
        requestAnimationFrame(animateStep)
      }
    },
    [mode, l1, l2, ikCalc, theta1, theta2, fkCalc, addTrailPoint]
  )

  // Reset
  const handleReset = () => {
    setTheta1State(45)
    setTheta2State(30)
    setTrail([])
    setIkTarget(null)
    setIkSolution(null)
    setIkError('')
    setAnimating(false)
  }

  // Preset handler
  const handlePreset = (t1: number, t2: number) => {
    setTheta1State(t1)
    setTheta2State(t2)
    const { ee: presetEe } = fkCalc(t1, t2, l1, l2)
    addTrailPoint(presetEe.x, presetEe.y)
  }

  // Workspace area calculation
  const workspaceOuter = Math.PI * (l1 + l2) * (l1 + l2)
  const workspaceInner = Math.PI * Math.abs(l1 - l2) * Math.abs(l1 - l2)
  const workspaceArea = Math.round(workspaceOuter - workspaceInner)

  // Distance from origin
  const distFromOrigin = Math.sqrt(ee.x * ee.x + ee.y * ee.y).toFixed(1)

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                Robot Workspace Simulator
              </CardTitle>
              <CardDescription className="text-xs mt-1">
                {mode === 'fk'
                  ? 'Control joint angles to see Forward Kinematics in action'
                  : 'Click on the workspace to set a target — Inverse Kinematics will solve it'}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={mode === 'fk' ? 'default' : 'outline'}
                onClick={() => setMode('fk')}
                className="text-xs gap-1"
              >
                <Move className="h-3 w-3" /> FK Mode
              </Button>
              <Button
                size="sm"
                variant={mode === 'ik' ? 'default' : 'outline'}
                onClick={() => setMode('ik')}
                className="text-xs gap-1"
              >
                <Target className="h-3 w-3" /> IK Mode
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4">
            {/* SVG Canvas */}
            <div className="flex-1 min-w-0">
              <div className="relative bg-muted/30 rounded-xl border overflow-hidden">
                <svg
                  ref={svgRef}
                  viewBox={`0 0 ${width} ${height}`}
                  className="w-full h-auto"
                  onClick={handleCanvasClick}
                  style={{ cursor: mode === 'ik' ? 'crosshair' : 'default' }}
                >
                  {/* Grid */}
                  <defs>
                    <pattern id="simGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.1" />
                    </pattern>
                  </defs>
                  <rect width={width} height={height} fill="url(#simGrid)" />

                  {/* Axes */}
                  <line x1={originX - 200} y1={originY} x2={originX + 200} y2={originY} stroke="hsl(0 80% 60%)" strokeWidth="1" opacity="0.4" />
                  <line x1={originX} y1={originY + 180} x2={originX} y2={originY - 180} stroke="hsl(140 70% 40%)" strokeWidth="1" opacity="0.4" />
                  <text x={originX + 205} y={originY + 4} fill="hsl(0 80% 60%)" fontSize="11" fontWeight="bold" opacity="0.6">X</text>
                  <text x={originX - 8} y={originY - 185} fill="hsl(140 70% 40%)" fontSize="11" fontWeight="bold" opacity="0.6">Y</text>

                  {/* Workspace boundary */}
                  {showWorkspace && (
                    <g opacity="0.15">
                      <circle
                        cx={originX}
                        cy={originY}
                        r={l1 + l2}
                        fill="none"
                        stroke="hsl(var(--primary))"
                        strokeWidth="1.5"
                        strokeDasharray="6,4"
                      />
                      {Math.abs(l1 - l2) > 5 && (
                        <circle
                          cx={originX}
                          cy={originY}
                          r={Math.abs(l1 - l2)}
                          fill="none"
                          stroke="hsl(var(--primary))"
                          strokeWidth="1"
                          strokeDasharray="4,4"
                        />
                      )}
                      <circle cx={originX} cy={originY} r={l1 + l2} fill="hsl(var(--primary))" opacity="0.03" />
                    </g>
                  )}

                  {/* IK Target */}
                  {ikTarget && mode === 'ik' && (
                    <g>
                      <circle
                        cx={originX + ikTarget.x}
                        cy={originY - ikTarget.y}
                        r="6"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="2"
                      >
                        <animate attributeName="r" values="6;10;6" dur="1.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
                      </circle>
                      <circle cx={originX + ikTarget.x} cy={originY - ikTarget.y} r="3" fill="#f59e0b" />
                      <line x1={originX + ikTarget.x - 12} y1={originY - ikTarget.y} x2={originX + ikTarget.x + 12} y2={originY - ikTarget.y} stroke="#f59e0b" strokeWidth="0.5" opacity="0.5" />
                      <line x1={originX + ikTarget.x} y1={originY - ikTarget.y - 12} x2={originX + ikTarget.x} y2={originY - ikTarget.y + 12} stroke="#f59e0b" strokeWidth="0.5" opacity="0.5" />
                    </g>
                  )}

                  {/* Trail points */}
                  {trail.map((point, i) => {
                    const svgP = toSvg(point.x, point.y)
                    return (
                      <circle
                        key={i}
                        cx={svgP.x}
                        cy={svgP.y}
                        r="1.5"
                        fill="hsl(var(--chart-4))"
                        opacity={point.opacity * 0.5}
                      />
                    )
                  })}

                  {/* Link 1 */}
                  <line x1={originSvg.x} y1={originSvg.y} x2={j1Svg.x} y2={j1Svg.y} stroke="hsl(var(--primary))" strokeWidth="6" strokeLinecap="round" opacity="0.85" />

                  {/* Link 2 */}
                  <line x1={j1Svg.x} y1={j1Svg.y} x2={eeSvg.x} y2={eeSvg.y} stroke="hsl(var(--chart-2))" strokeWidth="4" strokeLinecap="round" opacity="0.85" />

                  {/* Base joint */}
                  <circle cx={originSvg.x} cy={originSvg.y} r="8" fill="hsl(var(--primary))" opacity="0.3" />
                  <circle cx={originSvg.x} cy={originSvg.y} r="5" fill="hsl(var(--primary))" />

                  {/* Joint 1 */}
                  <circle cx={j1Svg.x} cy={j1Svg.y} r="6" fill="hsl(var(--chart-2))" opacity="0.3" />
                  <circle cx={j1Svg.x} cy={j1Svg.y} r="4" fill="hsl(var(--chart-2))" />

                  {/* End effector */}
                  <circle cx={eeSvg.x} cy={eeSvg.y} r="5" fill="hsl(var(--chart-4))" opacity="0.3">
                    <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={eeSvg.x} cy={eeSvg.y} r="3" fill="hsl(var(--chart-4))" />

                  {/* Angle arc for theta1 */}
                  <path d={describeArc(originSvg.x, originSvg.y, 30, 0, -theta1)} fill="none" stroke="hsl(var(--primary))" strokeWidth="1.5" opacity="0.5" />
                  <text x={originSvg.x + 38 * Math.cos((-theta1 / 2) * (Math.PI / 180))} y={originSvg.y + 38 * Math.sin((-theta1 / 2) * (Math.PI / 180))} fill="hsl(var(--primary))" fontSize="9" fontWeight="bold" opacity="0.7">θ₁</text>

                  {/* Angle arc for theta2 */}
                  <path d={describeArc(j1Svg.x, j1Svg.y, 22, -theta1, -(theta1 + theta2))} fill="none" stroke="hsl(var(--chart-2))" strokeWidth="1.5" opacity="0.5" />
                  <text x={j1Svg.x + 30 * Math.cos((-(theta1 + theta2 / 2)) * (Math.PI / 180))} y={j1Svg.y + 30 * Math.sin((-(theta1 + theta2 / 2)) * (Math.PI / 180))} fill="hsl(var(--chart-2))" fontSize="9" fontWeight="bold" opacity="0.7">θ₂</text>

                  {/* Coordinate display */}
                  <text x="10" y={height - 10} fill="currentColor" fontSize="10" opacity="0.5" fontFamily="monospace">EE: ({ee.x.toFixed(1)}, {ee.y.toFixed(1)})</text>
                </svg>

                {/* Mode indicator overlay */}
                <div className="absolute top-2 left-2">
                  <Badge variant="outline" className={`text-[10px] ${mode === 'fk' ? 'border-primary/30 text-primary bg-primary/5' : 'border-amber-500/30 text-amber-600 dark:text-amber-400 bg-amber-500/5'}`}>
                    {mode === 'fk' ? 'Forward Kinematics' : 'Inverse Kinematics'}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Control Panel */}
            <div className="lg:w-64 space-y-4">
              {/* Joint Angles */}
              <Card className="border-primary/20">
                <CardContent className="p-4 space-y-4">
                  <h4 className="text-sm font-semibold flex items-center gap-1.5">
                    <Move className="h-3.5 w-3.5 text-primary" /> Joint Angles
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-muted-foreground">θ₁ (Base)</label>
                        <span className="text-xs font-mono font-medium text-primary">{theta1.toFixed(1)}°</span>
                      </div>
                      <Slider value={[theta1]} onValueChange={([v]) => setTheta1(v)} min={-180} max={180} step={1} disabled={animating} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-muted-foreground">θ₂ (Elbow)</label>
                        <span className="text-xs font-mono font-medium text-[hsl(var(--chart-2))]">{theta2.toFixed(1)}°</span>
                      </div>
                      <Slider value={[theta2]} onValueChange={([v]) => setTheta2(v)} min={-180} max={180} step={1} disabled={animating} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Link Lengths */}
              <Card className="border-chart-2/20">
                <CardContent className="p-4 space-y-3">
                  <h4 className="text-sm font-semibold flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 text-[hsl(var(--chart-2))]" /> Link Lengths
                  </h4>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs text-muted-foreground">L₁</label>
                      <span className="text-xs font-mono font-medium">{l1}</span>
                    </div>
                    <Slider value={[l1]} onValueChange={([v]) => setL1(v)} min={40} max={150} step={5} disabled={animating} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs text-muted-foreground">L₂</label>
                      <span className="text-xs font-mono font-medium">{l2}</span>
                    </div>
                    <Slider value={[l2]} onValueChange={([v]) => setL2(v)} min={30} max={120} step={5} disabled={animating} />
                  </div>
                </CardContent>
              </Card>

              {/* Info Display */}
              <Card>
                <CardContent className="p-4 space-y-2">
                  <h4 className="text-sm font-semibold flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-amber-500" /> Status
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-muted/50 rounded-lg p-2">
                      <p className="text-muted-foreground">End Effector</p>
                      <p className="font-mono font-medium">({ee.x.toFixed(1)}, {ee.y.toFixed(1)})</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Distance</p>
                      <p className="font-mono font-medium">{distFromOrigin}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Workspace</p>
                      <p className="font-mono font-medium">{workspaceArea.toLocaleString()}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Max Reach</p>
                      <p className="font-mono font-medium">{l1 + l2}</p>
                    </div>
                  </div>

                  {/* IK Error */}
                  <AnimatePresence>
                    {ikError && (
                      <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-2 text-xs text-red-600 dark:text-red-400">
                        ⚠️ {ikError}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* IK Solution info */}
                  {ikSolution && mode === 'ik' && (
                    <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-2 text-xs">
                      <p className="text-amber-600 dark:text-amber-400 font-medium">IK Solution Found</p>
                      <p className="text-muted-foreground mt-0.5">θ₁={ikSolution.t1.toFixed(1)}°, θ₂={ikSolution.t2.toFixed(1)}°</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Controls */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 text-xs gap-1" onClick={handleReset}>
                  <RotateCcw className="h-3 w-3" /> Reset
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs gap-1" onClick={() => setShowWorkspace(!showWorkspace)}>
                  {showWorkspace ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {showWorkspace ? 'Hide' : 'Show'} Boundary
                </Button>
              </div>

              {/* Quick presets */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Quick Presets</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { label: 'Home', t1: 45, t2: 30 },
                    { label: 'Reach Right', t1: 0, t2: 0 },
                    { label: 'Folded', t1: 90, t2: -150 },
                    { label: 'Extended', t1: 45, t2: 0 },
                    { label: 'Left Reach', t1: 150, t2: 20 },
                    { label: 'Up Reach', t1: 90, t2: 0 },
                  ].map((preset) => (
                    <Button key={preset.label} variant="outline" size="sm" className="text-[10px] h-7" onClick={() => handlePreset(preset.t1, preset.t2)}>
                      {preset.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Helper: SVG arc path description
function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArcFlag = Math.abs(endAngle - startAngle) > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}
