'use client'

import { useAppStore, topics } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Calendar, CheckCircle2, Plus, Minus, Clock, TrendingUp,
  AlertTriangle, Target, ChevronRight
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, useCallback } from 'react'

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DAY_SHORT = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const TOTAL_TOPICS = Object.keys(topics).length

function getDateStr(d: Date): string {
  return d.toISOString().split('T')[0]
}

function getMonday(d: Date): Date {
  const date = new Date(d)
  const day = date.getDay()
  const diff = day === 0 ? -6 : 1 - day
  date.setDate(date.getDate() + diff)
  date.setHours(0, 0, 0, 0)
  return date
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatFullDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export function StudyPlanner() {
  const {
    completedTopics,
    recentTopicTimestamps,
    dailyStudyGoal,
    studyPlanGoals,
    studyPlanCompleted,
    setDailyStudyGoal,
    setStudyPlanGoal,
  } = useAppStore()

  const [hoveredDay, setHoveredDay] = useState<string | null>(null)
  const [hoveredHeatmapDay, setHoveredHeatmapDay] = useState<string | null>(null)

  const today = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])

  const todayStr = useMemo(() => getDateStr(today), [today])

  // Compute activity counts per day from recentTopicTimestamps + completedTopics
  const activityByDate = useMemo(() => {
    const counts: Record<string, number> = {}
    // Count completed topics by date using recentTopicTimestamps
    for (const [_topicId, timestamp] of Object.entries(recentTopicTimestamps)) {
      const dateStr = new Date(timestamp).toISOString().split('T')[0]
      counts[dateStr] = (counts[dateStr] || 0) + 1
    }
    return counts
  }, [recentTopicTimestamps])

  // Also use studyPlanCompleted for days where user manually marked completions
  const completedByDate = useMemo(() => {
    const counts: Record<string, number> = { ...activityByDate }
    for (const [dateStr, count] of Object.entries(studyPlanCompleted)) {
      counts[dateStr] = (counts[dateStr] || 0) + count
    }
    return counts
  }, [activityByDate, studyPlanCompleted])

  // Current week days (Mon-Sun)
  const weekDays = useMemo(() => {
    const monday = getMonday(today)
    return DAY_LABELS.map((label, i) => {
      const d = new Date(monday)
      d.setDate(monday.getDate() + i)
      const dateStr = getDateStr(d)
      const isToday = dateStr === todayStr
      const isPast = d < today && !isToday
      const goal = studyPlanGoals[dateStr] ?? (isPast || isToday ? dailyStudyGoal : 0)
      const completed = completedByDate[dateStr] || 0
      const isCompleted = completed >= goal && goal > 0
      const hasUnmetGoal = isPast && goal > 0 && !isCompleted
      return { label, shortLabel: DAY_SHORT[i], dateStr, isToday, isPast, goal, completed, isCompleted, hasUnmetGoal, date: d }
    })
  }, [today, todayStr, studyPlanGoals, dailyStudyGoal, completedByDate])

  // Today's progress
  const todayCompleted = completedByDate[todayStr] || 0
  const todayGoal = studyPlanGoals[todayStr] ?? dailyStudyGoal

  // Estimated completion date
  const estimatedCompletion = useMemo(() => {
    const completedCount = completedTopics.size
    const remaining = TOTAL_TOPICS - completedCount
    if (remaining <= 0) return null
    if (completedCount === 0) return null

    // Calculate pace: topics per day based on last 2 weeks
    const twoWeeksAgo = Date.now() - 14 * 86400000
    const recentCompletions = Object.values(recentTopicTimestamps).filter(t => t >= twoWeeksAgo).length
    if (recentCompletions === 0) return null

    const daysInPeriod = Math.min(14, Math.max(1, Math.ceil((Date.now() - Math.min(...Object.values(recentTopicTimestamps).filter(t => t >= twoWeeksAgo)))) / 86400000))
    const pacePerDay = recentCompletions / daysInPeriod
    if (pacePerDay <= 0) return null

    const daysNeeded = Math.ceil(remaining / pacePerDay)
    const completionDate = new Date()
    completionDate.setDate(completionDate.getDate() + daysNeeded)
    return { date: completionDate, daysNeeded, pacePerDay }
  }, [completedTopics, recentTopicTimestamps])

  // 4-week heatmap data
  const heatmapData = useMemo(() => {
    const weeks: { dateStr: string; count: number; label: string; isToday: boolean; isFuture: boolean }[][] = []
    for (let w = 3; w >= 0; w--) {
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - today.getDay() + 1 - w * 7) // Monday of that week
      const week: { dateStr: string; count: number; label: string; isToday: boolean; isFuture: boolean }[] = []
      for (let d = 0; d < 7; d++) {
        const date = new Date(weekStart)
        date.setDate(weekStart.getDate() + d)
        const dateStr = getDateStr(date)
        const isFuture = date > today
        week.push({
          dateStr,
          count: completedByDate[dateStr] || 0,
          label: DAY_SHORT[d],
          isToday: dateStr === todayStr,
          isFuture,
        })
      }
      weeks.push(week)
    }
    return weeks
  }, [today, todayStr, completedByDate])

  const handleGoalChange = useCallback((dateStr: string, delta: number) => {
    const currentGoal = studyPlanGoals[dateStr] ?? dailyStudyGoal
    const newGoal = Math.max(0, Math.min(10, currentGoal + delta))
    setStudyPlanGoal(dateStr, newGoal)
  }, [studyPlanGoals, dailyStudyGoal, setStudyPlanGoal])

  const completionColorClass = useMemo(() => {
    if (!estimatedCompletion) return ''
    if (estimatedCompletion.daysNeeded <= 14) return 'text-emerald-600 dark:text-emerald-400'
    if (estimatedCompletion.daysNeeded <= 30) return 'text-amber-600 dark:text-amber-400'
    return 'text-red-600 dark:text-red-400'
  }, [estimatedCompletion])

  const completionBgClass = useMemo(() => {
    if (!estimatedCompletion) return ''
    if (estimatedCompletion.daysNeeded <= 14) return 'bg-emerald-500/10 border-emerald-500/20'
    if (estimatedCompletion.daysNeeded <= 30) return 'bg-amber-500/10 border-amber-500/20'
    return 'bg-red-500/10 border-red-500/20'
  }, [estimatedCompletion])

  const completionIconClass = useMemo(() => {
    if (!estimatedCompletion) return ''
    if (estimatedCompletion.daysNeeded <= 14) return 'text-emerald-500'
    if (estimatedCompletion.daysNeeded <= 30) return 'text-amber-500'
    return 'text-red-500'
  }, [estimatedCompletion])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-sky-500/20 to-cyan-500/20 flex items-center justify-center">
            <Calendar className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          </div>
          <h2 className="text-2xl font-bold">Study Planner</h2>
        </div>
        <p className="text-sm text-muted-foreground ml-10">
          Plan your study sessions and track your pace
        </p>
      </motion.div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Weekly Plan + Goal Setting */}
        <div className="lg:col-span-2 space-y-6">
          {/* Weekly Study Plan - gradient border card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative"
          >
            {/* Gradient border wrapper */}
            <div className="absolute -inset-[2px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 opacity-40" />
            <Card className="relative bg-card">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-4 w-4 text-sky-500" />
                  <h3 className="text-sm font-semibold">Weekly Study Plan</h3>
                  <Badge variant="outline" className="text-[9px] ml-auto">
                    {formatDate(weekDays[0].dateStr)} - {formatDate(weekDays[6].dateStr)}
                  </Badge>
                </div>

                {/* 7-day calendar - horizontal on desktop, 2-row on mobile */}
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-3">
                  {weekDays.map((day, i) => (
                    <motion.div
                      key={day.dateStr}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex flex-col items-center"
                      onMouseEnter={() => setHoveredDay(day.dateStr)}
                      onMouseLeave={() => setHoveredDay(null)}
                    >
                      <span className="text-[10px] text-muted-foreground mb-1.5 font-medium">{day.label}</span>
                      <div
                        className={`
                          relative w-full aspect-square rounded-lg flex flex-col items-center justify-center gap-0.5 transition-all duration-200 cursor-pointer
                          ${day.isToday ? 'ring-2 ring-sky-500 ring-offset-1 ring-offset-background bg-sky-500/10' :
                            day.isCompleted ? 'bg-emerald-500/10 border border-emerald-500/30' :
                            day.hasUnmetGoal ? 'bg-amber-500/5 border border-amber-500/20' :
                            day.isPast ? 'bg-muted/50 border border-muted' :
                            'bg-muted/30 border border-transparent hover:border-muted-foreground/20'}
                          ${hoveredDay === day.dateStr ? 'scale-105 shadow-sm' : ''}
                        `}
                        onClick={() => handleGoalChange(day.dateStr, 1)}
                      >
                        {/* Checkmark for completed days */}
                        {day.isCompleted && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          </motion.div>
                        )}

                        {/* Warning for unmet past goals */}
                        {day.hasUnmetGoal && !day.isCompleted && (
                          <AlertTriangle className="h-3 w-3 text-amber-500" />
                        )}

                        {/* Goal number */}
                        <span className={`text-xs font-bold ${
                          day.isCompleted ? 'text-emerald-600 dark:text-emerald-400' :
                          day.isToday ? 'text-sky-600 dark:text-sky-400' :
                          day.hasUnmetGoal ? 'text-amber-600 dark:text-amber-400' :
                          'text-muted-foreground'
                        }`}>
                          {day.goal > 0 ? day.goal : '—'}
                        </span>

                        {/* Completed count */}
                        {day.completed > 0 && !day.isCompleted && (
                          <span className="text-[8px] text-muted-foreground">
                            {day.completed}/{day.goal}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Hover tooltip */}
                <AnimatePresence>
                  {hoveredDay && (() => {
                    const day = weekDays.find(d => d.dateStr === hoveredDay)
                    if (!day) return null
                    return (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="mt-3 p-2.5 rounded-lg bg-muted/50 border text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{formatFullDate(day.dateStr)}</span>
                          {day.isToday && <Badge className="bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20 text-[9px] h-4">Today</Badge>}
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            Goal: {day.goal} topic{day.goal !== 1 ? 's' : ''}
                          </span>
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Done: {day.completed}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={(e) => { e.stopPropagation(); handleGoalChange(day.dateStr, -1) }}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-xs font-medium w-8 text-center">{day.goal}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={(e) => { e.stopPropagation(); handleGoalChange(day.dateStr, 1) }}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <span className="text-[10px] text-muted-foreground ml-1">topics / day</span>
                        </div>
                      </motion.div>
                    )
                  })()}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* 4-Week Streak Calendar / Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                  <h3 className="text-sm font-semibold">4-Week Activity Heatmap</h3>
                  <div className="flex items-center gap-1 ml-auto">
                    <span className="text-[9px] text-muted-foreground">Less</span>
                    <div className="h-3 w-3 rounded-sm bg-muted" />
                    <div className="h-3 w-3 rounded-sm bg-emerald-200 dark:bg-emerald-900/40" />
                    <div className="h-3 w-3 rounded-sm bg-emerald-400 dark:bg-emerald-700" />
                    <div className="h-3 w-3 rounded-sm bg-emerald-600 dark:bg-emerald-500" />
                    <span className="text-[9px] text-muted-foreground">More</span>
                  </div>
                </div>

                {/* Day labels row */}
                <div className="flex gap-1 sm:gap-2 mb-1">
                  <div className="w-10 shrink-0" />
                  {DAY_SHORT.map((d, i) => (
                    <div key={i} className="flex-1 text-center text-[9px] text-muted-foreground font-medium">
                      {d}
                    </div>
                  ))}
                </div>

                {/* Heatmap grid */}
                {heatmapData.map((week, wi) => (
                  <div key={wi} className="flex gap-1 sm:gap-2 mb-1">
                    <div className="w-10 shrink-0 flex items-center">
                      <span className="text-[9px] text-muted-foreground">
                        {(() => {
                          const firstDay = week[0]
                          const d = new Date(firstDay.dateStr + 'T00:00:00')
                          return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                        })()}
                      </span>
                    </div>
                    {week.map((day) => (
                      <motion.div
                        key={day.dateStr}
                        className="flex-1 relative"
                        onMouseEnter={() => setHoveredHeatmapDay(day.dateStr)}
                        onMouseLeave={() => setHoveredHeatmapDay(null)}
                        whileHover={{ scale: 1.1 }}
                      >
                        <div
                          className={`
                            aspect-square rounded-sm transition-colors duration-200
                            ${day.isFuture ? 'bg-muted/30' :
                              day.count === 0 ? 'bg-muted' :
                              day.count === 1 ? 'bg-emerald-200 dark:bg-emerald-900/40' :
                              day.count === 2 ? 'bg-emerald-400 dark:bg-emerald-700' :
                              'bg-emerald-600 dark:bg-emerald-500'}
                            ${day.isToday ? 'ring-1 ring-sky-500 ring-offset-1 ring-offset-background' : ''}
                          `}
                        />
                        {/* Heatmap tooltip */}
                        <AnimatePresence>
                          {hoveredHeatmapDay === day.dateStr && (
                            <motion.div
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 5 }}
                              className="absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 rounded-md bg-popover border shadow-md text-[10px] whitespace-nowrap"
                            >
                              <span className="font-medium">{formatFullDate(day.dateStr)}</span>
                              {!day.isFuture && (
                                <span className="text-muted-foreground ml-1.5">
                                  {day.count} topic{day.count !== 1 ? 's' : ''}
                                </span>
                              )}
                              {day.isFuture && (
                                <span className="text-muted-foreground ml-1.5">upcoming</span>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right column: Goal Setting + Estimated Completion */}
        <div className="space-y-6">
          {/* Daily Study Goal */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="h-4 w-4 text-sky-500" />
                  <h3 className="text-sm font-semibold">Daily Study Goal</h3>
                </div>

                {/* Goal adjuster */}
                <div className="flex items-center justify-center gap-4 mb-4">
                  <motion.div whileTap={{ scale: 0.9 }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 w-9 p-0 rounded-full"
                      onClick={() => setDailyStudyGoal(dailyStudyGoal - 1)}
                      disabled={dailyStudyGoal <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                  </motion.div>
                  <motion.div
                    key={dailyStudyGoal}
                    initial={{ scale: 1.3 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="text-3xl font-bold text-sky-600 dark:text-sky-400 w-12 text-center"
                  >
                    {dailyStudyGoal}
                  </motion.div>
                  <motion.div whileTap={{ scale: 0.9 }}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 w-9 p-0 rounded-full"
                      onClick={() => setDailyStudyGoal(dailyStudyGoal + 1)}
                      disabled={dailyStudyGoal >= 10}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </motion.div>
                </div>

                <p className="text-[10px] text-muted-foreground text-center mb-4">
                  topic{dailyStudyGoal !== 1 ? 's' : ''} per day
                </p>

                {/* Slider */}
                <div className="relative h-2 bg-muted rounded-full overflow-hidden mb-2">
                  <motion.div
                    className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(dailyStudyGoal / 10) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                  {/* Slider markers */}
                  {Array.from({ length: 10 }, (_, i) => (
                    <div
                      key={i}
                      className="absolute top-0 h-full w-px bg-background/50"
                      style={{ left: `${((i + 1) / 10) * 100}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[9px] text-muted-foreground">
                  <span>1</span>
                  <span>5</span>
                  <span>10</span>
                </div>

                {/* Today's progress */}
                <div className="mt-5 pt-4 border-t">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium">Today&apos;s Progress</span>
                    <Badge variant="outline" className="text-[9px]">
                      {todayCompleted}/{todayGoal}
                    </Badge>
                  </div>
                  <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`absolute left-0 top-0 h-full rounded-full transition-colors ${
                        todayCompleted >= todayGoal
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                          : 'bg-gradient-to-r from-sky-500 to-cyan-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (todayCompleted / Math.max(1, todayGoal)) * 100)}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1.5 text-center">
                    {todayCompleted >= todayGoal ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center justify-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Goal reached! Great work!
                      </span>
                    ) : (
                      <>
                        {todayGoal - todayCompleted} more topic{todayGoal - todayCompleted !== 1 ? 's' : ''} to reach your goal
                      </>
                    )}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Estimated Completion Date */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="h-4 w-4 text-cyan-500" />
                  <h3 className="text-sm font-semibold">Estimated Completion</h3>
                </div>

                {completedTopics.size === 0 ? (
                  <div className="text-center py-4">
                    <div className="h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Start learning to see your estimated completion date
                    </p>
                  </div>
                ) : completedTopics.size >= TOTAL_TOPICS ? (
                  <div className="text-center py-3">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-2" />
                    </motion.div>
                    <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      All topics completed!
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Congratulations on finishing the course
                    </p>
                  </div>
                ) : estimatedCompletion ? (
                  <div className={`rounded-lg border p-3.5 ${completionBgClass}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className={`h-4 w-4 ${completionIconClass}`} />
                      <span className="text-xs font-medium">At your current pace</span>
                    </div>
                    <p className={`text-lg font-bold ${completionColorClass}`}>
                      {estimatedCompletion.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {estimatedCompletion.daysNeeded} day{estimatedCompletion.daysNeeded !== 1 ? 's' : ''} remaining
                      </span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        {estimatedCompletion.pacePerDay.toFixed(1)} topics/day
                      </span>
                    </div>
                    <div className="mt-2.5">
                      <Badge
                        variant="outline"
                        className={`text-[9px] ${
                          estimatedCompletion.daysNeeded <= 14
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                            : estimatedCompletion.daysNeeded <= 30
                              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                              : 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20'
                        }`}
                      >
                        {estimatedCompletion.daysNeeded <= 14 ? 'On Track' :
                         estimatedCompletion.daysNeeded <= 30 ? 'Steady Pace' : 'Pick Up Pace'}
                      </Badge>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <div className="h-12 w-12 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-3">
                      <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Keep studying to calculate your pace
                    </p>
                  </div>
                )}

                {/* Remaining topics indicator */}
                {completedTopics.size > 0 && completedTopics.size < TOTAL_TOPICS && (
                  <div className="mt-4 pt-3 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground">Topics remaining</span>
                      <span className="text-xs font-bold">
                        {TOTAL_TOPICS - completedTopics.size}
                      </span>
                    </div>
                    <div className="relative h-2 bg-muted rounded-full overflow-hidden mt-1.5">
                      <motion.div
                        className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${(completedTopics.size / TOTAL_TOPICS) * 100}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                    <p className="text-[9px] text-muted-foreground mt-1 text-right">
                      {completedTopics.size}/{TOTAL_TOPICS} completed
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
