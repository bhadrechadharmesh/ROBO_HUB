'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'
import {
  TrendingUp, BarChart3, Clock, Zap, Trophy, AlertTriangle,
  CheckCircle2, XCircle, ArrowUpRight, ArrowDownRight, Timer,
  Activity, Target, BookOpen, Calendar
} from 'lucide-react'
import { useMemo } from 'react'

// Topic reading times in minutes (matching page.tsx)
const TOPIC_READING_TIMES: Record<string, number> = {
  'intro': 8, 'intro-applications': 10, 'intro-classification': 12,
  'components-overview': 10, 'components-arms': 15, 'components-end-effectors': 12, 'components-locomotion': 10,
  'motion-analysis': 12, 'motion-transformations': 20, 'motion-problems': 15,
  'kinematics-specifications': 10, 'kinematics-dh-notation': 18, 'kinematics-forward': 20, 'kinematics-inverse': 20,
  'trajectory-planning': 15, 'trajectory-obstacle': 12,
  'actuators-overview': 10, 'actuators-position-sensors': 12, 'actuators-velocity-sensors': 10,
  'embedded-intro': 10, 'embedded-avr': 15, 'embedded-interfacing': 18, 'embedded-communication': 12, 'embedded-pwm': 15,
  'mini-project': 30,
}

const moduleColors: Record<string, string> = {
  emerald: '#10b981',
  teal: '#14b8a6',
  cyan: '#06b6d4',
  sky: '#0ea5e9',
  amber: '#f59e0b',
  orange: '#f97316',
  rose: '#f43f5e',
  violet: '#8b5cf6',
}

const moduleTextColors: Record<string, string> = {
  emerald: 'text-emerald-600 dark:text-emerald-400',
  teal: 'text-teal-600 dark:text-teal-400',
  cyan: 'text-cyan-600 dark:text-cyan-400',
  sky: 'text-sky-600 dark:text-sky-400',
  amber: 'text-amber-600 dark:text-amber-400',
  orange: 'text-orange-600 dark:text-orange-400',
  rose: 'text-rose-600 dark:text-rose-400',
  violet: 'text-violet-600 dark:text-violet-400',
}

const moduleBgColors: Record<string, string> = {
  emerald: 'bg-emerald-500',
  teal: 'bg-teal-500',
  cyan: 'bg-cyan-500',
  sky: 'bg-sky-500',
  amber: 'bg-amber-500',
  orange: 'bg-orange-500',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
}

const moduleBgLight: Record<string, string> = {
  emerald: 'bg-emerald-500/10',
  teal: 'bg-teal-500/10',
  cyan: 'bg-cyan-500/10',
  sky: 'bg-sky-500/10',
  amber: 'bg-amber-500/10',
  orange: 'bg-orange-500/10',
  rose: 'bg-rose-500/10',
  violet: 'bg-violet-500/10',
}

// ─── Section wrapper with gradient header ──────────────────────────
function StatSection({
  title,
  icon,
  gradient,
  children,
  delay = 0,
}: {
  title: string
  icon: React.ReactNode
  gradient: string
  children: React.ReactNode
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow">
        <div className={`h-1 bg-gradient-to-r ${gradient}`} />
        <CardHeader className="pb-3 pt-4 px-4">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <div className={`h-7 w-7 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center text-white`}>
              {icon}
            </div>
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          {children}
        </CardContent>
      </Card>
    </motion.div>
  )
}

// ─── 1. Quiz Score Trend (SVG Line Chart) ──────────────────────────
function QuizScoreTrend() {
  const { quizScores } = useAppStore()

  const chartData = useMemo(() => {
    const allTopicIds = Object.keys(topics) as TopicId[]
    return allTopicIds
      .filter(id => quizScores[id] !== undefined)
      .map(id => ({
        id,
        title: topics[id]?.title || id,
        score: quizScores[id],
        moduleColor: modules.find(m => m.id === topics[id]?.moduleId)?.color || 'emerald',
      }))
  }, [quizScores])

  if (chartData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <BarChart3 className="h-10 w-10 mb-2 opacity-30" />
        <p className="text-xs">Complete quizzes to see your score trend</p>
      </div>
    )
  }

  const width = 500
  const height = 200
  const padding = { top: 20, right: 20, bottom: 40, left: 40 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom

  // Generate points
  const points = chartData.map((d, i) => ({
    x: padding.left + (chartData.length === 1 ? chartW / 2 : (i / (chartData.length - 1)) * chartW),
    y: padding.top + chartH - (d.score / 100) * chartH,
    ...d,
  }))

  // Build path
  const pathD = points.length === 1
    ? `M ${points[0].x} ${points[0].y}`
    : points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  // Area fill path
  const areaD = pathD + (
    points.length === 1
      ? ''
      : ` L ${points[points.length - 1].x} ${padding.top + chartH} L ${points[0].x} ${padding.top + chartH} Z`
  )

  // Grid lines
  const gridLines = [0, 25, 50, 75, 100]

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[300px] h-auto"
        style={{ maxHeight: 220 }}
      >
        {/* Grid lines */}
        {gridLines.map(val => {
          const y = padding.top + chartH - (val / 100) * chartH
          return (
            <g key={val}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="currentColor"
                strokeWidth="0.5"
                opacity="0.1"
              />
              <text
                x={padding.left - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-muted-foreground"
                fontSize="9"
              >
                {val}
              </text>
            </g>
          )
        })}

        {/* Pass line at 60% */}
        <line
          x1={padding.left}
          y1={padding.top + chartH - 0.6 * chartH}
          x2={width - padding.right}
          y2={padding.top + chartH - 0.6 * chartH}
          stroke="#f59e0b"
          strokeWidth="1"
          strokeDasharray="4,4"
          opacity="0.5"
        />
        <text
          x={width - padding.right + 2}
          y={padding.top + chartH - 0.6 * chartH + 3}
          fill="#f59e0b"
          fontSize="8"
          opacity="0.7"
        >
          Pass
        </text>

        {/* Area fill */}
        {points.length > 1 && (
          <motion.path
            d={areaD}
            fill="url(#scoreAreaGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        )}

        {/* Line */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="url(#scoreLineGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />

        {/* Data points */}
        {points.map((p, i) => (
          <motion.g key={p.id}>
            <motion.circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill={moduleColors[p.moduleColor]}
              stroke="white"
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.3 }}
            />
            {/* Score label */}
            <motion.text
              x={p.x}
              y={p.y - 10}
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill={moduleColors[p.moduleColor]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.08 }}
            >
              {p.score}%
            </motion.text>
            {/* Topic label (rotated) */}
            {chartData.length <= 12 && (
              <motion.text
                x={p.x}
                y={height - 8}
                textAnchor="end"
                fontSize="7"
                className="fill-muted-foreground"
                transform={`rotate(-35, ${p.x}, ${height - 8})`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 + i * 0.06 }}
              >
                {p.title.length > 18 ? p.title.slice(0, 18) + '…' : p.title}
              </motion.text>
            )}
          </motion.g>
        ))}

        {/* Gradient definitions */}
        <defs>
          <linearGradient id="scoreLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="scoreAreaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

// ─── 2. Module Breakdown (Horizontal Bar Chart) ────────────────────
function ModuleBreakdown() {
  const { completedTopics } = useAppStore()

  const moduleData = useMemo(() => {
    return modules.map(mod => {
      const completed = mod.topics.filter(id => completedTopics.has(id)).length
      const total = mod.topics.length
      return {
        id: mod.id,
        title: mod.title,
        color: mod.color,
        completed,
        total,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      }
    })
  }, [completedTopics])

  return (
    <div className="space-y-3">
      {moduleData.map((mod, i) => (
        <motion.div
          key={mod.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <div className={`h-2.5 w-2.5 rounded-full ${moduleBgColors[mod.color]}`} />
            <span className="text-xs font-medium truncate flex-1">
              {mod.title}
            </span>
            <span className={`text-xs font-bold ${moduleTextColors[mod.color]}`}>
              {mod.completed}/{mod.total}
            </span>
          </div>
          <div className="relative h-5 w-full rounded-full bg-muted overflow-hidden">
            <motion.div
              className={`absolute top-0 left-0 h-full rounded-full ${moduleBgColors[mod.color]} opacity-80`}
              initial={{ width: 0 }}
              animate={{ width: `${mod.percentage}%` }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 + i * 0.08 }}
            />
            {mod.percentage > 15 && (
              <motion.span
                className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
              >
                {mod.percentage}%
              </motion.span>
            )}
            {mod.percentage <= 15 && mod.percentage > 0 && (
              <span className={`absolute top-0.5 left-[calc(${mod.percentage}%+6px)] text-[9px] font-bold ${moduleTextColors[mod.color]}`}>
                {mod.percentage}%
              </span>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ─── 3. Learning Pace ──────────────────────────────────────────────
function LearningPace() {
  const { completedTopics, recentTopicTimestamps } = useAppStore()

  const pace = useMemo(() => {
    const timestamps = Object.values(recentTopicTimestamps)
    if (timestamps.length < 2) {
      return {
        topicsPerWeek: completedTopics.size > 0 ? completedTopics.size : 0,
        estimatedWeeksRemaining: 0,
        paceLabel: 'Just getting started',
      }
    }

    const sorted = timestamps.sort((a, b) => a - b)
    const firstDate = sorted[0]
    const lastDate = sorted[sorted.length - 1]
    const daysDiff = Math.max(1, (lastDate - firstDate) / (1000 * 60 * 60 * 24))
    const topicsPerDay = timestamps.length / daysDiff
    const topicsPerWeek = Math.round(topicsPerDay * 7 * 10) / 10

    const totalTopics = Object.keys(topics).length
    const remaining = totalTopics - completedTopics.size
    const estimatedWeeksRemaining = topicsPerWeek > 0
      ? Math.round((remaining / topicsPerWeek) * 10) / 10
      : 0

    let paceLabel = 'Steady'
    if (topicsPerWeek >= 5) paceLabel = 'Fast'
    else if (topicsPerWeek >= 3) paceLabel = 'Good'
    else if (topicsPerWeek >= 1) paceLabel = 'Steady'
    else paceLabel = 'Gentle'

    return { topicsPerWeek, estimatedWeeksRemaining, paceLabel }
  }, [completedTopics, recentTopicTimestamps])

  const totalTopics = Object.keys(topics).length
  const remaining = totalTopics - completedTopics.size

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <motion.div
          className="text-center p-3 rounded-xl bg-muted/50"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center mb-1">
            <Zap className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-lg font-bold">{pace.topicsPerWeek}</p>
          <p className="text-[9px] text-muted-foreground">topics/week</p>
        </motion.div>
        <motion.div
          className="text-center p-3 rounded-xl bg-muted/50"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-center mb-1">
            <Calendar className="h-4 w-4 text-sky-500" />
          </div>
          <p className="text-lg font-bold">{pace.estimatedWeeksRemaining || '—'}</p>
          <p className="text-[9px] text-muted-foreground">weeks left</p>
        </motion.div>
        <motion.div
          className="text-center p-3 rounded-xl bg-muted/50"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-center mb-1">
            <Target className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-lg font-bold">{remaining}</p>
          <p className="text-[9px] text-muted-foreground">remaining</p>
        </motion.div>
      </div>

      {/* Pace indicator */}
      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/30">
        <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${
          pace.paceLabel === 'Fast' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
          pace.paceLabel === 'Good' ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400' :
          pace.paceLabel === 'Steady' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' :
          'bg-muted text-muted-foreground'
        }`}>
          {pace.paceLabel === 'Fast' ? <ArrowUpRight className="h-4 w-4" /> :
           pace.paceLabel === 'Good' ? <TrendingUp className="h-4 w-4" /> :
           pace.paceLabel === 'Steady' ? <Activity className="h-4 w-4" /> :
           <Clock className="h-4 w-4" />}
        </div>
        <div>
          <p className="text-xs font-semibold">{pace.paceLabel} Pace</p>
          <p className="text-[10px] text-muted-foreground">
            {pace.topicsPerWeek > 0
              ? `At this rate, you'll finish in ~${pace.estimatedWeeksRemaining} weeks`
              : 'Start completing topics to track your pace'}
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── 4. Time Investment ────────────────────────────────────────────
function TimeInvestment() {
  const { completedTopics } = useAppStore()

  const timeData = useMemo(() => {
    const allTopicIds = Object.keys(topics) as TopicId[]
    let completedTime = 0
    let remainingTime = 0

    allTopicIds.forEach(id => {
      const time = TOPIC_READING_TIMES[id] || 10
      if (completedTopics.has(id)) {
        completedTime += time
      } else {
        remainingTime += time
      }
    })

    const totalTime = completedTime + remainingTime
    const completedPercent = totalTime > 0 ? Math.round((completedTime / totalTime) * 100) : 0

    return { completedTime, remainingTime, totalTime, completedPercent }
  }, [completedTopics])

  const formatTime = (mins: number) => {
    if (mins < 60) return `${mins}m`
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return m > 0 ? `${h}h ${m}m` : `${h}h`
  }

  return (
    <div className="space-y-4">
      {/* Donut chart */}
      <div className="flex items-center justify-center">
        <div className="relative">
          <svg width="140" height="140" viewBox="0 0 140 140">
            {/* Background circle */}
            <circle cx="70" cy="70" r="55" fill="none" stroke="currentColor" strokeWidth="10" opacity="0.08" />
            {/* Remaining arc */}
            <circle
              cx="70" cy="70" r="55"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              opacity="0.12"
              strokeDasharray={`${2 * Math.PI * 55}`}
              strokeDashoffset="0"
              transform="rotate(-90, 70, 70)"
            />
            {/* Completed arc */}
            <motion.circle
              cx="70" cy="70" r="55"
              fill="none"
              stroke="#10b981"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 55}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 55 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 55 * (1 - timeData.completedPercent / 100) }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              transform="rotate(-90, 70, 70)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="text-xl font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {timeData.completedPercent}%
            </motion.span>
            <span className="text-[9px] text-muted-foreground">invested</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="text-center p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <CheckCircle2 className="h-3 w-3 text-emerald-500" />
          </div>
          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{formatTime(timeData.completedTime)}</p>
          <p className="text-[8px] text-muted-foreground">Completed</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-amber-500/5 border border-amber-500/10">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <Clock className="h-3 w-3 text-amber-500" />
          </div>
          <p className="text-sm font-bold text-amber-600 dark:text-amber-400">{formatTime(timeData.remainingTime)}</p>
          <p className="text-[8px] text-muted-foreground">Remaining</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-muted/30">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <Timer className="h-3 w-3 text-muted-foreground" />
          </div>
          <p className="text-sm font-bold">{formatTime(timeData.totalTime)}</p>
          <p className="text-[8px] text-muted-foreground">Total</p>
        </div>
      </div>
    </div>
  )
}

// ─── 5. Strengths & Weaknesses ─────────────────────────────────────
function StrengthsWeaknesses() {
  const { quizScores } = useAppStore()

  const { strengths, weaknesses } = useMemo(() => {
    const strengths: Array<{ id: TopicId; title: string; score: number; moduleColor: string }> = []
    const weaknesses: Array<{ id: TopicId; title: string; score: number; moduleColor: string }> = []

    ;(Object.entries(quizScores) as [string, number][]).forEach(([id, score]) => {
      const topic = topics[id as TopicId]
      if (!topic) return
      const moduleColor = modules.find(m => m.id === topic.moduleId)?.color || 'emerald'
      const entry = { id: id as TopicId, title: topic.title, score, moduleColor }
      if (score >= 80) strengths.push(entry)
      else if (score < 60) weaknesses.push(entry)
    })

    strengths.sort((a, b) => b.score - a.score)
    weaknesses.sort((a, b) => a.score - b.score)

    return { strengths, weaknesses }
  }, [quizScores])

  return (
    <div className="space-y-4">
      {/* Strengths */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <Trophy className="h-3.5 w-3.5 text-emerald-500" />
          <h4 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Strengths
          </h4>
          <Badge variant="outline" className="text-[8px] h-4 px-1.5 border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
            {strengths.length}
          </Badge>
        </div>
        {strengths.length === 0 ? (
          <p className="text-[10px] text-muted-foreground pl-5">Score 80%+ on quizzes to see strengths</p>
        ) : (
          <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar">
            {strengths.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-2 p-1.5 rounded-md bg-emerald-500/5"
              >
                <div className={`h-2 w-2 rounded-full ${moduleBgColors[s.moduleColor]}`} />
                <span className="text-[11px] flex-1 truncate">{s.title}</span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{s.score}%</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Weaknesses */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
          <h4 className="text-xs font-semibold text-rose-600 dark:text-rose-400">
            Needs Review
          </h4>
          <Badge variant="outline" className="text-[8px] h-4 px-1.5 border-rose-500/20 text-rose-600 dark:text-rose-400">
            {weaknesses.length}
          </Badge>
        </div>
        {weaknesses.length === 0 ? (
          <p className="text-[10px] text-muted-foreground pl-5">
            {Object.keys(quizScores).length === 0
              ? 'Complete quizzes to see areas for improvement'
              : 'Great job! No weak areas detected'}
          </p>
        ) : (
          <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar">
            {weaknesses.map((w, i) => (
              <motion.div
                key={w.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-2 p-1.5 rounded-md bg-rose-500/5"
              >
                <div className={`h-2 w-2 rounded-full ${moduleBgColors[w.moduleColor]}`} />
                <span className="text-[11px] flex-1 truncate">{w.title}</span>
                <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400">{w.score}%</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── 6. Progress Timeline ──────────────────────────────────────────
function ProgressTimeline() {
  const { recentTopicTimestamps, completedTopics } = useAppStore()

  const timelineEvents = useMemo(() => {
    const events: Array<{ id: TopicId; title: string; timestamp: number; moduleColor: string }> = []

    completedTopics.forEach(id => {
      const topic = topics[id]
      if (!topic) return
      const moduleColor = modules.find(m => m.id === topic.moduleId)?.color || 'emerald'
      const timestamp = recentTopicTimestamps[id]
      events.push({ id, title: topic.title, timestamp: timestamp || 0, moduleColor })
    })

    // Sort by timestamp descending (most recent first)
    events.sort((a, b) => b.timestamp - a.timestamp)
    return events
  }, [completedTopics, recentTopicTimestamps])

  const formatTimeAgo = (ts: number) => {
    if (ts === 0) return 'Earlier'
    const diff = Date.now() - ts
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return 'Just now'
    if (mins < 60) return `${mins}m ago`
    const hours = Math.floor(mins / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    if (days < 7) return `${days}d ago`
    const weeks = Math.floor(days / 7)
    return `${weeks}w ago`
  }

  const formatDate = (ts: number) => {
    if (ts === 0) return ''
    return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  }

  if (timelineEvents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-6 text-muted-foreground">
        <Calendar className="h-8 w-8 mb-2 opacity-30" />
        <p className="text-xs">Complete topics to see your timeline</p>
      </div>
    )
  }

  return (
    <div className="space-y-0 max-h-72 overflow-y-auto custom-scrollbar">
      {timelineEvents.map((event, i) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.04, duration: 0.3 }}
          className="flex gap-3 relative"
        >
          {/* Timeline line and dot */}
          <div className="flex flex-col items-center">
            <div className={`h-3 w-3 rounded-full ${moduleBgLight[event.moduleColor]} border-2 ${moduleBgColors[event.moduleColor]} shrink-0 z-10`} />
            {i < timelineEvents.length - 1 && (
              <div className="w-0.5 flex-1 bg-border min-h-[24px]" />
            )}
          </div>
          {/* Content */}
          <div className="pb-3 flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className={`h-3 w-3 shrink-0 ${moduleTextColors[event.moduleColor]}`} />
              <span className="text-xs font-medium truncate">{event.title}</span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[9px] text-muted-foreground">{formatTimeAgo(event.timestamp)}</span>
              {event.timestamp > 0 && (
                <span className="text-[8px] text-muted-foreground/60">{formatDate(event.timestamp)}</span>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ─── Main Dashboard ────────────────────────────────────────────────
export function LearningStatsDashboard() {
  const { completedTopics, quizScores } = useAppStore()
  const totalTopics = Object.keys(topics).length
  const completedCount = completedTopics.size
  const hasAnyData = completedCount > 0 || Object.keys(quizScores).length > 0

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Section header */}
      <motion.div
        className="flex items-center gap-2 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center text-white shadow-sm shadow-violet-500/20">
          <BarChart3 className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Learning Statistics</h2>
          <p className="text-[10px] text-muted-foreground">Detailed analytics of your learning journey</p>
        </div>
      </motion.div>

      {!hasAnyData ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 px-4"
        >
          <div className="h-16 w-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <h3 className="text-sm font-semibold mb-1">No Statistics Yet</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Start completing topics and quizzes to see detailed analytics about your learning progress.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {/* Quiz Score Trend */}
          <div className="xl:col-span-2">
            <StatSection
              title="Quiz Score Trend"
              icon={<TrendingUp className="h-3.5 w-3.5" />}
              gradient="from-emerald-500 to-cyan-500"
              delay={0}
            >
              <QuizScoreTrend />
            </StatSection>
          </div>

          {/* Time Investment */}
          <StatSection
            title="Time Investment"
            icon={<Clock className="h-3.5 w-3.5" />}
            gradient="from-amber-500 to-orange-500"
            delay={0.1}
          >
            <TimeInvestment />
          </StatSection>

          {/* Module Breakdown */}
          <div className="xl:col-span-2">
            <StatSection
              title="Module Breakdown"
              icon={<BarChart3 className="h-3.5 w-3.5" />}
              gradient="from-sky-500 to-violet-500"
              delay={0.15}
            >
              <ModuleBreakdown />
            </StatSection>
          </div>

          {/* Learning Pace */}
          <StatSection
            title="Learning Pace"
            icon={<Zap className="h-3.5 w-3.5" />}
            gradient="from-cyan-500 to-teal-500"
            delay={0.2}
          >
            <LearningPace />
          </StatSection>

          {/* Strengths & Weaknesses */}
          <StatSection
            title="Strengths & Weaknesses"
            icon={<Trophy className="h-3.5 w-3.5" />}
            gradient="from-emerald-500 to-amber-500"
            delay={0.25}
          >
            <StrengthsWeaknesses />
          </StatSection>

          {/* Progress Timeline */}
          <StatSection
            title="Progress Timeline"
            icon={<Calendar className="h-3.5 w-3.5" />}
            gradient="from-rose-500 to-violet-500"
            delay={0.3}
          >
            <ProgressTimeline />
          </StatSection>
        </div>
      )}
    </section>
  )
}

// ─── Compact Stats Card ────────────────────────────────────────────
export function LearningStatsCard() {
  const { completedTopics, quizScores } = useAppStore()

  const stats = useMemo(() => {
    const totalTopics = Object.keys(topics).length
    const completedCount = completedTopics.size
    const completionPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0

    const scores = Object.values(quizScores)
    const avgScore = scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : 0

    // Find strongest module (highest avg quiz score)
    let strongestModule = '—'
    let strongestScore = 0
    modules.forEach(mod => {
      const modScores = mod.topics
        .filter(id => quizScores[id] !== undefined)
        .map(id => quizScores[id])
      if (modScores.length > 0) {
        const avg = modScores.reduce((a, b) => a + b, 0) / modScores.length
        if (avg > strongestScore) {
          strongestScore = Math.round(avg)
          strongestModule = mod.title.replace(/^(Introduction to|Components of|Robot |Embedded )/, '')
        }
      }
    })

    return { totalTopics, completedCount, completionPercent, avgScore, strongestModule, strongestScore }
  }, [completedTopics, quizScores])

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
    >
      <Card className="bg-card/50 backdrop-blur-sm border-white/10 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center text-white">
              <BarChart3 className="h-3.5 w-3.5" />
            </div>
            <div>
              <p className="text-xs font-semibold">Learning Stats</p>
              <p className="text-[9px] text-muted-foreground">Quick overview</p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Average Quiz Score */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> Avg Quiz Score
                </span>
                <span className={`text-xs font-bold ${
                  stats.avgScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' :
                  stats.avgScore >= 60 ? 'text-amber-600 dark:text-amber-400' :
                  stats.avgScore > 0 ? 'text-rose-600 dark:text-rose-400' : ''
                }`}>
                  {stats.avgScore > 0 ? `${stats.avgScore}%` : '—'}
                </span>
              </div>
              <Progress value={stats.avgScore} className="h-1.5" />
            </div>

            {/* Completion */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <BookOpen className="h-3 w-3" /> Completion
                </span>
                <span className="text-xs font-bold">{stats.completionPercent}%</span>
              </div>
              <Progress value={stats.completionPercent} className="h-1.5" />
            </div>

            {/* Strongest Module */}
            <div className="flex items-center justify-between pt-1 border-t">
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Trophy className="h-3 w-3" /> Strongest
              </span>
              <span className="text-[10px] font-semibold truncate max-w-[120px]">
                {stats.strongestModule}
                {stats.strongestScore > 0 && (
                  <span className="text-emerald-600 dark:text-emerald-400 ml-1">{stats.strongestScore}%</span>
                )}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
