'use client'

import { useAppStore, GoalType, GoalStatus, MilestoneLevel, Goal, modules } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Target, Plus, Trash2, CheckCircle2, Trophy, Medal, Award,
  Clock, BookOpen, Brain, Flame, Layers, X, ChevronDown,
  Sparkles, TrendingUp, Calendar
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, useCallback, useEffect } from 'react'

// Goal type configuration
const GOAL_TYPE_CONFIG: Record<GoalType, { label: string; icon: React.ReactNode; unit: string; color: string }> = {
  topics_completed: { label: 'Topics Completed', icon: <BookOpen className="h-4 w-4" />, unit: 'topics', color: 'text-emerald-600 dark:text-emerald-400' },
  quiz_score: { label: 'Quiz Score', icon: <Brain className="h-4 w-4" />, unit: '%', color: 'text-sky-600 dark:text-sky-400' },
  study_time: { label: 'Study Time', icon: <Clock className="h-4 w-4" />, unit: 'min', color: 'text-amber-600 dark:text-amber-400' },
  streak_days: { label: 'Streak Days', icon: <Flame className="h-4 w-4" />, unit: 'days', color: 'text-orange-600 dark:text-orange-400' },
  module_completion: { label: 'Module Completion', icon: <Layers className="h-4 w-4" />, unit: 'modules', color: 'text-violet-600 dark:text-violet-400' },
}

// Milestone configuration
const MILESTONE_CONFIG: Record<MilestoneLevel, { label: string; icon: React.ReactNode; gradient: string; borderColor: string }> = {
  bronze: {
    label: 'Bronze',
    icon: <Medal className="h-4 w-4" />,
    gradient: 'from-amber-600 to-amber-800',
    borderColor: 'border-amber-500/30',
  },
  silver: {
    label: 'Silver',
    icon: <Medal className="h-4 w-4" />,
    gradient: 'from-gray-300 to-gray-500',
    borderColor: 'border-gray-400/30',
  },
  gold: {
    label: 'Gold',
    icon: <Award className="h-4 w-4" />,
    gradient: 'from-yellow-400 to-yellow-600',
    borderColor: 'border-yellow-400/30',
  },
}

// Determine milestone based on goal difficulty
function getMilestoneForGoal(type: GoalType, target: number): MilestoneLevel {
  const difficultyScore = (() => {
    switch (type) {
      case 'topics_completed': return target <= 3 ? 1 : target <= 10 ? 2 : 3
      case 'quiz_score': return target >= 90 ? 3 : target >= 70 ? 2 : 1
      case 'study_time': return target <= 30 ? 1 : target <= 120 ? 2 : 3
      case 'streak_days': return target <= 3 ? 1 : target <= 7 ? 2 : 3
      case 'module_completion': return target <= 2 ? 1 : target <= 5 ? 2 : 3
      default: return 1
    }
  })()
  return difficultyScore === 1 ? 'bronze' : difficultyScore === 2 ? 'silver' : 'gold'
}

// Predefined goal templates
const GOAL_TEMPLATES: { title: string; type: GoalType; target: number }[] = [
  { title: 'Complete Module 1', type: 'module_completion', target: 1 },
  { title: 'Finish 3 quizzes today', type: 'quiz_score', target: 3 },
  { title: 'Study for 30 minutes', type: 'study_time', target: 30 },
  { title: 'Complete all beginner topics', type: 'topics_completed', target: 9 },
  { title: 'Maintain a 5-day streak', type: 'streak_days', target: 5 },
  { title: 'Complete 5 topics this week', type: 'topics_completed', target: 5 },
  { title: 'Score 80% on all quizzes', type: 'quiz_score', target: 80 },
  { title: 'Study for 2 hours total', type: 'study_time', target: 120 },
]

// Celebration confetti particles
function CelebrationOverlay({ onComplete }: { onComplete: () => void }) {
  const particles = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: 50 + (Math.random() - 0.5) * 80,
      y: 50 + (Math.random() - 0.5) * 80,
      size: 4 + Math.random() * 8,
      color: ['#10b981', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'][Math.floor(Math.random() * 6)],
      delay: Math.random() * 0.3,
      duration: 0.8 + Math.random() * 0.6,
      rotation: Math.random() * 360,
    })),
    []
  )

  useEffect(() => {
    const timer = setTimeout(onComplete, 2000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          initial={{ opacity: 1, scale: 0, x: '50%', y: '50%', rotate: 0 }}
          animate={{
            opacity: [1, 1, 0],
            scale: [0, 1.5, 0.5],
            x: `${p.x}%`,
            y: `${p.y}%`,
            rotate: p.rotation + 360,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeOut',
          }}
        >
          <div
            className="rounded-sm"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              transform: `rotate(${p.rotation}deg)`,
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}

// Progress bar component for goals
function GoalProgressBar({ current, target, color = 'from-teal-500 to-cyan-500' }: { current: number; target: number; color?: string }) {
  const pct = Math.min(100, Math.round((current / target) * 100))
  return (
    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
      <motion.div
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  )
}

// Single goal item
function GoalItem({ goal, onRemove, onComplete }: { goal: Goal; onRemove: () => void; onComplete: () => void }) {
  const config = GOAL_TYPE_CONFIG[goal.type]
  const pct = Math.min(100, Math.round((goal.current / goal.target) * 100))
  const isCompleted = goal.status === 'completed'
  const isFailed = goal.status === 'failed'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, height: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-xl border p-4 transition-colors ${
        isCompleted
          ? 'bg-emerald-500/5 border-emerald-500/20'
          : isFailed
          ? 'bg-red-500/5 border-red-500/20'
          : 'bg-card border-border hover:border-teal-500/30'
      }`}
    >
      {/* Milestone badge */}
      {isCompleted && (
        <div className="absolute -top-2 -right-2">
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r ${MILESTONE_CONFIG[goal.milestone].gradient} text-white text-[10px] font-bold shadow-md`}>
            {MILESTONE_CONFIG[goal.milestone].icon}
            {MILESTONE_CONFIG[goal.milestone].label}
          </div>
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${
          isCompleted ? 'bg-emerald-500/10' : isFailed ? 'bg-red-500/10' : 'bg-teal-500/10'
        } ${isCompleted ? 'text-emerald-600 dark:text-emerald-400' : isFailed ? 'text-red-600 dark:text-red-400' : config.color}`}>
          {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : config.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className={`text-sm font-semibold truncate ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
              {goal.title}
            </h4>
            {goal.deadline && (
              <Badge variant="outline" className="text-[9px] shrink-0 gap-0.5">
                <Calendar className="h-2.5 w-2.5" />
                {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </Badge>
            )}
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-1.5">
            <GoalProgressBar current={goal.current} target={goal.target} />
            <span className="text-xs font-medium text-muted-foreground shrink-0">{pct}%</span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span>{goal.current} / {goal.target} {config.unit}</span>
            {goal.deadline && (() => {
              const daysLeft = Math.ceil((new Date(goal.deadline).getTime() - Date.now()) / 86400000)
              if (daysLeft > 0) {
                return <span className={daysLeft <= 2 ? 'text-amber-600 dark:text-amber-400 font-medium' : ''}>{daysLeft}d left</span>
              } else if (!isCompleted) {
                return <span className="text-red-600 dark:text-red-400 font-medium">Overdue</span>
              }
              return null
            })()}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          {!isCompleted && (
            <>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 w-7 p-0 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10"
                onClick={onComplete}
                title="Mark as completed"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 w-7 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={onRemove}
                title="Remove goal"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </>
          )}
          {isCompleted && (
            <Button
              size="sm"
              variant="ghost"
              className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={onRemove}
              title="Remove goal"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// Add goal form
function AddGoalForm({ onAdd, onClose }: { onAdd: (data: { title: string; type: GoalType; target: number; deadline: string | null; milestone: MilestoneLevel }) => void; onClose: () => void }) {
  const [title, setTitle] = useState('')
  const [type, setType] = useState<GoalType>('topics_completed')
  const [target, setTarget] = useState(5)
  const [deadline, setDeadline] = useState('')
  const [showTemplates, setShowTemplates] = useState(false)

  const handleSubmit = () => {
    if (!title.trim() || target <= 0) return
    const milestone = getMilestoneForGoal(type, target)
    onAdd({
      title: title.trim(),
      type,
      target,
      deadline: deadline || null,
      milestone,
    })
    onClose()
  }

  const applyTemplate = (template: typeof GOAL_TEMPLATES[0]) => {
    setTitle(template.title)
    setType(template.type)
    setTarget(template.target)
    setShowTemplates(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden"
    >
      <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold flex items-center gap-1.5">
            <Plus className="h-3.5 w-3.5 text-teal-500" />
            New Goal
          </h4>
          <Button size="sm" variant="ghost" className="h-6 w-6 p-0" onClick={onClose}>
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Templates */}
        <div>
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Sparkles className="h-3 w-3" />
            Quick templates
            <ChevronDown className={`h-3 w-3 transition-transform ${showTemplates ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {showTemplates && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
              >
                {GOAL_TEMPLATES.map((template, i) => (
                  <button
                    key={i}
                    onClick={() => applyTemplate(template)}
                    className="text-left text-xs px-2.5 py-2 rounded-lg border bg-card hover:border-teal-500/30 hover:bg-teal-500/5 transition-colors"
                  >
                    <span className="font-medium">{template.title}</span>
                    <span className="text-muted-foreground ml-1">({template.target} {GOAL_TYPE_CONFIG[template.type].unit})</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Title */}
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Goal Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Complete 5 topics this week"
            className="w-full h-9 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/50 placeholder:text-muted-foreground/60"
          />
        </div>

        {/* Type and Target */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Goal Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as GoalType)}
              className="w-full h-9 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/50"
            >
              {Object.entries(GOAL_TYPE_CONFIG).map(([key, cfg]) => (
                <option key={key} value={key}>{cfg.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Target ({GOAL_TYPE_CONFIG[type].unit})</label>
            <input
              type="number"
              min={1}
              value={target}
              onChange={(e) => setTarget(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full h-9 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/50"
            />
          </div>
        </div>

        {/* Deadline */}
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Deadline (optional)</label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full h-9 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500/50"
          />
        </div>

        {/* Milestone preview */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Milestone:</span>
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r ${MILESTONE_CONFIG[getMilestoneForGoal(type, target)].gradient} text-white text-[10px] font-bold`}>
            {MILESTONE_CONFIG[getMilestoneForGoal(type, target)].icon}
            {MILESTONE_CONFIG[getMilestoneForGoal(type, target)].label}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-2 pt-1">
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={!title.trim() || target <= 0}
            className="gap-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white border-0 shadow-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Goal
          </Button>
          <Button size="sm" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// Main component
export function LearningGoals() {
  const { goals, addGoal, removeGoal, completeGoal, completedTopics, quizScores, currentStreak } = useAppStore()
  const [showForm, setShowForm] = useState(false)
  const [celebratingGoalId, setCelebratingGoalId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  // Auto-update goal progress from existing data
  const autoUpdateProgress = useCallback(() => {
    goals.forEach((goal) => {
      if (goal.status !== 'active') return
      let newCurrent = goal.current
      switch (goal.type) {
        case 'topics_completed':
          newCurrent = completedTopics.size
          break
        case 'quiz_score': {
          const scores = Object.values(quizScores)
          newCurrent = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
          break
        }
        case 'streak_days':
          newCurrent = currentStreak
          break
        case 'module_completion': {
          const completedModules = modules.filter(m =>
            m.topics.every(t => completedTopics.has(t))
          ).length
          newCurrent = completedModules
          break
        }
        default:
          break
      }
      if (newCurrent !== goal.current) {
        useAppStore.getState().updateGoalProgress(goal.id, newCurrent)
        // Auto-complete if target reached
        if (newCurrent >= goal.target) {
          useAppStore.getState().completeGoal(goal.id)
          setCelebratingGoalId(goal.id)
        }
      }
    })
  }, [goals, completedTopics, quizScores, currentStreak])

  useEffect(() => {
    autoUpdateProgress()
  }, [autoUpdateProgress])

  // Check for expired deadlines
  useEffect(() => {
    goals.forEach((goal) => {
      if (goal.status !== 'active' || !goal.deadline) return
      const deadlineDate = new Date(goal.deadline)
      if (deadlineDate < new Date() && goal.current < goal.target) {
        // Mark as failed (we just leave it as active but visually indicate overdue)
      }
    })
  }, [goals])

  const handleAddGoal = (data: { title: string; type: GoalType; target: number; deadline: string | null; milestone: MilestoneLevel }) => {
    addGoal(data)
  }

  const handleCompleteGoal = (goalId: string) => {
    completeGoal(goalId)
    setCelebratingGoalId(goalId)
  }

  const handleRemoveGoal = (goalId: string) => {
    removeGoal(goalId)
  }

  // Stats
  const activeGoals = goals.filter(g => g.status === 'active')
  const completedGoals = goals.filter(g => g.status === 'completed')
  const totalMilestones = completedGoals.length

  const bronzeCount = completedGoals.filter(g => g.milestone === 'bronze').length
  const silverCount = completedGoals.filter(g => g.milestone === 'silver').length
  const goldCount = completedGoals.filter(g => g.milestone === 'gold').length

  // Filtered goals
  const filteredGoals = filter === 'all'
    ? goals
    : filter === 'active'
    ? activeGoals
    : completedGoals

  // Sort: active first, then by creation date
  const sortedGoals = [...filteredGoals].sort((a, b) => {
    if (a.status === 'active' && b.status !== 'active') return -1
    if (a.status !== 'active' && b.status === 'active') return 1
    return b.createdAt - a.createdAt
  })

  return (
    <div className="relative p-[2px] rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500">
      <Card className="bg-card rounded-[14px] border-0 overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white"
              >
                <Target className="h-4 w-4" />
              </motion.div>
              Learning Goals & Milestones
            </CardTitle>
            <Button
              size="sm"
              onClick={() => setShowForm(true)}
              disabled={showForm}
              className="gap-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white border-0 shadow-sm"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Goal
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Stats Summary */}
          <div className="grid grid-cols-3 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center p-3 rounded-xl bg-teal-500/5 border border-teal-500/10"
            >
              <div className="flex items-center justify-center gap-1 mb-1">
                <Target className="h-3.5 w-3.5 text-teal-500" />
                <span className="text-lg font-bold text-teal-600 dark:text-teal-400">{activeGoals.length}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Active Goals</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10"
            >
              <div className="flex items-center justify-center gap-1 mb-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{completedGoals.length}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Completed</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center p-3 rounded-xl bg-amber-500/5 border border-amber-500/10"
            >
              <div className="flex items-center justify-center gap-1 mb-1">
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span className="text-lg font-bold text-amber-600 dark:text-amber-400">{totalMilestones}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Milestones</p>
            </motion.div>
          </div>

          {/* Milestone breakdown */}
          {totalMilestones > 0 && (
            <div className="flex items-center gap-2 justify-center">
              {bronzeCount > 0 && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-600 to-amber-800 text-white text-[10px] font-bold">
                  <Medal className="h-3 w-3" /> {bronzeCount}
                </div>
              )}
              {silverCount > 0 && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-gray-300 to-gray-500 text-white text-[10px] font-bold">
                  <Medal className="h-3 w-3" /> {silverCount}
                </div>
              )}
              {goldCount > 0 && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold">
                  <Award className="h-3 w-3" /> {goldCount}
                </div>
              )}
            </div>
          )}

          {/* Add goal form */}
          <AnimatePresence>
            {showForm && (
              <AddGoalForm
                onAdd={handleAddGoal}
                onClose={() => setShowForm(false)}
              />
            )}
          </AnimatePresence>

          {/* Filter tabs */}
          {goals.length > 0 && (
            <div className="flex items-center gap-1">
              {(['all', 'active', 'completed'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors capitalize font-medium ${
                    filter === f
                      ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-sm'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {f} {f === 'all' ? `(${goals.length})` : f === 'active' ? `(${activeGoals.length})` : `(${completedGoals.length})`}
                </button>
              ))}
            </div>
          )}

          {/* Goals list */}
          <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {sortedGoals.length > 0 ? (
                sortedGoals.map((goal) => (
                  <div key={goal.id} className="relative">
                    <GoalItem
                      goal={goal}
                      onRemove={() => handleRemoveGoal(goal.id)}
                      onComplete={() => handleCompleteGoal(goal.id)}
                    />
                    {/* Celebration overlay */}
                    <AnimatePresence>
                      {celebratingGoalId === goal.id && (
                        <CelebrationOverlay
                          onComplete={() => setCelebratingGoalId(null)}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="h-14 w-14 rounded-2xl bg-teal-500/10 flex items-center justify-center mx-auto mb-3">
                    <Target className="h-7 w-7 text-teal-500" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">No goals yet</p>
                  <p className="text-xs text-muted-foreground/70 mb-3">Set your first learning goal to start tracking milestones</p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowForm(true)}
                    className="gap-1.5 border-teal-500/30 text-teal-600 dark:text-teal-400 hover:bg-teal-500/10"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Create a Goal
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Helpful tip */}
          {goals.length === 0 && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-muted/30 border">
              <TrendingUp className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="font-medium text-foreground">Tip:</span> Goals automatically track your progress based on your learning activity. 
                Try &quot;Complete 5 topics this week&quot; or &quot;Score 80% on all quizzes&quot; to get started!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
