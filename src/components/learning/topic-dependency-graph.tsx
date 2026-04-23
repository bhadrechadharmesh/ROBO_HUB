'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import {
  Bot, Cpu, Move3d, Calculator, Route, Gauge, CircuitBoard, Rocket,
  CheckCircle2, Lock, ChevronRight
} from 'lucide-react'

const moduleIcons: Record<string, React.ReactNode> = {
  'Bot': <Bot className="h-5 w-5" />,
  'Cpu': <Cpu className="h-5 w-5" />,
  'Move3d': <Move3d className="h-5 w-5" />,
  'Calculator': <Calculator className="h-5 w-5" />,
  'Route': <Route className="h-5 w-5" />,
  'Gauge': <Gauge className="h-5 w-5" />,
  'CircuitBoard': <CircuitBoard className="h-5 w-5" />,
  'Rocket': <Rocket className="h-5 w-5" />,
}

const moduleColorMap: Record<string, { fill: string; stroke: string; text: string; bg: string; border: string; glow: string }> = {
  'emerald': { fill: '#10b981', stroke: '#059669', text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/40', glow: 'shadow-emerald-500/30' },
  'teal': { fill: '#14b8a6', stroke: '#0d9488', text: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-500/10', border: 'border-teal-500/40', glow: 'shadow-teal-500/30' },
  'cyan': { fill: '#06b6d4', stroke: '#0891b2', text: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/40', glow: 'shadow-cyan-500/30' },
  'sky': { fill: '#0ea5e9', stroke: '#0284c7', text: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/40', glow: 'shadow-sky-500/30' },
  'amber': { fill: '#f59e0b', stroke: '#d97706', text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/40', glow: 'shadow-amber-500/30' },
  'orange': { fill: '#f97316', stroke: '#ea580c', text: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/40', glow: 'shadow-orange-500/30' },
  'rose': { fill: '#f43f5e', stroke: '#e11d48', text: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/40', glow: 'shadow-rose-500/30' },
  'violet': { fill: '#8b5cf6', stroke: '#7c3aed', text: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/40', glow: 'shadow-violet-500/30' },
}

// Dependency chain: each module depends on the previous ones
const dependencies: Record<number, number[]> = {
  0: [],
  1: [0],
  2: [1],
  3: [2],
  4: [2, 3],
  5: [2],
  6: [5],
  7: [4, 6],
}

export function TopicDependencyGraph() {
  const { completedTopics, setCurrentTopic } = useAppStore()
  const [hoveredModule, setHoveredModule] = useState<number | null>(null)
  const [tooltipModule, setTooltipModule] = useState<number | null>(null)

  // Compute module completion data
  const moduleData = useMemo(() => {
    return modules.map((mod, idx) => {
      const completedInModule = mod.topics.filter(t => completedTopics.has(t)).length
      const pct = mod.topics.length > 0 ? Math.round((completedInModule / mod.topics.length) * 100) : 0
      const isCompleted = completedInModule === mod.topics.length && mod.topics.length > 0
      const isLocked = dependencies[idx].length > 0 && dependencies[idx].some(depIdx => {
        const depMod = modules[depIdx]
        const depCompleted = depMod.topics.filter(t => completedTopics.has(t)).length
        return depCompleted < depMod.topics.length
      })
      const firstIncompleteTopic = mod.topics.find(t => !completedTopics.has(t)) || mod.topics[0]
      return {
        ...mod,
        idx,
        completedInModule,
        pct,
        isCompleted,
        isLocked,
        firstIncompleteTopic,
      }
    })
  }, [completedTopics])

  // Find current module (first incomplete, unlocked)
  const currentModuleIdx = moduleData.findIndex(m => !m.isCompleted && !m.isLocked)

  // Get highlighted dependency chain
  const getHighlightChain = (modIdx: number): Set<number> => {
    const chain = new Set<number>()
    const addDeps = (idx: number) => {
      chain.add(idx)
      dependencies[idx].forEach(dep => addDeps(dep))
    }
    addDeps(modIdx)
    return chain
  }

  const highlightChain = hoveredModule !== null ? getHighlightChain(hoveredModule) : null

  const handleModuleClick = (modIdx: number) => {
    const mod = moduleData[modIdx]
    if (mod.isLocked) return
    if (mod.firstIncompleteTopic) {
      setCurrentTopic(mod.firstIncompleteTopic as TopicId)
    }
  }

  // Layout: horizontal on desktop, vertical on mobile
  // SVG-based for desktop, card-based for mobile

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-6">
        <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center">
          <Route className="h-3.5 w-3.5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Learning Path</h2>
          <p className="text-xs text-muted-foreground">Your journey through the modules</p>
        </div>
      </div>

      {/* Desktop SVG Graph */}
      <div className="hidden md:block">
        <DesktopGraph
          moduleData={moduleData}
          currentModuleIdx={currentModuleIdx}
          hoveredModule={hoveredModule}
          highlightChain={highlightChain}
          tooltipModule={tooltipModule}
          setHoveredModule={setHoveredModule}
          setTooltipModule={setTooltipModule}
          handleModuleClick={handleModuleClick}
        />
      </div>

      {/* Mobile Vertical Layout */}
      <div className="md:hidden">
        <MobileGraph
          moduleData={moduleData}
          currentModuleIdx={currentModuleIdx}
          hoveredModule={hoveredModule}
          highlightChain={highlightChain}
          setHoveredModule={setHoveredModule}
          handleModuleClick={handleModuleClick}
        />
      </div>
    </section>
  )
}

interface ModuleDataItem {
  idx: number
  id: string
  title: string
  icon: string
  color: string
  topics: TopicId[]
  completedInModule: number
  pct: number
  isCompleted: boolean
  isLocked: boolean
  firstIncompleteTopic: TopicId
}

function DesktopGraph({
  moduleData,
  currentModuleIdx,
  hoveredModule,
  highlightChain,
  tooltipModule,
  setHoveredModule,
  setTooltipModule,
  handleModuleClick,
}: {
  moduleData: ModuleDataItem[]
  currentModuleIdx: number
  hoveredModule: number | null
  highlightChain: Set<number> | null
  tooltipModule: number | null
  setHoveredModule: (idx: number | null) => void
  setTooltipModule: (idx: number | null) => void
  handleModuleClick: (idx: number) => void
}) {
  // 2 rows of 4 for horizontal layout
  const nodePositions = [
    { x: 120, y: 80 },   // Module 1 - top row
    { x: 320, y: 80 },   // Module 2
    { x: 520, y: 80 },   // Module 3
    { x: 720, y: 80 },   // Module 4
    { x: 620, y: 220 },  // Module 5 - bottom row
    { x: 420, y: 220 },  // Module 6
    { x: 220, y: 220 },  // Module 7
    { x: 420, y: 320 },  // Module 8
  ]

  const svgWidth = 840
  const svgHeight = 380
  const nodeW = 140
  const nodeH = 60

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="w-full h-auto"
        style={{ maxHeight: '400px' }}
      >
        <defs>
          {/* Animated dash pattern */}
          <pattern id="flowPattern" patternUnits="userSpaceOnUse" width="12" height="1">
            <line x1="0" y1="0" x2="8" y2="0" stroke="currentColor" strokeWidth="2" />
          </pattern>

          {/* Glow filters */}
          {modules.map((mod, idx) => {
            const colors = moduleColorMap[mod.color]
            return (
              <filter key={idx} id={`glow-${idx}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feFlood floodColor={colors?.fill || '#10b981'} floodOpacity="0.3" />
                <feComposite in2="blur" operator="in" />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            )
          })}

          {/* Green glow for completed */}
          <filter id="glow-completed" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feFlood floodColor="#10b981" floodOpacity="0.4" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        {Object.entries(dependencies).map(([toIdx, fromIdxs]) =>
          fromIdxs.map((fromIdx) => {
            const from = nodePositions[fromIdx]
            const to = nodePositions[Number(toIdx)]
            if (!from || !to) return null

            const fromX = from.x + nodeW / 2
            const fromY = from.y + nodeH / 2
            const toX = to.x - nodeW / 2
            const toY = to.y + nodeH / 2

            const isHighlighted = highlightChain?.has(Number(toIdx)) && highlightChain?.has(fromIdx)
            const isCompletedLine = moduleData[fromIdx].isCompleted && moduleData[Number(toIdx)].isCompleted

            return (
              <g key={`${fromIdx}-${toIdx}`}>
                <line
                  x1={from.x + nodeW / 2 + 10}
                  y1={fromY}
                  x2={to.x - nodeW / 2 - 10}
                  y2={toY}
                  stroke={isCompletedLine ? '#10b981' : isHighlighted ? moduleColorMap[modules[Number(toIdx)]?.color]?.fill || '#888' : '#444'}
                  strokeWidth={isHighlighted ? 2.5 : 1.5}
                  strokeDasharray={isCompletedLine ? 'none' : '6,4'}
                  opacity={isHighlighted ? 0.9 : 0.3}
                  className="transition-all duration-300"
                >
                  {!isCompletedLine && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to="-20"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  )}
                </line>
                {/* Arrow head */}
                <polygon
                  points={`${to.x - nodeW / 2 - 10},${toY - 4} ${to.x - nodeW / 2 - 10},${toY + 4} ${to.x - nodeW / 2 - 3},${toY}`}
                  fill={isCompletedLine ? '#10b981' : isHighlighted ? moduleColorMap[modules[Number(toIdx)]?.color]?.fill || '#888' : '#444'}
                  opacity={isHighlighted ? 0.9 : 0.3}
                  className="transition-all duration-300"
                />
              </g>
            )
          })
        )}

        {/* Module nodes */}
        {moduleData.map((mod) => {
          const pos = nodePositions[mod.idx]
          if (!pos) return null
          const colors = moduleColorMap[mod.color]
          const isCurrent = mod.idx === currentModuleIdx
          const isHovered = hoveredModule === mod.idx
          const isInChain = highlightChain?.has(mod.idx)

          return (
            <g
              key={mod.idx}
              onMouseEnter={() => { setHoveredModule(mod.idx); setTooltipModule(mod.idx) }}
              onMouseLeave={() => { setHoveredModule(null); setTooltipModule(null) }}
              onClick={() => handleModuleClick(mod.idx)}
              className="cursor-pointer"
              role="button"
              aria-label={`Module ${mod.idx + 1}: ${mod.title}`}
            >
              {/* Glow for completed */}
              {mod.isCompleted && (
                <rect
                  x={pos.x - nodeW / 2 - 2}
                  y={pos.y - nodeH / 2 - 2}
                  width={nodeW + 4}
                  height={nodeH + 4}
                  rx={14}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={2}
                  opacity={0.5}
                  filter="url(#glow-completed)"
                />
              )}

              {/* Pulse ring for current module */}
              {isCurrent && (
                <rect
                  x={pos.x - nodeW / 2 - 4}
                  y={pos.y - nodeH / 2 - 4}
                  width={nodeW + 8}
                  height={nodeH + 8}
                  rx={16}
                  fill="none"
                  stroke={colors?.fill || '#10b981'}
                  strokeWidth={2}
                  opacity={0.6}
                >
                  <animate
                    attributeName="opacity"
                    values="0.6;0.2;0.6"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="strokeWidth"
                    values="2;4;2"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </rect>
              )}

              {/* Main node rect */}
              <rect
                x={pos.x - nodeW / 2}
                y={pos.y - nodeH / 2}
                width={nodeW}
                height={nodeH}
                rx={12}
                fill={mod.isLocked ? '#1f2937' : mod.isCompleted ? '#064e3b' : '#1e293b'}
                stroke={
                  mod.isLocked ? '#374151' :
                  mod.isCompleted ? '#10b981' :
                  isHovered || isInChain ? (colors?.fill || '#888') : '#475569'
                }
                strokeWidth={isHovered || isInChain ? 2.5 : 1.5}
                className="transition-all duration-200"
                style={{ fill: mod.isLocked ? 'var(--muted)' : undefined }}
              />

              {/* Module number */}
              <text
                x={pos.x - nodeW / 2 + 16}
                y={pos.y - 6}
                fill={mod.isLocked ? '#6b7280' : colors?.fill || '#9ca3af'}
                fontSize="13"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                {String(mod.idx + 1).padStart(2, '0')}
              </text>

              {/* Module title - truncated */}
              <text
                x={pos.x - nodeW / 2 + 16}
                y={pos.y + 14}
                fill={mod.isLocked ? '#6b7280' : '#e5e7eb'}
                fontSize="10"
                fontWeight="600"
                fontFamily="sans-serif"
              >
                {mod.title.length > 18 ? mod.title.slice(0, 18) + '...' : mod.title}
              </text>

              {/* Completion percentage */}
              <text
                x={pos.x + nodeW / 2 - 16}
                y={pos.y - 2}
                fill={mod.isCompleted ? '#10b981' : mod.isLocked ? '#6b7280' : '#9ca3af'}
                fontSize="12"
                fontWeight="bold"
                fontFamily="sans-serif"
                textAnchor="end"
              >
                {mod.isLocked ? '🔒' : `${mod.pct}%`}
              </text>

              {/* Completed check */}
              {mod.isCompleted && (
                <text
                  x={pos.x + nodeW / 2 - 16}
                  y={pos.y + 16}
                  fill="#10b981"
                  fontSize="11"
                  fontFamily="sans-serif"
                  textAnchor="end"
                >
                  ✓ Done
                </text>
              )}

              {/* Progress bar */}
              {!mod.isLocked && !mod.isCompleted && (
                <rect
                  x={pos.x - nodeW / 2 + 16}
                  y={pos.y + nodeH / 2 - 12}
                  width={nodeW - 32}
                  height={4}
                  rx={2}
                  fill="#374151"
                />
              )}
              {!mod.isLocked && !mod.isCompleted && mod.pct > 0 && (
                <rect
                  x={pos.x - nodeW / 2 + 16}
                  y={pos.y + nodeH / 2 - 12}
                  width={(nodeW - 32) * mod.pct / 100}
                  height={4}
                  rx={2}
                  fill={colors?.fill || '#10b981'}
                />
              )}
            </g>
          )
        })}
      </svg>

      {/* Tooltip */}
      <AnimatePresence>
        {tooltipModule !== null && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            className="absolute top-2 right-2 bg-popover border rounded-xl shadow-xl p-3 max-w-[220px] z-20"
          >
            {(() => {
              const mod = moduleData[tooltipModule]
              const colors = moduleColorMap[mod.color]
              return (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`h-7 w-7 rounded-lg ${colors?.bg || 'bg-emerald-500/10'} flex items-center justify-center ${colors?.text || 'text-emerald-600'}`}>
                      {moduleIcons[mod.icon]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold leading-tight">{mod.title}</p>
                      <p className="text-[10px] text-muted-foreground">{mod.pct}% complete</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {mod.topics.map((topicId) => {
                      const topic = topics[topicId]
                      if (!topic) return null
                      const done = completedTopics.has(topicId)
                      return (
                        <div key={topicId} className="flex items-center gap-1.5 text-[10px]">
                          {done ? (
                            <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />
                          ) : (
                            <div className={`h-2 w-2 rounded-full ${done ? 'bg-emerald-500' : 'bg-muted-foreground/30'} shrink-0`} />
                          )}
                          <span className={done ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}>{topic.title}</span>
                        </div>
                      )
                    })}
                  </div>
                  {mod.isLocked && (
                    <div className="flex items-center gap-1 mt-2 text-[10px] text-amber-600 dark:text-amber-400">
                      <Lock className="h-3 w-3" />
                      <span>Complete prerequisites first</span>
                    </div>
                  )}
                </>
              )
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function MobileGraph({
  moduleData,
  currentModuleIdx,
  hoveredModule,
  highlightChain,
  setHoveredModule,
  handleModuleClick,
}: {
  moduleData: ModuleDataItem[]
  currentModuleIdx: number
  hoveredModule: number | null
  highlightChain: Set<number> | null
  setHoveredModule: (idx: number | null) => void
  handleModuleClick: (idx: number) => void
}) {
  return (
    <div className="relative">
      {moduleData.map((mod, idx) => {
        const colors = moduleColorMap[mod.color]
        const isCurrent = idx === currentModuleIdx
        const isInChain = highlightChain?.has(idx)

        return (
          <div key={mod.id} className="relative">
            {/* Connection line */}
            {idx > 0 && (
              <div className="absolute left-6 -top-3 w-0.5 h-6">
                <div className={`w-full h-full ${mod.isCompleted && moduleData[idx - 1].isCompleted ? 'bg-emerald-500' : 'bg-border'}`} />
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.3 }}
              onMouseEnter={() => setHoveredModule(idx)}
              onMouseLeave={() => setHoveredModule(null)}
              onClick={() => handleModuleClick(idx)}
              className={`flex items-center gap-3 p-3 rounded-xl border mb-2 transition-all duration-200 ${
                mod.isLocked
                  ? 'bg-muted/30 border-border/30 opacity-60'
                  : mod.isCompleted
                    ? 'bg-emerald-500/5 border-emerald-500/30'
                    : isCurrent
                      ? `${colors?.bg || 'bg-primary/5'} ${colors?.border || 'border-primary/30'} border-2 shadow-md ${colors?.glow || ''}`
                      : `bg-card border-border/50 hover:border-primary/30`
              } ${hoveredModule === idx || isInChain ? 'ring-1 ring-primary/20' : ''}`}
            >
              {/* Module icon */}
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                mod.isLocked
                  ? 'bg-muted/50 text-muted-foreground'
                  : mod.isCompleted
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : `${colors?.bg || 'bg-primary/10'} ${colors?.text || 'text-primary'}`
              }`}>
                {mod.isLocked ? <Lock className="h-5 w-5" /> : mod.isCompleted ? <CheckCircle2 className="h-5 w-5" /> : moduleIcons[mod.icon]}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold opacity-50">{String(idx + 1).padStart(2, '0')}</span>
                  <h4 className="text-xs font-semibold truncate">{mod.title}</h4>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  {/* Progress bar */}
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${mod.isCompleted ? 'bg-emerald-500' : ''}`}
                      style={!mod.isCompleted ? { backgroundColor: colors?.fill || '#10b981' } : {}}
                      initial={{ width: 0 }}
                      animate={{ width: `${mod.pct}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.05 }}
                    />
                  </div>
                  <span className={`text-[10px] font-bold shrink-0 ${
                    mod.isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'
                  }`}>
                    {mod.pct}%
                  </span>
                </div>
              </div>

              {/* Arrow */}
              {!mod.isLocked && (
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              )}
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}
