'use client'

import { useMemo } from 'react'
import { useAppStore, modules } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Flame, Target, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export function WeeklyStudyGoalCard() {
  const { completedTopics, recentTopicTimestamps, currentStreak, longestStreak, studyHistory } = useAppStore()

  // Calculate days studied this week (Mon-Sun)
  const weekDays = useMemo(() => {
    const now = new Date()
    const dayOfWeek = now.getDay() // 0=Sun, 1=Mon, ...
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
    const monday = new Date(now)
    monday.setDate(now.getDate() + mondayOffset)
    monday.setHours(0, 0, 0, 0)

    const days: { label: string; short: string; date: string; studied: boolean }[] = []
    const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday)
      d.setDate(monday.getDate() + i)
      const dateStr = d.toISOString().split('T')[0]
      const isStudied = !!studyHistory[dateStr] && studyHistory[dateStr].length > 0
      // Also check if it's today or past
      const isPast = d <= now
      days.push({
        label: dayLabels[i],
        short: dayLabels[i][0],
        date: dateStr,
        studied: isPast && isStudied,
      })
    }
    return days
  }, [studyHistory])

  const daysStudied = weekDays.filter(d => d.studied).length
  const weeklyGoal = 5
  const progressPercent = Math.min(100, Math.round((daysStudied / weeklyGoal) * 100))
  const goalReached = daysStudied >= weeklyGoal

  const progressColor = goalReached
    ? 'from-emerald-400 to-teal-400'
    : daysStudied >= 3
    ? 'from-cyan-400 to-sky-400'
    : 'from-amber-400 to-orange-400'

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-white/10 dark:border-white/5 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden group/card">
      <CardContent className="p-4 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-500/15 to-sky-500/15 flex items-center justify-center">
              <Calendar className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
            </div>
            <div>
              <p className="text-xs font-bold">Weekly Goal</p>
              <p className="text-[9px] text-muted-foreground">{daysStudied}/{weeklyGoal} days</p>
            </div>
          </div>
          {goalReached && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </motion.div>
          )}
        </div>

        {/* Day indicators Mon-Sun */}
        <div className="flex items-center justify-between mb-3 gap-1">
          {weekDays.map((day, i) => (
            <div key={day.date} className="flex flex-col items-center gap-1">
              <span className="text-[8px] text-muted-foreground font-medium">{day.short}</span>
              <motion.div
                className={`h-5 w-5 rounded-full flex items-center justify-center transition-colors ${
                  day.studied
                    ? 'bg-gradient-to-br from-cyan-500 to-sky-500 text-white'
                    : 'bg-muted/50 border border-border/50'
                }`}
                initial={false}
                animate={day.studied ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                {day.studied && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 15, delay: i * 0.05 }}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                  </motion.div>
                )}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${progressColor}`}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-[9px] text-amber-600 dark:text-amber-400">
                <Flame className="h-3 w-3" />
                <span className="font-semibold">{currentStreak}d streak</span>
              </div>
            </div>
            <span className={`text-[9px] font-bold ${goalReached ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}`}>
              {goalReached ? 'Goal reached!' : `${weeklyGoal - daysStudied} more to go`}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
