'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  Bot, Cpu, Move3d, Calculator, Route, Gauge, CircuitBoard, Rocket,
  CheckCircle2, Circle, Lock, Clock, ChevronDown, ChevronRight,
  ArrowRight, Map, BookOpen, Star, Zap
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'

// Topic reading times in minutes
const TOPIC_READING_TIMES: Record<TopicId, number> = {
  'intro': 8,
  'intro-applications': 10,
  'intro-classification': 12,
  'components-overview': 10,
  'components-arms': 15,
  'components-end-effectors': 12,
  'components-locomotion': 10,
  'motion-analysis': 12,
  'motion-transformations': 20,
  'motion-problems': 15,
  'kinematics-specifications': 10,
  'kinematics-dh-notation': 18,
  'kinematics-forward': 20,
  'kinematics-inverse': 20,
  'trajectory-planning': 15,
  'trajectory-obstacle': 12,
  'actuators-overview': 10,
  'actuators-position-sensors': 12,
  'actuators-velocity-sensors': 10,
  'embedded-intro': 10,
  'embedded-avr': 15,
  'embedded-interfacing': 18,
  'embedded-communication': 12,
  'embedded-pwm': 15,
  'mini-project': 30,
}

const MODULE_DEPENDENCIES: Record<string, number[]> = {
  'module-1': [],
  'module-2': [1],
  'module-3': [2],
  'module-4': [3],
  'module-5': [4],
  'module-6': [2],
  'module-7': [6],
  'module-8': [1, 2, 3, 4, 5, 6, 7],
}

const moduleIconComponents: Record<string, React.ReactNode> = {
  'Bot': <Bot className="h-5 w-5" />,
  'Cpu': <Cpu className="h-5 w-5" />,
  'Move3d': <Move3d className="h-5 w-5" />,
  'Calculator': <Calculator className="h-5 w-5" />,
  'Route': <Route className="h-5 w-5" />,
  'Gauge': <Gauge className="h-5 w-5" />,
  'CircuitBoard': <CircuitBoard className="h-5 w-5" />,
  'Rocket': <Rocket className="h-5 w-5" />,
}

const moduleColorConfig: Record<string, {
  bg: string
  text: string
  border: string
  badge: string
  ring: string
  glow: string
  dot: string
  line: string
  progressBg: string
  gradientFrom: string
  gradientTo: string
}> = {
  'emerald': {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-500/30',
    badge: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
    ring: 'ring-emerald-500/30',
    glow: 'shadow-emerald-500/20',
    dot: 'bg-emerald-500',
    line: 'bg-emerald-500',
    progressBg: 'bg-emerald-500/20',
    gradientFrom: 'from-emerald-500',
    gradientTo: 'to-teal-500',
  },
  'teal': {
    bg: 'bg-teal-500/10',
    text: 'text-teal-600 dark:text-teal-400',
    border: 'border-teal-500/30',
    badge: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300',
    ring: 'ring-teal-500/30',
    glow: 'shadow-teal-500/20',
    dot: 'bg-teal-500',
    line: 'bg-teal-500',
    progressBg: 'bg-teal-500/20',
    gradientFrom: 'from-teal-500',
    gradientTo: 'to-cyan-500',
  },
  'cyan': {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-600 dark:text-cyan-400',
    border: 'border-cyan-500/30',
    badge: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300',
    ring: 'ring-cyan-500/30',
    glow: 'shadow-cyan-500/20',
    dot: 'bg-cyan-500',
    line: 'bg-cyan-500',
    progressBg: 'bg-cyan-500/20',
    gradientFrom: 'from-cyan-500',
    gradientTo: 'to-sky-500',
  },
  'sky': {
    bg: 'bg-sky-500/10',
    text: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-500/30',
    badge: 'bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300',
    ring: 'ring-sky-500/30',
    glow: 'shadow-sky-500/20',
    dot: 'bg-sky-500',
    line: 'bg-sky-500',
    progressBg: 'bg-sky-500/20',
    gradientFrom: 'from-sky-500',
    gradientTo: 'to-amber-500',
  },
  'amber': {
    bg: 'bg-amber-500/10',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-500/30',
    badge: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
    ring: 'ring-amber-500/30',
    glow: 'shadow-amber-500/20',
    dot: 'bg-amber-500',
    line: 'bg-amber-500',
    progressBg: 'bg-amber-500/20',
    gradientFrom: 'from-amber-500',
    gradientTo: 'to-orange-500',
  },
  'orange': {
    bg: 'bg-orange-500/10',
    text: 'text-orange-600 dark:text-orange-400',
    border: 'border-orange-500/30',
    badge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
    ring: 'ring-orange-500/30',
    glow: 'shadow-orange-500/20',
    dot: 'bg-orange-500',
    line: 'bg-orange-500',
    progressBg: 'bg-orange-500/20',
    gradientFrom: 'from-orange-500',
    gradientTo: 'to-rose-500',
  },
  'rose': {
    bg: 'bg-rose-500/10',
    text: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-500/30',
    badge: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300',
    ring: 'ring-rose-500/30',
    glow: 'shadow-rose-500/20',
    dot: 'bg-rose-500',
    line: 'bg-rose-500',
    progressBg: 'bg-rose-500/20',
    gradientFrom: 'from-rose-500',
    gradientTo: 'to-violet-500',
  },
  'violet': {
    bg: 'bg-violet-500/10',
    text: 'text-violet-600 dark:text-violet-400',
    border: 'border-violet-500/30',
    badge: 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300',
    ring: 'ring-violet-500/30',
    glow: 'shadow-violet-500/20',
    dot: 'bg-violet-500',
    line: 'bg-violet-500',
    progressBg: 'bg-violet-500/20',
    gradientFrom: 'from-violet-500',
    gradientTo: 'to-fuchsia-500',
  },
}

type ModuleStatus = 'completed' | 'in-progress' | 'locked'

function getModuleStatus(
  moduleTopics: TopicId[],
  completedTopics: Set<TopicId>,
  isCurrentModule: boolean
): ModuleStatus {
  const completedInModule = moduleTopics.filter(t => completedTopics.has(t)).length
  if (completedInModule === moduleTopics.length) return 'completed'
  if (isCurrentModule || completedInModule > 0) return 'in-progress'
  return 'locked'
}

// Animated connecting line between modules
function AnimatedConnectingLine({ color, isCompleted, delay }: { color: string; isCompleted: boolean; delay: number }) {
  const colors = moduleColorConfig[color]
  return (
    <div className="flex-1 w-0.5 min-h-[16px] relative overflow-hidden">
      <div className={`absolute inset-0 ${isCompleted ? 'bg-emerald-500/40' : 'bg-muted-foreground/10'}`} />
      {!isCompleted && colors && (
        <motion.div
          className={`absolute left-0 right-0 h-3 bg-gradient-to-b ${colors.gradientFrom} ${colors.gradientTo} opacity-40 rounded-full`}
          animate={{ top: ['-3px', 'calc(100% + 3px)'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay }}
        />
      )}
      {isCompleted && (
        <motion.div
          className="absolute left-0 right-0 h-2 bg-emerald-400 rounded-full"
          animate={{ top: ['-2px', 'calc(100% + 2px)'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay }}
          style={{ opacity: 0.3 }}
        />
      )}
    </div>
  )
}

// Shared expanded content
function ExpandedContent({
  mod, status, colors, completedTopics, quizScores, prerequisites,
  remainingModuleTime, onSetCurrentTopic, onContinue,
}: {
  mod: { id: string; title: string; topics: TopicId[]; icon: string; color: string }
  status: ModuleStatus
  colors: typeof moduleColorConfig[string]
  completedTopics: Set<TopicId>
  quizScores: Record<string, number>
  prerequisites: number[]
  remainingModuleTime: number
  onSetCurrentTopic: (id: TopicId) => void
  onContinue: (topics: TopicId[]) => void
}) {
  return (
    <div className="mt-2 ml-0 sm:ml-10 space-y-1">
      {prerequisites.length > 0 && (
        <div className="flex items-center gap-1.5 px-2 py-1 mb-2">
          <span className="text-[10px] text-muted-foreground font-medium">Requires:</span>
          {prerequisites.map(prereqIdx => {
            const prereqMod = modules[prereqIdx - 1]
            if (!prereqMod) return null
            const prereqCompleted = prereqMod.topics.every(t => completedTopics.has(t))
            const prereqColors = moduleColorConfig[prereqMod.color]
            return (
              <span
                key={prereqIdx}
                className={`inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded-full border ${
                  prereqCompleted
                    ? `${prereqColors.badge} border-transparent`
                    : 'bg-muted/50 text-muted-foreground border-dashed'
                }`}
              >
                {prereqCompleted ? (
                  <CheckCircle2 className="h-2.5 w-2.5" />
                ) : (
                  <Circle className="h-2.5 w-2.5" />
                )}
                M{prereqIdx}
              </span>
            )
          })}
          <svg width="20" height="10" className="shrink-0 ml-1 text-muted-foreground/40">
            <line x1="0" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" />
            <polygon points="14,2 20,5 14,8" fill="currentColor" />
          </svg>
        </div>
      )}

      {mod.topics.map((topicId, topicIdx) => {
        const topic = topics[topicId]
        if (!topic) return null
        const isTopicCompleted = completedTopics.has(topicId)
        const quizScore = quizScores[topicId]
        const readTime = TOPIC_READING_TIMES[topicId] || 0

        return (
          <motion.div
            key={topicId}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: topicIdx * 0.04 }}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-left transition-all duration-200 hover:scale-[1.01] ${
              isTopicCompleted
                ? 'bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10'
                : status === 'locked'
                  ? 'bg-muted/20 border-muted-foreground/10 opacity-50'
                  : 'bg-card border-border hover:bg-muted/50'
            }`}
          >
            {isTopicCompleted ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            ) : (
              <Circle className={`h-4 w-4 shrink-0 ${
                status === 'locked' ? 'text-muted-foreground/20' : colors.text
              }`} />
            )}

            <div className="flex-1 min-w-0">
              <p className={`text-xs font-medium truncate ${
                isTopicCompleted ? 'text-emerald-600 dark:text-emerald-400' : ''
              }`}>
                {topic.title}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[9px] text-muted-foreground flex items-center gap-0.5">
                  <Clock className="h-2 w-2" />
                  {readTime}m
                </span>
                {quizScore !== undefined && (
                  <>
                    <span className="text-[9px] text-muted-foreground">•</span>
                    <span className={`text-[9px] font-medium flex items-center gap-0.5 ${
                      quizScore >= 80
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : quizScore >= 60
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-red-600 dark:text-red-400'
                    }`}>
                      <Star className="h-2.5 w-2.5" />
                      {quizScore}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {!isTopicCompleted && status !== 'locked' && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-[10px] shrink-0"
                onClick={(e) => {
                  e.stopPropagation()
                  onSetCurrentTopic(topicId)
                }}
              >
                <ArrowRight className="h-3 w-3" />
              </Button>
            )}
          </motion.div>
        )
      })}

      {status !== 'completed' && status !== 'locked' && (
        <div className="flex items-center justify-between px-3 pt-2 pb-1">
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {remainingModuleTime}m remaining
          </span>
          <Button
            size="sm"
            className="h-7 text-[10px] gap-1"
            onClick={(e) => {
              e.stopPropagation()
              onContinue(mod.topics)
            }}
          >
            Continue
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      )}

      {status === 'completed' && (
        <div className="flex items-center gap-1.5 px-3 pt-2 pb-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
            Module completed! Great work.
          </span>
        </div>
      )}

      {status === 'locked' && (
        <div className="flex items-center gap-1.5 px-3 pt-2 pb-1">
          <Lock className="h-3 w-3 text-muted-foreground/40" />
          <span className="text-[10px] text-muted-foreground/60">
            Complete prerequisite modules to unlock
          </span>
        </div>
      )}
    </div>
  )
}

export function StudyRoadmap() {
  const { completedTopics, quizScores, setCurrentTopic } = useAppStore()
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set())
  const [hoveredModule, setHoveredModule] = useState<string | null>(null)

  const moduleStatuses = useMemo(() => {
    const firstIncompleteIdx = modules.findIndex(m =>
      m.topics.some(t => !completedTopics.has(t))
    )
    return modules.map((mod, idx) => {
      const isCurrent = idx === firstIncompleteIdx
      const status = getModuleStatus(mod.topics, completedTopics, isCurrent)
      return { module: mod, status, isCurrent, index: idx }
    })
  }, [completedTopics])

  const totalTopics = Object.keys(topics).length
  const completedCount = completedTopics.size
  const overallPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0
  const modulesInProgress = moduleStatuses.filter(
    m => m.status === 'in-progress' || m.status === 'completed'
  ).length

  const remainingTime = useMemo(() => {
    let total = 0
    for (const topicId of Object.keys(TOPIC_READING_TIMES) as TopicId[]) {
      if (!completedTopics.has(topicId)) {
        total += TOPIC_READING_TIMES[topicId]
      }
    }
    return total
  }, [completedTopics])

  const remainingHours = Math.floor(remainingTime / 60)
  const remainingMins = remainingTime % 60

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => {
      const next = new Set(prev)
      if (next.has(moduleId)) next.delete(moduleId)
      else next.add(moduleId)
      return next
    })
  }

  const handleContinue = (moduleTopics: TopicId[]) => {
    const firstIncomplete = moduleTopics.find(t => !completedTopics.has(t))
    if (firstIncomplete) setCurrentTopic(firstIncomplete)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500/10 to-purple-500/10 flex items-center justify-center">
            <Map className="h-4 w-4 text-violet-500" />
          </div>
          <h2 className="text-2xl font-bold">Your Learning Journey</h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Follow the roadmap from fundamentals to your capstone project
        </p>
      </motion.div>

      {/* Overall Progress Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
      >
        <Card className="border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground">Overall Completion</span>
              <span className="text-lg font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                {overallPercent}%
              </span>
            </div>
            <div className="relative h-2.5 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500"
                initial={{ width: 0 }}
                animate={{ width: `${overallPercent}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1.5">
              {completedCount} of {totalTopics} topics completed
            </p>
          </CardContent>
        </Card>

        <Card className="border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500" />
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-amber-500/10 to-orange-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold">{modulesInProgress} of 8</p>
              <p className="text-[10px] text-muted-foreground">modules in progress</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-500 to-violet-500" />
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-sky-500/10 to-violet-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold">
                {remainingHours > 0 ? `${remainingHours}h ` : ''}{remainingMins}m
              </p>
              <p className="text-[10px] text-muted-foreground">estimated study time remaining</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Desktop center line */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border/30 -translate-x-1/2" />

        <div className="space-y-0">
          {moduleStatuses.map(({ module: mod, status, isCurrent, index }, idx) => {
            const colors = moduleColorConfig[mod.color]
            const isExpanded = expandedModules.has(mod.id)
            const isHovered = hoveredModule === mod.id
            const completedInModule = mod.topics.filter(t => completedTopics.has(t)).length
            const modulePercent = mod.topics.length > 0
              ? Math.round((completedInModule / mod.topics.length) * 100)
              : 0
            const moduleStudyTime = mod.topics.reduce(
              (sum, t) => sum + (TOPIC_READING_TIMES[t] || 0), 0
            )
            const remainingModuleTime = mod.topics
              .filter(t => !completedTopics.has(t))
              .reduce((sum, t) => sum + (TOPIC_READING_TIMES[t] || 0), 0)
            const prerequisites = MODULE_DEPENDENCIES[mod.id] || []

            // Desktop: alternating left/right
            const isDesktopLeft = idx % 2 === 0

            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                onMouseEnter={() => setHoveredModule(mod.id)}
                onMouseLeave={() => setHoveredModule(null)}
              >
                <div className="flex gap-0 lg:gap-0">
                  {/* Mobile: Timeline track */}
                  <div className="flex flex-col items-center shrink-0 w-12 sm:w-14 lg:hidden">
                    <div className="relative z-10">
                      {status === 'completed' ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: idx * 0.07 }}
                          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                        >
                          <CheckCircle2 className="h-5 w-5" />
                        </motion.div>
                      ) : status === 'in-progress' ? (
                        <motion.div
                          animate={isCurrent ? {
                            boxShadow: [
                              '0 0 0 0px rgba(245,158,11,0.4)',
                              '0 0 0 8px rgba(245,158,11,0)',
                              '0 0 0 0px rgba(245,158,11,0.4)',
                            ]
                          } : {}}
                          transition={isCurrent ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
                          className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center ${colors.bg} ${colors.text} ${isCurrent ? 'ring-2 ring-amber-500/50' : ''} border-2 ${colors.border}`}
                        >
                          {moduleIconComponents[mod.icon]}
                        </motion.div>
                      ) : (
                        <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center bg-muted text-muted-foreground/40">
                          <Lock className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                    {idx < modules.length - 1 && (
                      <AnimatedConnectingLine color={mod.color} isCompleted={status === 'completed'} delay={idx * 0.3} />
                    )}
                  </div>

                  {/* Desktop: Left side (even modules) */}
                  <div className="hidden lg:block flex-1 pr-8">
                    {isDesktopLeft ? (
                      <div className="flex items-center justify-end gap-4 min-h-[60px]">
                        <Collapsible open={isExpanded} onOpenChange={() => toggleModule(mod.id)}>
                          <CollapsibleTrigger asChild>
                            <Card
                              className={`cursor-pointer transition-all duration-300 overflow-hidden relative max-w-md w-full ${
                                status === 'completed'
                                  ? 'border-emerald-500/30 bg-emerald-500/5 hover:shadow-md hover:shadow-emerald-500/10'
                                  : status === 'in-progress'
                                    ? `${colors.border} ${colors.bg} hover:shadow-md ${colors.glow}`
                                    : 'border-muted-foreground/15 bg-muted/30 opacity-60 hover:opacity-80'
                              } ${isCurrent ? 'ring-2 ring-amber-500/30 shadow-md shadow-amber-500/10' : ''} ${
                                isHovered ? 'scale-[1.02] shadow-lg' : ''
                              }`}
                            >
                              {/* Gradient left border */}
                              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${status === 'completed' ? 'from-emerald-500 to-teal-500' : status === 'locked' ? 'from-muted-foreground/30 to-muted-foreground/10' : `${colors.gradientFrom} ${colors.gradientTo}`}`} />
                              <CardHeader className="p-3 sm:p-4 pb-2 pl-5">
                                <div className="flex items-start gap-3">
                                  <div className={`shrink-0 h-7 w-7 rounded-md flex items-center justify-center text-xs font-bold ${
                                    status === 'completed'
                                      ? 'bg-emerald-500 text-white'
                                      : status === 'in-progress'
                                        ? `${colors.badge}`
                                        : 'bg-muted text-muted-foreground/40'
                                  }`}>
                                    {String(index + 1).padStart(2, '0')}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                      <CardTitle className={`text-sm leading-snug ${status === 'locked' ? 'text-muted-foreground' : ''}`}>
                                        {mod.title}
                                      </CardTitle>
                                      {isCurrent && (
                                        <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 text-[9px] shrink-0">
                                          Current
                                        </Badge>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-2 mt-1">
                                      <span className="text-[10px] text-muted-foreground">{mod.topics.length} topic{mod.topics.length > 1 ? 's' : ''}</span>
                                      <span className="text-[10px] text-muted-foreground">•</span>
                                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                                        <Clock className="h-2.5 w-2.5" />{moduleStudyTime}m
                                      </span>
                                      {completedInModule > 0 && (
                                        <>
                                          <span className="text-[10px] text-muted-foreground">•</span>
                                          <span className="text-[10px] text-muted-foreground">{completedInModule}/{mod.topics.length} done</span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0">
                                    <div className="flex items-center gap-1.5">
                                      <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                                        <motion.div
                                          className={`h-full rounded-full ${status === 'completed' ? 'bg-emerald-500' : status === 'in-progress' ? colors.dot : 'bg-muted-foreground/20'}`}
                                          initial={{ width: 0 }}
                                          animate={{ width: `${modulePercent}%` }}
                                          transition={{ duration: 0.8 }}
                                        />
                                      </div>
                                      <span className="text-[9px] font-medium text-muted-foreground w-7 text-right">{modulePercent}%</span>
                                    </div>
                                    <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                    </motion.div>
                                  </div>
                                </div>
                              </CardHeader>
                            </Card>
                          </CollapsibleTrigger>
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <ExpandedContent
                                  mod={mod} status={status} colors={colors}
                                  completedTopics={completedTopics} quizScores={quizScores}
                                  prerequisites={prerequisites} remainingModuleTime={remainingModuleTime}
                                  onSetCurrentTopic={setCurrentTopic} onContinue={handleContinue}
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </Collapsible>
                      </div>
                    ) : (
                      <div className="min-h-[60px]" />
                    )}
                  </div>

                  {/* Desktop: Center node */}
                  <div className="hidden lg:flex flex-col items-center shrink-0 w-16">
                    <div className="relative z-10">
                      {status === 'completed' ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: idx * 0.07 }}
                          className="h-10 w-10 rounded-full flex items-center justify-center bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                        >
                          <CheckCircle2 className="h-5 w-5" />
                        </motion.div>
                      ) : status === 'in-progress' ? (
                        <motion.div
                          animate={isCurrent ? {
                            boxShadow: [
                              '0 0 0 0px rgba(245,158,11,0.4)',
                              '0 0 0 10px rgba(245,158,11,0)',
                              '0 0 0 0px rgba(245,158,11,0.4)',
                            ]
                          } : {}}
                          transition={isCurrent ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
                          className={`h-10 w-10 rounded-full flex items-center justify-center ${colors.bg} ${colors.text} ${isCurrent ? 'ring-2 ring-amber-500/50' : ''} border-2 ${colors.border}`}
                        >
                          {moduleIconComponents[mod.icon]}
                        </motion.div>
                      ) : (
                        <div className="h-10 w-10 rounded-full flex items-center justify-center bg-muted text-muted-foreground/40">
                          <Lock className="h-4 w-4" />
                        </div>
                      )}
                      {/* Current position indicator with pulse */}
                      {isCurrent && (
                        <motion.div
                          className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 rounded-full px-2 py-0.5"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                            <Zap className="h-2.5 w-2.5 text-amber-500" />
                          </motion.div>
                          <span className="text-[8px] font-bold text-amber-600 dark:text-amber-400">HERE</span>
                        </motion.div>
                      )}
                    </div>
                    {idx < modules.length - 1 && (
                      <AnimatedConnectingLine color={mod.color} isCompleted={status === 'completed'} delay={idx * 0.3} />
                    )}
                  </div>

                  {/* Desktop: Right side (odd modules) */}
                  <div className="hidden lg:block flex-1 pl-8">
                    {!isDesktopLeft ? (
                      <div className="flex items-center gap-4 min-h-[60px]">
                        <Collapsible open={isExpanded} onOpenChange={() => toggleModule(mod.id)}>
                          <CollapsibleTrigger asChild>
                            <Card
                              className={`cursor-pointer transition-all duration-300 overflow-hidden relative max-w-md w-full ${
                                status === 'completed'
                                  ? 'border-emerald-500/30 bg-emerald-500/5 hover:shadow-md hover:shadow-emerald-500/10'
                                  : status === 'in-progress'
                                    ? `${colors.border} ${colors.bg} hover:shadow-md ${colors.glow}`
                                    : 'border-muted-foreground/15 bg-muted/30 opacity-60 hover:opacity-80'
                              } ${isCurrent ? 'ring-2 ring-amber-500/30 shadow-md shadow-amber-500/10' : ''} ${
                                isHovered ? 'scale-[1.02] shadow-lg' : ''
                              }`}
                            >
                              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${status === 'completed' ? 'from-emerald-500 to-teal-500' : status === 'locked' ? 'from-muted-foreground/30 to-muted-foreground/10' : `${colors.gradientFrom} ${colors.gradientTo}`}`} />
                              <CardHeader className="p-3 sm:p-4 pb-2 pl-5">
                                <div className="flex items-start gap-3">
                                  <div className={`shrink-0 h-7 w-7 rounded-md flex items-center justify-center text-xs font-bold ${
                                    status === 'completed'
                                      ? 'bg-emerald-500 text-white'
                                      : status === 'in-progress'
                                        ? `${colors.badge}`
                                        : 'bg-muted text-muted-foreground/40'
                                  }`}>
                                    {String(index + 1).padStart(2, '0')}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                      <CardTitle className={`text-sm leading-snug ${status === 'locked' ? 'text-muted-foreground' : ''}`}>
                                        {mod.title}
                                      </CardTitle>
                                      {isCurrent && (
                                        <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 text-[9px] shrink-0">
                                          Current
                                        </Badge>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-2 mt-1">
                                      <span className="text-[10px] text-muted-foreground">{mod.topics.length} topic{mod.topics.length > 1 ? 's' : ''}</span>
                                      <span className="text-[10px] text-muted-foreground">•</span>
                                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                                        <Clock className="h-2.5 w-2.5" />{moduleStudyTime}m
                                      </span>
                                      {completedInModule > 0 && (
                                        <>
                                          <span className="text-[10px] text-muted-foreground">•</span>
                                          <span className="text-[10px] text-muted-foreground">{completedInModule}/{mod.topics.length} done</span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0">
                                    <div className="flex items-center gap-1.5">
                                      <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                                        <motion.div
                                          className={`h-full rounded-full ${status === 'completed' ? 'bg-emerald-500' : status === 'in-progress' ? colors.dot : 'bg-muted-foreground/20'}`}
                                          initial={{ width: 0 }}
                                          animate={{ width: `${modulePercent}%` }}
                                          transition={{ duration: 0.8 }}
                                        />
                                      </div>
                                      <span className="text-[9px] font-medium text-muted-foreground w-7 text-right">{modulePercent}%</span>
                                    </div>
                                    <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                    </motion.div>
                                  </div>
                                </div>
                              </CardHeader>
                            </Card>
                          </CollapsibleTrigger>
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <ExpandedContent
                                  mod={mod} status={status} colors={colors}
                                  completedTopics={completedTopics} quizScores={quizScores}
                                  prerequisites={prerequisites} remainingModuleTime={remainingModuleTime}
                                  onSetCurrentTopic={setCurrentTopic} onContinue={handleContinue}
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </Collapsible>
                      </div>
                    ) : (
                      <div className="min-h-[60px]" />
                    )}
                  </div>

                  {/* Mobile: Module card */}
                  <div className="flex-1 pb-4 pl-2 sm:pl-3 min-w-0 lg:hidden">
                    <Collapsible open={isExpanded} onOpenChange={() => toggleModule(mod.id)}>
                      <CollapsibleTrigger asChild>
                        <Card
                          className={`cursor-pointer transition-all duration-300 overflow-hidden relative ${
                            status === 'completed'
                              ? 'border-emerald-500/30 bg-emerald-500/5 hover:shadow-md hover:shadow-emerald-500/10'
                              : status === 'in-progress'
                                ? `${colors.border} ${colors.bg} hover:shadow-md ${colors.glow}`
                                : 'border-muted-foreground/15 bg-muted/30 opacity-60 hover:opacity-80'
                          } ${isCurrent ? 'ring-2 ring-amber-500/30 shadow-md shadow-amber-500/10' : ''}`}
                        >
                          {/* Gradient left border */}
                          <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${status === 'completed' ? 'from-emerald-500 to-teal-500' : status === 'locked' ? 'from-muted-foreground/30 to-muted-foreground/10' : `${colors.gradientFrom} ${colors.gradientTo}`}`} />
                          <CardHeader className="p-3 sm:p-4 pb-2 pl-4 sm:pl-5">
                            <div className="flex items-start gap-2 sm:gap-3">
                              <div className={`shrink-0 h-7 w-7 rounded-md flex items-center justify-center text-xs font-bold ${
                                status === 'completed'
                                  ? 'bg-emerald-500 text-white'
                                  : status === 'in-progress'
                                    ? `${colors.badge}`
                                    : 'bg-muted text-muted-foreground/40'
                              }`}>
                                {String(index + 1).padStart(2, '0')}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <CardTitle className={`text-sm leading-snug ${status === 'locked' ? 'text-muted-foreground' : ''}`}>
                                    {mod.title}
                                  </CardTitle>
                                  {isCurrent && (
                                    <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 text-[9px] shrink-0">
                                      Current
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-[10px] text-muted-foreground">{mod.topics.length} topic{mod.topics.length > 1 ? 's' : ''}</span>
                                  <span className="text-[10px] text-muted-foreground">•</span>
                                  <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                                    <Clock className="h-2.5 w-2.5" />{moduleStudyTime}m
                                  </span>
                                  {completedInModule > 0 && (
                                    <>
                                      <span className="text-[10px] text-muted-foreground">•</span>
                                      <span className="text-[10px] text-muted-foreground">{completedInModule}/{mod.topics.length} done</span>
                                    </>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <div className="hidden sm:flex items-center gap-1.5">
                                  <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                                    <motion.div
                                      className={`h-full rounded-full ${status === 'completed' ? 'bg-emerald-500' : status === 'in-progress' ? colors.dot : 'bg-muted-foreground/20'}`}
                                      initial={{ width: 0 }}
                                      animate={{ width: `${modulePercent}%` }}
                                      transition={{ duration: 0.8, delay: idx * 0.07 + 0.2 }}
                                    />
                                  </div>
                                  <span className="text-[9px] font-medium text-muted-foreground w-7 text-right">{modulePercent}%</span>
                                </div>
                                <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                </motion.div>
                              </div>
                            </div>
                          </CardHeader>
                        </Card>
                      </CollapsibleTrigger>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <ExpandedContent
                              mod={mod} status={status} colors={colors}
                              completedTopics={completedTopics} quizScores={quizScores}
                              prerequisites={prerequisites} remainingModuleTime={remainingModuleTime}
                              onSetCurrentTopic={setCurrentTopic} onContinue={handleContinue}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Collapsible>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
