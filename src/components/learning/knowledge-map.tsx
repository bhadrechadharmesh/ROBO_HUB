'use client'

import { useState, useRef, useCallback, useEffect, useMemo } from 'react'
import { useAppStore, modules, topics, type TopicId } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ZoomIn, ZoomOut, Maximize2, ChevronDown, ChevronUp,
  CheckCircle2, Circle, Loader2, Network
} from 'lucide-react'

// Module color mapping to hex values for SVG
const MODULE_COLORS: Record<string, { fill: string; stroke: string; light: string; glow: string }> = {
  emerald: { fill: '#10b981', stroke: '#059669', light: '#d1fae5', glow: 'rgba(16,185,129,0.4)' },
  teal:    { fill: '#14b8a6', stroke: '#0d9488', light: '#ccfbf1', glow: 'rgba(20,184,166,0.4)' },
  cyan:    { fill: '#06b6d4', stroke: '#0891b2', light: '#cffafe', glow: 'rgba(6,182,212,0.4)' },
  sky:     { fill: '#0ea5e9', stroke: '#0284c7', light: '#e0f2fe', glow: 'rgba(14,165,233,0.4)' },
  amber:   { fill: '#f59e0b', stroke: '#d97706', light: '#fef3c7', glow: 'rgba(245,158,11,0.4)' },
  orange:  { fill: '#f97316', stroke: '#ea580c', light: '#ffedd5', glow: 'rgba(249,115,22,0.4)' },
  rose:    { fill: '#f43f5e', stroke: '#e11d48', light: '#ffe4e6', glow: 'rgba(244,63,94,0.4)' },
  violet:  { fill: '#8b5cf6', stroke: '#7c3aed', light: '#ede9fe', glow: 'rgba(139,92,246,0.4)' },
}

// Inter-module prerequisite connections
const MODULE_PREREQUISITES: [number, number][] = [
  [0, 1], // Module 1 → Module 2
  [1, 2], // Module 2 → Module 3
  [2, 3], // Module 3 → Module 4
  [2, 4], // Module 3 → Module 5
  [3, 4], // Module 4 → Module 5
  [2, 5], // Module 3 → Module 6
  [5, 6], // Module 6 → Module 7
  [4, 7], // Module 5 → Module 8
  [6, 7], // Module 7 → Module 8
]

// Topic-level prerequisite connections
const TOPIC_PREREQUISITES: [string, string][] = [
  ['motion-transformations', 'kinematics-dh-notation'],
  ['kinematics-forward', 'trajectory-planning'],
  ['kinematics-inverse', 'trajectory-planning'],
  ['motion-analysis', 'actuators-overview'],
  ['actuators-overview', 'embedded-intro'],
  ['embedded-pwm', 'mini-project'],
  ['trajectory-planning', 'mini-project'],
]

interface NodePosition {
  x: number
  y: number
}

interface TooltipData {
  x: number
  y: number
  title: string
  description: string
  moduleColor: string
  isCompleted: boolean
  quizScore?: number
  moduleId: string
}

// Calculate module positions in a circular layout
function getModulePositions(cx: number, cy: number, radius: number): NodePosition[] {
  return modules.map((_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / modules.length
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    }
  })
}

// Calculate topic satellite positions around a module
function getTopicPositions(
  modulePos: NodePosition,
  topicCount: number,
  radius: number
): NodePosition[] {
  const positions: NodePosition[] = []
  // Spread topics in a semicircle facing outward from center
  const centerAngle = Math.atan2(modulePos.y - 450, modulePos.x - 550)
  const spreadAngle = Math.min(Math.PI * 0.8, topicCount * 0.4)
  const startAngle = centerAngle - spreadAngle / 2

  for (let i = 0; i < topicCount; i++) {
    const angle = topicCount === 1
      ? centerAngle
      : startAngle + (i * spreadAngle) / (topicCount - 1)
    positions.push({
      x: modulePos.x + radius * Math.cos(angle),
      y: modulePos.y + radius * Math.sin(angle),
    })
  }
  return positions
}

// Full Knowledge Map Component
export function KnowledgeMap() {
  const { completedTopics, quizScores, setCurrentTopic } = useAppStore()
  const [expandedModule, setExpandedModule] = useState<number | null>(null)
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [tooltip, setTooltip] = useState<TooltipData | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const viewBox = { x: 0, y: 0, w: 1100, h: 900 }
  const moduleRadius = 280
  const center = { x: 550, y: 450 }

  const modulePositions = useMemo(
    () => getModulePositions(center.x, center.y, moduleRadius),
    []
  )

  const topicPositionsMap = useMemo(() => {
    const map: Record<string, NodePosition[]> = {}
    modules.forEach((mod, i) => {
      map[mod.id] = getTopicPositions(modulePositions[i], mod.topics.length, 100)
    })
    return map
  }, [modulePositions])

  // Zoom handlers
  const handleZoomIn = useCallback(() => setZoom(z => Math.min(3, z * 1.2)), [])
  const handleZoomOut = useCallback(() => setZoom(z => Math.max(0.3, z / 1.2)), [])
  const handleResetView = useCallback(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setExpandedModule(null)
  }, [])

  // Mouse wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setZoom(z => Math.max(0.3, Math.min(3, z * delta)))
  }, [])

  // Pan handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
    setPanStart({ ...pan })
  }, [pan])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return
    const dx = (e.clientX - dragStart.x) / zoom
    const dy = (e.clientY - dragStart.y) / zoom
    setPan({ x: panStart.x + dx, y: panStart.y + dy })
  }, [isDragging, dragStart, panStart, zoom])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  // Touch handlers for mobile pinch zoom
  const lastTouchDist = useRef(0)
  const lastTouchCenter = useRef({ x: 0, y: 0 })

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true)
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY })
      setPanStart({ ...pan })
    } else if (e.touches.length === 2) {
      setIsDragging(false)
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      lastTouchDist.current = Math.sqrt(dx * dx + dy * dy)
      lastTouchCenter.current = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      }
    }
  }, [pan])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDragging) {
      const dx = (e.touches[0].clientX - dragStart.x) / zoom
      const dy = (e.touches[0].clientY - dragStart.y) / zoom
      setPan({ x: panStart.x + dx, y: panStart.y + dy })
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX
      const dy = e.touches[0].clientY - e.touches[1].clientY
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (lastTouchDist.current > 0) {
        const scale = dist / lastTouchDist.current
        setZoom(z => Math.max(0.3, Math.min(3, z * scale)))
      }
      lastTouchDist.current = dist
    }
  }, [isDragging, dragStart, panStart, zoom])

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false)
    lastTouchDist.current = 0
  }, [])

  // Tooltip handlers
  const showTooltip = useCallback((data: TooltipData) => {
    setTooltip(data)
  }, [])

  const hideTooltip = useCallback(() => {
    setTooltip(null)
  }, [])

  // Click handler for topic nodes
  const handleTopicClick = useCallback((topicId: TopicId) => {
    setCurrentTopic(topicId)
  }, [setCurrentTopic])

  // Click handler for module nodes
  const handleModuleClick = useCallback((moduleIdx: number) => {
    setExpandedModule(prev => prev === moduleIdx ? null : moduleIdx)
  }, [])

  // Get module completion info
  const getModuleCompletion = useCallback((moduleIdx: number) => {
    const mod = modules[moduleIdx]
    const completed = mod.topics.filter(t => completedTopics.has(t)).length
    return { completed, total: mod.topics.length, pct: mod.topics.length > 0 ? Math.round((completed / mod.topics.length) * 100) : 0 }
  }, [completedTopics])

  // Determine which connections are highlighted
  const isConnectionHighlighted = useCallback((fromId: string, toId: string) => {
    if (hoveredNode === fromId || hoveredNode === toId) return true
    return false
  }, [hoveredNode])

  // Generate prerequisite connection paths
  const renderPrerequisiteConnections = () => {
    return MODULE_PREREQUISITES.map(([fromIdx, toIdx], i) => {
      const from = modulePositions[fromIdx]
      const to = modulePositions[toIdx]
      const fromColor = MODULE_COLORS[modules[fromIdx].color]
      const toColor = MODULE_COLORS[modules[toIdx].color]

      // Curved path between modules
      const midX = (from.x + to.x) / 2
      const midY = (from.y + to.y) / 2
      // Offset the control point slightly
      const dx = to.x - from.x
      const dy = to.y - from.y
      const ctrlX = midX - dy * 0.15
      const ctrlY = midY + dx * 0.15

      const path = `M ${from.x} ${from.y} Q ${ctrlX} ${ctrlY} ${to.x} ${to.y}`
      const isHighlighted = hoveredNode === modules[fromIdx].id || hoveredNode === modules[toIdx].id

      const fromCompletion = getModuleCompletion(fromIdx)
      const isCompleted = fromCompletion.pct === 100

      return (
        <g key={`prereq-${i}`}>
          <defs>
            <linearGradient id={`prereqGrad-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={fromColor.fill} stopOpacity={isHighlighted ? 0.8 : 0.3} />
              <stop offset="100%" stopColor={toColor.fill} stopOpacity={isHighlighted ? 0.8 : 0.3} />
            </linearGradient>
          </defs>
          <path
            d={path}
            fill="none"
            stroke={`url(#prereqGrad-${i})`}
            strokeWidth={isHighlighted ? 2.5 : 1.5}
            strokeDasharray={isCompleted ? 'none' : '6,4'}
            opacity={isHighlighted ? 1 : 0.5}
            className="transition-all duration-300"
          />
          {/* Arrow head */}
          <circle
            cx={to.x}
            cy={to.y}
            r={isHighlighted ? 4 : 3}
            fill={toColor.fill}
            opacity={isHighlighted ? 0.9 : 0.4}
          />
          {isCompleted && (
            <circle
              cx={to.x}
              cy={to.y}
              r={6}
              fill={toColor.fill}
              opacity={0.15}
            >
              <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.15;0.05;0.15" dur="2s" repeatCount="indefinite" />
            </circle>
          )}
        </g>
      )
    })
  }

  // Generate topic-level prerequisite connections
  const renderTopicPrerequisiteConnections = () => {
    return TOPIC_PREREQUISITES.map(([fromId, toId], i) => {
      const fromTopic = topics[fromId as TopicId]
      const toTopic = topics[toId as TopicId]
      if (!fromTopic || !toTopic) return null

      const fromModIdx = modules.findIndex(m => m.id === fromTopic.moduleId)
      const toModIdx = modules.findIndex(m => m.id === toTopic.moduleId)
      if (fromModIdx === -1 || toModIdx === -1) return null

      // Only show if at least one of the modules is expanded
      const fromExpanded = expandedModule === fromModIdx
      const toExpanded = expandedModule === toModIdx
      if (!fromExpanded && !toExpanded) return null

      const fromModPos = modulePositions[fromModIdx]
      const toModPos = modulePositions[toModIdx]
      const fromTopicIdx = modules[fromModIdx].topics.indexOf(fromId as TopicId)
      const toTopicIdx = modules[toModIdx].topics.indexOf(toId as TopicId)
      if (fromTopicIdx === -1 || toTopicIdx === -1) return null

      const fromPositions = topicPositionsMap[fromTopic.moduleId]
      const toPositions = topicPositionsMap[toTopic.moduleId]
      if (!fromPositions || !toPositions) return null

      const fromPos = fromExpanded ? fromPositions[fromTopicIdx] : fromModPos
      const toPos = toExpanded ? toPositions[toTopicIdx] : toModPos

      const isHighlighted = hoveredNode === fromId || hoveredNode === toId
      const fromColor = MODULE_COLORS[modules[fromModIdx].color]
      const toColor = MODULE_COLORS[modules[toModIdx].color]

      return (
        <g key={`topic-prereq-${i}`}>
          <defs>
            <linearGradient id={`topicPrereqGrad-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={fromColor.fill} stopOpacity={isHighlighted ? 0.7 : 0.2} />
              <stop offset="100%" stopColor={toColor.fill} stopOpacity={isHighlighted ? 0.7 : 0.2} />
            </linearGradient>
          </defs>
          <path
            d={`M ${fromPos.x} ${fromPos.y} L ${toPos.x} ${toPos.y}`}
            fill="none"
            stroke={`url(#topicPrereqGrad-${i})`}
            strokeWidth={isHighlighted ? 2 : 1}
            strokeDasharray="4,3"
            opacity={isHighlighted ? 1 : 0.5}
          />
        </g>
      )
    })
  }

  // Render module-to-topic connection lines
  const renderModuleTopicConnections = (moduleIdx: number) => {
    const mod = modules[moduleIdx]
    const modPos = modulePositions[moduleIdx]
    const positions = topicPositionsMap[mod.id]
    if (!positions) return null

    const colors = MODULE_COLORS[mod.color]

    return mod.topics.map((topicId, i) => {
      const pos = positions[i]
      const isCompleted = completedTopics.has(topicId)
      const isHighlighted = hoveredNode === topicId || hoveredNode === mod.id

      return (
        <g key={`conn-${mod.id}-${i}`}>
          <defs>
            <linearGradient id={`mtGrad-${mod.id}-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.fill} stopOpacity={isHighlighted ? 0.9 : 0.4} />
              <stop offset="100%" stopColor={colors.fill} stopOpacity={isHighlighted ? 0.6 : 0.2} />
            </linearGradient>
          </defs>
          <line
            x1={modPos.x}
            y1={modPos.y}
            x2={pos.x}
            y2={pos.y}
            stroke={`url(#mtGrad-${mod.id}-${i})`}
            strokeWidth={isHighlighted ? 2 : 1}
            opacity={isCompleted ? 0.8 : 0.4}
            strokeDasharray={isCompleted ? 'none' : '3,3'}
          />
        </g>
      )
    })
  }

  // Render topic nodes for a module
  const renderTopicNodes = (moduleIdx: number) => {
    const mod = modules[moduleIdx]
    const positions = topicPositionsMap[mod.id]
    if (!positions) return null

    const colors = MODULE_COLORS[mod.color]

    return mod.topics.map((topicId, i) => {
      const pos = positions[i]
      const topic = topics[topicId]
      const isCompleted = completedTopics.has(topicId)
      const quizScore = quizScores[topicId]
      const isHighlighted = hoveredNode === topicId
      const isModuleHovered = hoveredNode === mod.id

      return (
        <g
          key={`topic-${topicId}`}
          className="cursor-pointer"
          onClick={() => handleTopicClick(topicId)}
          onMouseEnter={() => {
            setHoveredNode(topicId)
            showTooltip({
              x: pos.x,
              y: pos.y - 30,
              title: topic.title,
              description: topic.description,
              moduleColor: mod.color,
              isCompleted,
              quizScore,
              moduleId: mod.id,
            })
          }}
          onMouseLeave={() => {
            setHoveredNode(null)
            hideTooltip()
          }}
        >
          {/* Glow effect for hovered/completed topics */}
          {(isHighlighted || isCompleted) && (
            <circle
              cx={pos.x}
              cy={pos.y}
              r={18}
              fill={colors.fill}
              opacity={isHighlighted ? 0.2 : 0.1}
            >
              {isHighlighted && (
                <animate attributeName="r" values="16;22;16" dur="1.5s" repeatCount="indefinite" />
              )}
            </circle>
          )}

          {/* In-progress pulse */}
          {!isCompleted && quizScore !== undefined && quizScore < 60 && (
            <circle
              cx={pos.x}
              cy={pos.y}
              r={14}
              fill="none"
              stroke={colors.fill}
              strokeWidth={1.5}
              opacity={0.4}
            >
              <animate attributeName="r" values="12;18;12" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2s" repeatCount="indefinite" />
            </circle>
          )}

          {/* Topic circle */}
          <circle
            cx={pos.x}
            cy={pos.y}
            r={12}
            fill={isCompleted ? colors.fill : isModuleHovered || isHighlighted ? colors.light : 'hsl(var(--card))'}
            stroke={colors.fill}
            strokeWidth={isHighlighted ? 2.5 : 1.5}
            className="transition-all duration-200"
          />

          {/* Checkmark for completed */}
          {isCompleted && (
            <g transform={`translate(${pos.x}, ${pos.y})`}>
              <polyline
                points="-4,0 -1,3 5,-3"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Topic label */}
          <text
            x={pos.x}
            y={pos.y + 22}
            textAnchor="middle"
            className="fill-foreground/70 text-[8px] font-medium select-none"
            style={{ pointerEvents: 'none' }}
          >
            {topic.title.length > 18 ? topic.title.slice(0, 16) + '…' : topic.title}
          </text>
        </g>
      )
    })
  }

  // Render module nodes
  const renderModuleNodes = () => {
    return modules.map((mod, i) => {
      const pos = modulePositions[i]
      const colors = MODULE_COLORS[mod.color]
      const completion = getModuleCompletion(i)
      const isExpanded = expandedModule === i
      const isHighlighted = hoveredNode === mod.id
      const isFullyCompleted = completion.pct === 100

      return (
        <g
          key={`module-${mod.id}`}
          className="cursor-pointer"
          onClick={() => handleModuleClick(i)}
          onMouseEnter={() => {
            setHoveredNode(mod.id)
            showTooltip({
              x: pos.x,
              y: pos.y - 45,
              title: mod.title,
              description: `${completion.completed}/${completion.total} topics completed (${completion.pct}%)`,
              moduleColor: mod.color,
              isCompleted: isFullyCompleted,
              moduleId: mod.id,
            })
          }}
          onMouseLeave={() => {
            setHoveredNode(null)
            hideTooltip()
          }}
        >
          {/* Module glow */}
          <circle
            cx={pos.x}
            cy={pos.y}
            r={38}
            fill={colors.fill}
            opacity={isHighlighted ? 0.15 : isExpanded ? 0.1 : 0.05}
          >
            {(isHighlighted || isExpanded) && (
              <animate attributeName="r" values="36;44;36" dur="2s" repeatCount="indefinite" />
            )}
          </circle>

          {/* Completed module ring */}
          {isFullyCompleted && (
            <circle
              cx={pos.x}
              cy={pos.y}
              r={32}
              fill="none"
              stroke={colors.fill}
              strokeWidth={2}
              strokeDasharray="4,2"
              opacity={0.3}
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="3s" repeatCount="indefinite" />
            </circle>
          )}

          {/* Module circle */}
          <circle
            cx={pos.x}
            cy={pos.y}
            r={28}
            fill={isExpanded ? colors.fill : isHighlighted ? colors.light : 'hsl(var(--card))'}
            stroke={colors.fill}
            strokeWidth={isHighlighted ? 3 : 2}
            className="transition-all duration-200"
          />

          {/* Module number */}
          <text
            x={pos.x}
            y={pos.y - 2}
            textAnchor="middle"
            dominantBaseline="middle"
            className={`text-[11px] font-bold select-none ${isExpanded ? 'fill-white' : 'fill-foreground'}`}
            style={{ pointerEvents: 'none' }}
          >
            {String(i + 1).padStart(2, '0')}
          </text>

          {/* Checkmark for fully completed */}
          {isFullyCompleted && !isExpanded && (
            <g transform={`translate(${pos.x + 18}, ${pos.y - 18})`}>
              <circle r={7} fill={colors.fill} />
              <polyline
                points="-3,0 -1,2 3,-2"
                fill="none"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Expand/collapse indicator */}
          {!isFullyCompleted && (
            <g transform={`translate(${pos.x + 20}, ${pos.y - 20})`}>
              <circle r={5} fill="hsl(var(--card))" stroke={colors.fill} strokeWidth={1} />
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-foreground text-[7px] font-bold select-none"
                style={{ pointerEvents: 'none' }}
              >
                {isExpanded ? '−' : '+'}
              </text>
            </g>
          )}

          {/* Module label */}
          <text
            x={pos.x}
            y={pos.y + 42}
            textAnchor="middle"
            className="fill-foreground text-[10px] font-semibold select-none"
            style={{ pointerEvents: 'none' }}
          >
            {mod.title.length > 22 ? mod.title.slice(0, 20) + '…' : mod.title}
          </text>

          {/* Completion percentage */}
          <text
            x={pos.x}
            y={pos.y + 54}
            textAnchor="middle"
            className="fill-muted-foreground text-[8px] select-none"
            style={{ pointerEvents: 'none' }}
          >
            {completion.pct}%
          </text>
        </g>
      )
    })
  }

  // Render center node
  const renderCenterNode = () => (
    <g>
      <circle
        cx={center.x}
        cy={center.y}
        r={42}
        fill="hsl(var(--card))"
        stroke="hsl(var(--primary))"
        strokeWidth={2}
      />
      <circle
        cx={center.x}
        cy={center.y}
        r={48}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth={0.5}
        opacity={0.2}
        strokeDasharray="4,4"
      >
        <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="4s" repeatCount="indefinite" />
      </circle>
      <text
        x={center.x}
        y={center.y - 4}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-primary text-[11px] font-bold select-none"
        style={{ pointerEvents: 'none' }}
      >
        Robo
      </text>
      <text
        x={center.x}
        y={center.y + 10}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-primary text-[11px] font-bold select-none"
        style={{ pointerEvents: 'none' }}
      >
        Learn
      </text>
      {/* Total completion */}
      <text
        x={center.x}
        y={center.y + 58}
        textAnchor="middle"
        className="fill-muted-foreground text-[9px] select-none"
        style={{ pointerEvents: 'none' }}
      >
        {completedTopics.size}/{Object.keys(topics).length} completed
      </text>
    </g>
  )

  // Render tooltip
  const renderTooltip = () => {
    if (!tooltip) return null
    const colors = MODULE_COLORS[tooltip.moduleColor]

    return (
      <g style={{ pointerEvents: 'none' }}>
        <rect
          x={tooltip.x - 100}
          y={tooltip.y - 60}
          width={200}
          height={52}
          rx={8}
          fill="hsl(var(--popover))"
          stroke={colors.fill}
          strokeWidth={1}
          opacity={0.95}
        />
        <text
          x={tooltip.x - 90}
          y={tooltip.y - 40}
          className="fill-popover-foreground text-[10px] font-semibold select-none"
        >
          {tooltip.title.length > 28 ? tooltip.title.slice(0, 26) + '…' : tooltip.title}
        </text>
        <text
          x={tooltip.x - 90}
          y={tooltip.y - 25}
          className="fill-muted-foreground text-[8px] select-none"
        >
          {tooltip.description.length > 34 ? tooltip.description.slice(0, 32) + '…' : tooltip.description}
        </text>
        {tooltip.isCompleted && (
          <g transform={`translate(${tooltip.x + 82}, ${tooltip.y - 48})`}>
            <circle r={6} fill={colors.fill} />
            <polyline
              points="-3,0 -1,2 3,-2"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
        {tooltip.quizScore !== undefined && (
          <text
            x={tooltip.x - 90}
            y={tooltip.y - 14}
            className={`text-[8px] select-none ${tooltip.quizScore >= 80 ? 'fill-emerald-500' : tooltip.quizScore >= 60 ? 'fill-amber-500' : 'fill-red-500'}`}
          >
            Quiz: {tooltip.quizScore}%
          </text>
        )}
      </g>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-cyan-500/20 to-sky-500/20 flex items-center justify-center">
          <Network className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
        </div>
        <h2 className="text-lg font-semibold">Knowledge Map</h2>
        <span className="text-xs text-muted-foreground ml-1">Click modules to expand topics</span>
      </div>

      <Card className="overflow-hidden border shadow-sm">
        <CardContent className="p-0 relative">
          <div
            ref={containerRef}
            className="relative w-full overflow-hidden select-none"
            style={{ height: '600px' }}
          >
            <svg
              ref={svgRef}
              viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
              className="w-full h-full"
              style={{
                cursor: isDragging ? 'grabbing' : 'grab',
              }}
              onWheel={handleWheel}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <defs>
                {/* Background gradient */}
                <radialGradient id="mapBgGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.03} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </radialGradient>
              </defs>

              {/* Background */}
              <rect
                x={viewBox.x}
                y={viewBox.y}
                width={viewBox.w}
                height={viewBox.h}
                fill="hsl(var(--card))"
              />
              <rect
                x={viewBox.x}
                y={viewBox.y}
                width={viewBox.w}
                height={viewBox.h}
                fill="url(#mapBgGrad)"
              />

              {/* Dot grid background */}
              <pattern id="mapDots" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="15" cy="15" r="0.5" fill="hsl(var(--border))" opacity={0.5} />
              </pattern>
              <rect x={viewBox.x} y={viewBox.y} width={viewBox.w} height={viewBox.h} fill="url(#mapDots)" />

              <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                {/* Center-to-module faint lines */}
                {modulePositions.map((pos, i) => {
                  const colors = MODULE_COLORS[modules[i].color]
                  return (
                    <line
                      key={`center-line-${i}`}
                      x1={center.x}
                      y1={center.y}
                      x2={pos.x}
                      y2={pos.y}
                      stroke={colors.fill}
                      strokeWidth={0.5}
                      opacity={0.15}
                      strokeDasharray="4,4"
                    />
                  )
                })}

                {/* Inter-module prerequisite connections */}
                {renderPrerequisiteConnections()}

                {/* Module-to-topic connections (only for expanded modules) */}
                {expandedModule !== null && renderModuleTopicConnections(expandedModule)}

                {/* Topic-level prerequisite connections */}
                {renderTopicPrerequisiteConnections()}

                {/* Topic nodes (only for expanded modules) */}
                {expandedModule !== null && renderTopicNodes(expandedModule)}

                {/* Module nodes */}
                {renderModuleNodes()}

                {/* Center node */}
                {renderCenterNode()}

                {/* Tooltip */}
                {renderTooltip()}
              </g>
            </svg>

            {/* Zoom controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-1.5">
              <button
                onClick={handleZoomIn}
                className="h-8 w-8 rounded-lg bg-card border shadow-sm flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                onClick={handleZoomOut}
                className="h-8 w-8 rounded-lg bg-card border shadow-sm flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                onClick={handleResetView}
                className="h-8 w-8 rounded-lg bg-card border shadow-sm flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Reset view"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            {/* Zoom level indicator */}
            <div className="absolute top-4 right-4 text-[10px] text-muted-foreground bg-card/80 backdrop-blur-sm px-2 py-1 rounded border">
              {Math.round(zoom * 100)}%
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-3 text-[9px] text-muted-foreground bg-card/80 backdrop-blur-sm px-3 py-2 rounded-lg border">
              <div className="flex items-center gap-1">
                <Circle className="h-3 w-3 text-emerald-500" /> Completed
              </div>
              <div className="flex items-center gap-1">
                <Loader2 className="h-3 w-3 text-amber-500 animate-spin" style={{ animationDuration: '3s' }} /> In Progress
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full border border-muted-foreground/30" /> Not Started
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-0.5 bg-gradient-to-r from-cyan-500 to-sky-500 rounded" /> Prerequisite
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

// Mini Knowledge Map for sidebar
export function KnowledgeMapMini() {
  const { completedTopics, setCurrentTopic } = useAppStore()
  const [hoveredModule, setHoveredModule] = useState<number | null>(null)

  const totalTopics = Object.keys(topics).length
  const completedCount = completedTopics.size

  return (
    <Card className="border shadow-sm">
      <CardContent className="p-3">
        <div className="flex items-center gap-2 mb-3">
          <Network className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Knowledge Map</h3>
          <span className="text-[10px] text-muted-foreground ml-auto">{completedCount}/{totalTopics}</span>
        </div>

        <svg viewBox="0 0 200 200" className="w-full">
          <defs>
            <radialGradient id="miniBgGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.04} />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width="200" height="200" fill="hsl(var(--card))" rx="4" />
          <rect width="200" height="200" fill="url(#miniBgGrad)" rx="4" />

          {/* Center node */}
          <circle cx="100" cy="100" r="14" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth={1.5} />
          <text x="100" y="98" textAnchor="middle" dominantBaseline="middle" className="fill-primary text-[7px] font-bold select-none" style={{ pointerEvents: 'none' }}>Robo</text>
          <text x="100" y="107" textAnchor="middle" dominantBaseline="middle" className="fill-primary text-[7px] font-bold select-none" style={{ pointerEvents: 'none' }}>Learn</text>

          {/* Module nodes */}
          {modules.map((mod, i) => {
            const angle = -Math.PI / 2 + (i * 2 * Math.PI) / modules.length
            const cx = 100 + 65 * Math.cos(angle)
            const cy = 100 + 65 * Math.sin(angle)
            const colors = MODULE_COLORS[mod.color]
            const completed = mod.topics.filter(t => completedTopics.has(t)).length
            const pct = mod.topics.length > 0 ? Math.round((completed / mod.topics.length) * 100) : 0
            const isHovered = hoveredModule === i

            return (
              <g
                key={`mini-mod-${mod.id}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredModule(i)}
                onMouseLeave={() => setHoveredModule(null)}
                onClick={() => {
                  const firstIncomplete = mod.topics.find(t => !completedTopics.has(t))
                  if (firstIncomplete) setCurrentTopic(firstIncomplete)
                  else if (mod.topics.length > 0) setCurrentTopic(mod.topics[0])
                }}
              >
                {/* Connection to center */}
                <line x1="100" y1="100" x2={cx} y2={cy} stroke={colors.fill} strokeWidth={0.5} opacity={0.2} />

                {/* Module dot */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 12 : 9}
                  fill={pct === 100 ? colors.fill : 'hsl(var(--card))'}
                  stroke={colors.fill}
                  strokeWidth={isHovered ? 2 : 1}
                  className="transition-all duration-200"
                />

                {/* Completion ring */}
                {pct > 0 && pct < 100 && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={12}
                    fill="none"
                    stroke={colors.fill}
                    strokeWidth={1.5}
                    strokeDasharray={`${(pct / 100) * 75.4} 75.4`}
                    transform={`rotate(-90 ${cx} ${cy})`}
                    opacity={0.4}
                  />
                )}

                {/* Checkmark for completed */}
                {pct === 100 && (
                  <g transform={`translate(${cx}, ${cy})`}>
                    <polyline
                      points="-3,0 -1,2 3,-2"
                      fill="none"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                )}

                {/* Module number */}
                {pct < 100 && (
                  <text
                    x={cx}
                    y={cy + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-foreground text-[6px] font-bold select-none"
                    style={{ pointerEvents: 'none' }}
                  >
                    {i + 1}
                  </text>
                )}

                {/* Tooltip on hover */}
                {isHovered && (
                  <g style={{ pointerEvents: 'none' }}>
                    <rect
                      x={cx - 42}
                      y={cy - 28}
                      width={84}
                      height={18}
                      rx={4}
                      fill="hsl(var(--popover))"
                      stroke={colors.fill}
                      strokeWidth={0.5}
                      opacity={0.95}
                    />
                    <text
                      x={cx}
                      y={cy - 20}
                      textAnchor="middle"
                      className="fill-popover-foreground text-[6px] font-medium select-none"
                    >
                      {mod.title.length > 20 ? mod.title.slice(0, 18) + '…' : mod.title} ({pct}%)
                    </text>
                  </g>
                )}
              </g>
            )
          })}

          {/* Module prerequisite lines */}
          {MODULE_PREREQUISITES.map(([from, to], i) => {
            const fromAngle = -Math.PI / 2 + (from * 2 * Math.PI) / modules.length
            const toAngle = -Math.PI / 2 + (to * 2 * Math.PI) / modules.length
            const x1 = 100 + 65 * Math.cos(fromAngle)
            const y1 = 100 + 65 * Math.sin(fromAngle)
            const x2 = 100 + 65 * Math.cos(toAngle)
            const y2 = 100 + 65 * Math.sin(toAngle)
            const fromColor = MODULE_COLORS[modules[from].color]

            return (
              <line
                key={`mini-prereq-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={fromColor.fill}
                strokeWidth={0.5}
                opacity={0.15}
                strokeDasharray="2,2"
              />
            )
          })}
        </svg>

        {/* Module color legend */}
        <div className="grid grid-cols-4 gap-1 mt-2">
          {modules.map((mod, i) => {
            const colors = MODULE_COLORS[mod.color]
            const completed = mod.topics.filter(t => completedTopics.has(t)).length
            const pct = mod.topics.length > 0 ? Math.round((completed / mod.topics.length) * 100) : 0
            return (
              <button
                key={mod.id}
                onClick={() => {
                  const firstIncomplete = mod.topics.find(t => !completedTopics.has(t))
                  if (firstIncomplete) setCurrentTopic(firstIncomplete)
                  else if (mod.topics.length > 0) setCurrentTopic(mod.topics[0])
                }}
                className="flex items-center gap-1 text-[9px] text-muted-foreground hover:text-foreground transition-colors"
              >
                <div className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: colors.fill }} />
                <span className="truncate">{i + 1}</span>
                <span className="text-[8px]">{pct}%</span>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
