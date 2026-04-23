'use client'

import { modules } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Radar, Target } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'

// Difficulty dimensions for the radar chart
const DIMENSIONS = [
  'Mathematical\nComplexity',
  'Code\nRequirements',
  'Conceptual\nDepth',
  'Practical\nApplication',
  'Prerequisite\nKnowledge',
]

// Difficulty data per module (values 0-100)
const MODULE_DIFFICULTY: Record<string, number[]> = {
  'module-1': [25, 10, 30, 20, 15], // Intro - low across the board
  'module-2': [35, 15, 40, 45, 25], // Components - moderate
  'module-3': [80, 20, 70, 55, 60], // Motion Analysis - high math
  'module-4': [95, 30, 85, 65, 75], // Manipulator Kinematics - highest math
  'module-5': [60, 35, 55, 70, 50], // Trajectory Planning - moderate-high
  'module-6': [40, 50, 50, 75, 40], // Actuators & Feedback - practical focus
  'module-7': [45, 90, 60, 85, 45], // Embedded Systems - high code
  'module-8': [70, 80, 75, 95, 80], // Mini Project - all around high
}

const MODULE_COLORS: Record<string, { fill: string; stroke: string; text: string; bg: string }> = {
  'module-1': { fill: 'rgba(16,185,129,0.12)', stroke: '#10b981', text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' },
  'module-2': { fill: 'rgba(20,184,166,0.12)', stroke: '#14b8a6', text: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-500/10' },
  'module-3': { fill: 'rgba(6,182,212,0.12)', stroke: '#06b6d4', text: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-500/10' },
  'module-4': { fill: 'rgba(14,165,233,0.12)', stroke: '#0ea5e9', text: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-500/10' },
  'module-5': { fill: 'rgba(245,158,11,0.12)', stroke: '#f59e0b', text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10' },
  'module-6': { fill: 'rgba(249,115,22,0.12)', stroke: '#f97316', text: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-500/10' },
  'module-7': { fill: 'rgba(244,63,94,0.12)', stroke: '#f43f5e', text: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10' },
  'module-8': { fill: 'rgba(139,92,246,0.12)', stroke: '#8b5cf6', text: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-500/10' },
}

// Compute SVG polygon points for a radar shape
function getRadarPoints(values: number[], cx: number, cy: number, radius: number): string {
  const n = values.length
  return values.map((val, i) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2
    const r = (val / 100) * radius
    const x = cx + r * Math.cos(angle)
    const y = cy + r * Math.sin(angle)
    return `${x},${y}`
  }).join(' ')
}

// Get position for axis label
function getLabelPosition(
  index: number,
  total: number,
  cx: number,
  cy: number,
  radius: number,
  offset: number
): { x: number; y: number; anchor: string } {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2
  const x = cx + (radius + offset) * Math.cos(angle)
  const y = cy + (radius + offset) * Math.sin(angle)
  let anchor = 'middle'
  if (Math.abs(Math.cos(angle)) > 0.3) {
    anchor = Math.cos(angle) > 0 ? 'start' : 'end'
  }
  return { x, y, anchor }
}

export function DifficultyRadar() {
  const [hoveredModule, setHoveredModule] = useState<string | null>(null)

  const chartSize = 320
  const cx = chartSize / 2
  const cy = chartSize / 2
  const maxRadius = 120
  const gridLevels = [20, 40, 60, 80, 100]

  // Axis endpoints for the 5 dimensions
  const axisEndpoints = useMemo(() => {
    return DIMENSIONS.map((_, i) => {
      const angle = (Math.PI * 2 * i) / DIMENSIONS.length - Math.PI / 2
      return {
        x: cx + maxRadius * Math.cos(angle),
        y: cy + maxRadius * Math.sin(angle),
      }
    })
  }, [cx, cy, maxRadius])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-sky-500/20 to-cyan-500/20 flex items-center justify-center">
          <Radar className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
        </div>
        <h2 className="text-lg font-semibold">Topic Difficulty Radar</h2>
        <span className="text-xs text-muted-foreground hidden sm:inline">5-dimension analysis across modules</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500" />
          <CardContent className="p-4 flex justify-center">
            <svg
              viewBox={`0 0 ${chartSize} ${chartSize}`}
              className="w-full max-w-md"
              style={{ fontFamily: 'inherit' }}
            >
              {/* Grid circles */}
              {gridLevels.map((level) => {
                const r = (level / 100) * maxRadius
                return (
                  <circle
                    key={level}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.1"
                  />
                )
              })}

              {/* Axis lines */}
              {axisEndpoints.map((ep, i) => (
                <line
                  key={i}
                  x1={cx}
                  y1={cy}
                  x2={ep.x}
                  y2={ep.y}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.15"
                />
              ))}

              {/* Grid level labels */}
              {gridLevels.map((level) => {
                const r = (level / 100) * maxRadius
                return (
                  <text
                    key={level}
                    x={cx + 4}
                    y={cy - r + 3}
                    fontSize="7"
                    fill="currentColor"
                    opacity="0.3"
                  >
                    {level}
                  </text>
                )
              })}

              {/* Module polygons */}
              {modules.map((mod) => {
                const values = MODULE_DIFFICULTY[mod.id] || [50, 50, 50, 50, 50]
                const colors = MODULE_COLORS[mod.id]
                const isHovered = hoveredModule === mod.id
                const opacity = hoveredModule ? (isHovered ? 0.4 : 0.06) : 0.15
                const strokeOpacity = hoveredModule ? (isHovered ? 1 : 0.15) : 0.6
                const strokeWidth = isHovered ? 2.5 : 1.5

                return (
                  <motion.polygon
                    key={mod.id}
                    points={getRadarPoints(values, cx, cy, maxRadius)}
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={strokeWidth}
                    fillOpacity={opacity}
                    strokeOpacity={strokeOpacity}
                    strokeLinejoin="round"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{ cursor: 'pointer', transition: 'fill-opacity 0.2s, stroke-opacity 0.2s, stroke-width 0.2s' }}
                    onMouseEnter={() => setHoveredModule(mod.id)}
                    onMouseLeave={() => setHoveredModule(null)}
                  />
                )
              })}

              {/* Axis labels */}
              {DIMENSIONS.map((label, i) => {
                const pos = getLabelPosition(i, DIMENSIONS.length, cx, cy, maxRadius, 20)
                const lines = label.split('\n')
                return (
                  <g key={i}>
                    {lines.map((line, li) => (
                      <text
                        key={li}
                        x={pos.x}
                        y={pos.y + li * 10 - (lines.length > 1 ? 5 : 0)}
                        textAnchor={pos.anchor}
                        fontSize="8"
                        fill="currentColor"
                        opacity="0.6"
                        fontWeight="500"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                )
              })}
            </svg>
          </CardContent>
        </Card>

        {/* Module Legend / Details */}
        <Card className="overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Target className="h-4 w-4 text-sky-500" />
              Module Difficulty
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {modules.map((mod, idx) => {
              const colors = MODULE_COLORS[mod.id]
              const values = MODULE_DIFFICULTY[mod.id] || [50, 50, 50, 50, 50]
              const avgDifficulty = Math.round(values.reduce((a, b) => a + b, 0) / values.length)
              const isHovered = hoveredModule === mod.id

              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`flex items-center gap-2.5 p-2 rounded-lg transition-all cursor-pointer ${
                    isHovered ? 'bg-muted/60 shadow-sm' : 'hover:bg-muted/30'
                  }`}
                  onMouseEnter={() => setHoveredModule(mod.id)}
                  onMouseLeave={() => setHoveredModule(null)}
                >
                  {/* Color dot */}
                  <div
                    className="h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: colors.stroke }}
                  />
                  {/* Module info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{mod.title}</p>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-1.5 space-y-1"
                      >
                        {DIMENSIONS.map((dim, i) => {
                          const shortDim = dim.replace('\n', ' ')
                          return (
                            <div key={i} className="flex items-center justify-between text-[9px]">
                              <span className="text-muted-foreground">{shortDim}</span>
                              <div className="flex items-center gap-1.5">
                                <div className="w-12 h-1 bg-muted/40 rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full"
                                    style={{
                                      width: `${values[i]}%`,
                                      backgroundColor: colors.stroke,
                                    }}
                                  />
                                </div>
                                <span className="font-medium w-6 text-right">{values[i]}</span>
                              </div>
                            </div>
                          )
                        })}
                      </motion.div>
                    )}
                  </div>
                  {/* Average badge */}
                  <Badge
                    variant="outline"
                    className={`text-[9px] shrink-0 ${avgDifficulty >= 70 ? 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20' : avgDifficulty >= 45 ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'}`}
                  >
                    {avgDifficulty}%
                  </Badge>
                </motion.div>
              )
            })}

            {/* Overall legend */}
            <div className="pt-3 mt-2 border-t space-y-1.5">
              <p className="text-[10px] text-muted-foreground font-medium">Difficulty Legend</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-[9px] text-muted-foreground">Easy (&lt;45%)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-amber-500" />
                  <span className="text-[9px] text-muted-foreground">Medium (45-70%)</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <span className="text-[9px] text-muted-foreground">Hard (&gt;70%)</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
