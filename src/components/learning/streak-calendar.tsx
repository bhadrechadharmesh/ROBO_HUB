'use client'

import { useAppStore, topics } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Calendar, ChevronLeft, ChevronRight, Flame, BookOpen
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useMemo, useCallback } from 'react'

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

// Activity level colors
function getActivityLevel(count: number): { bg: string; label: string } {
  if (count === 0) return { bg: 'bg-muted/40', label: 'No activity' }
  if (count <= 1) return { bg: 'bg-emerald-200 dark:bg-emerald-900/60', label: 'Light activity' }
  if (count <= 3) return { bg: 'bg-emerald-400 dark:bg-emerald-700', label: 'Medium activity' }
  return { bg: 'bg-emerald-600 dark:bg-emerald-500', label: 'Heavy activity' }
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

export function StreakCalendar() {
  const { recentTopicTimestamps, completedTopics, studyHistory } = useAppStore()
  const [viewYear, setViewYear] = useState(new Date().getFullYear())
  const [viewMonth, setViewMonth] = useState(new Date().getMonth())

  const today = useMemo(() => formatDate(new Date()), [])

  // Build activity map: date string → activity count
  const activityMap = useMemo(() => {
    const map: Record<string, number> = {}

    // From studyHistory
    for (const [date, topicIds] of Object.entries(studyHistory)) {
      map[date] = (map[date] || 0) + topicIds.length
    }

    // From recentTopicTimestamps (aggregate by date)
    for (const [topicId, timestamp] of Object.entries(recentTopicTimestamps)) {
      const date = new Date(timestamp).toISOString().split('T')[0]
      map[date] = (map[date] || 0) + 1
    }

    // From completedTopics — use recentTopicTimestamps if available, otherwise mark as 1
    completedTopics.forEach((topicId) => {
      if (recentTopicTimestamps[topicId as string]) {
        // Already counted above
      }
    })

    return map
  }, [studyHistory, recentTopicTimestamps, completedTopics])

  // Calendar grid for the current month
  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1)
    const lastDay = new Date(viewYear, viewMonth + 1, 0)
    const startDayOfWeek = firstDay.getDay() // 0=Sun
    const daysInMonth = lastDay.getDate()

    const days: (Date | null)[] = []

    // Fill in blank days before the first
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null)
    }

    // Fill in actual days
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(new Date(viewYear, viewMonth, d))
    }

    return days
  }, [viewYear, viewMonth])

  // Month stats
  const monthStats = useMemo(() => {
    let activeDays = 0
    let totalActivity = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = formatDate(new Date(viewYear, viewMonth, d))
      const count = activityMap[dateStr] || 0
      if (count > 0) {
        activeDays++
        totalActivity += count
      }
    }

    return { activeDays, totalActivity, daysInMonth }
  }, [viewYear, viewMonth, activityMap])

  const goToPrevMonth = useCallback(() => {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear(y => y - 1)
    } else {
      setViewMonth(m => m - 1)
    }
  }, [viewMonth])

  const goToNextMonth = useCallback(() => {
    const now = new Date()
    // Don't allow going past current month
    if (viewYear === now.getFullYear() && viewMonth === now.getMonth()) return
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear(y => y + 1)
    } else {
      setViewMonth(m => m + 1)
    }
  }, [viewMonth, viewYear])

  const isCurrentMonth = viewYear === new Date().getFullYear() && viewMonth === new Date().getMonth()

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
          <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h2 className="text-lg font-semibold">Daily Streak Calendar</h2>
        <Badge variant="outline" className="text-[10px] gap-1 ml-2">
          <Flame className="h-3 w-3" />
          {monthStats.activeDays} active days
        </Badge>
      </div>

      <Card className="overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4 text-emerald-500" />
              {MONTH_NAMES[viewMonth]} {viewYear}
            </CardTitle>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                onClick={goToPrevMonth}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-[10px]"
                onClick={() => {
                  setViewYear(new Date().getFullYear())
                  setViewMonth(new Date().getMonth())
                }}
              >
                Today
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                onClick={goToNextMonth}
                disabled={isCurrentMonth}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Day labels */}
          <div className="grid grid-cols-7 gap-1">
            {DAY_LABELS.map(day => (
              <div key={day} className="text-center text-[10px] font-medium text-muted-foreground py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((date, idx) => {
              if (!date) {
                return <div key={`blank-${idx}`} className="aspect-square" />
              }

              const dateStr = formatDate(date)
              const activity = activityMap[dateStr] || 0
              const level = getActivityLevel(activity)
              const isToday = dateStr === today
              const isFuture = dateStr > today

              return (
                <motion.div
                  key={dateStr}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.01, duration: 0.2 }}
                  className={`
                    aspect-square rounded-md flex flex-col items-center justify-center relative
                    ${level.bg}
                    ${isToday ? 'ring-2 ring-emerald-500 shadow-sm shadow-emerald-500/20' : ''}
                    ${isFuture ? 'opacity-30' : ''}
                    transition-colors
                  `}
                  title={`${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}: ${level.label}${activity > 0 ? ` (${activity} activities)` : ''}`}
                >
                  <span className={`text-[10px] font-medium leading-none ${isToday ? 'text-emerald-700 dark:text-emerald-200 font-bold' : activity > 0 ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {date.getDate()}
                  </span>
                  {activity > 0 && (
                    <div className={`mt-0.5 h-1 w-1 rounded-full ${
                      activity <= 1 ? 'bg-emerald-500' :
                      activity <= 3 ? 'bg-emerald-600' :
                      'bg-emerald-700 dark:bg-emerald-300'
                    }`} />
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-3 pt-3 border-t">
            <span className="text-[10px] text-muted-foreground">Activity:</span>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-sm bg-muted/40" />
                <span className="text-[10px] text-muted-foreground">None</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-sm bg-emerald-200 dark:bg-emerald-900/60" />
                <span className="text-[10px] text-muted-foreground">Light</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-sm bg-emerald-400 dark:bg-emerald-700" />
                <span className="text-[10px] text-muted-foreground">Medium</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-sm bg-emerald-600 dark:bg-emerald-500" />
                <span className="text-[10px] text-muted-foreground">Heavy</span>
              </div>
            </div>
          </div>

          {/* Month summary */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <BookOpen className="h-3 w-3" />
              <span><span className="font-semibold text-foreground">{monthStats.totalActivity}</span> activities</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <Flame className="h-3 w-3" />
              <span><span className="font-semibold text-foreground">{monthStats.activeDays}</span> / {monthStats.daysInMonth} days</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
