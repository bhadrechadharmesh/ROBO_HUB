'use client'

import { useAppStore, topics, modules } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Calendar, Flame, BookOpen, TrendingUp, ChevronLeft, ChevronRight, X, Clock
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, useCallback, useEffect } from 'react'

// Get color for heat intensity
function getHeatColor(count: number, isDark: boolean): string {
  if (count === 0) return isDark ? 'bg-zinc-800' : 'bg-zinc-100'
  if (count === 1) return isDark ? 'bg-emerald-900/70' : 'bg-emerald-200'
  if (count <= 3) return isDark ? 'bg-emerald-700/80' : 'bg-emerald-400'
  return isDark ? 'bg-emerald-500' : 'bg-emerald-600'
}

function getHeatTooltip(count: number): string {
  if (count === 0) return 'No study activity'
  if (count === 1) return '1 topic studied'
  return `${count} topics studied`
}

// Generate array of dates for the last N weeks
function generateDateGrid(weeks: number): Date[][] {
  const today = new Date()
  const grid: Date[][] = []
  
  // Start from the Sunday of N weeks ago
  const startDate = new Date(today)
  startDate.setDate(today.getDate() - today.getDay() - (weeks - 1) * 7)
  
  for (let w = 0; w < weeks; w++) {
    const week: Date[] = []
    for (let d = 0; d < 7; d++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + w * 7 + d)
      week.push(date)
    }
    grid.push(week)
  }
  
  return grid
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

function formatMonthDay(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function StudyHistory() {
  const { studyHistory, completedTopics, quizScores } = useAppStore()
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [weekOffset, setWeekOffset] = useState(0)
  const [isDark, setIsDark] = useState(false)
  
  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains('dark'))
    }
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  const weeksToShow = 16 // ~4 months
  const dateGrid = useMemo(() => generateDateGrid(weeksToShow), [weekOffset])

  // Compute stats
  const stats = useMemo(() => {
    const allDates = Object.keys(studyHistory)
    const totalSessions = allDates.reduce((sum, d) => sum + (studyHistory[d]?.length || 0), 0)
    const totalTopics = new Set(allDates.flatMap(d => studyHistory[d] || [])).size
    
    // Calculate streaks
    const sortedDates = allDates.filter(d => (studyHistory[d]?.length || 0) > 0).sort()
    let currentStreak = 0
    let bestStreak = 0
    let tempStreak = 0
    
    if (sortedDates.length > 0) {
      const today = new Date().toISOString().split('T')[0]
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
      
      // Current streak: count backwards from today/yesterday
      const lastStudyDate = sortedDates[sortedDates.length - 1]
      if (lastStudyDate === today || lastStudyDate === yesterday) {
        let checkDate = lastStudyDate
        while (sortedDates.includes(checkDate)) {
          currentStreak++
          const prev = new Date(checkDate + 'T00:00:00')
          prev.setDate(prev.getDate() - 1)
          checkDate = prev.toISOString().split('T')[0]
        }
      }
      
      // Best streak
      for (let i = 0; i < sortedDates.length; i++) {
        if (i === 0) {
          tempStreak = 1
        } else {
          const prev = new Date(sortedDates[i - 1] + 'T00:00:00')
          prev.setDate(prev.getDate() + 1)
          if (sortedDates[i] === prev.toISOString().split('T')[0]) {
            tempStreak++
          } else {
            tempStreak = 1
          }
        }
        bestStreak = Math.max(bestStreak, tempStreak)
      }
    }
    
    // Weekly summary (current week)
    const today = new Date()
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - today.getDay())
    const weekDates: string[] = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek)
      d.setDate(startOfWeek.getDate() + i)
      weekDates.push(formatDate(d))
    }
    const weeklyTopics = weekDates.reduce((sum, d) => sum + (studyHistory[d]?.length || 0), 0)
    
    return { totalSessions, totalTopics, currentStreak, bestStreak, weeklyTopics, allDatesCount: allDates.length }
  }, [studyHistory])

  // Month labels for the grid
  const monthLabels = useMemo(() => {
    const labels: { month: string; col: number }[] = []
    let lastMonth = -1
    dateGrid.forEach((week, col) => {
      const month = week[0].getMonth()
      if (month !== lastMonth) {
        labels.push({ month: MONTH_LABELS[month], col })
        lastMonth = month
      }
    })
    return labels
  }, [dateGrid])

  // Selected day topics
  const selectedTopics = useMemo(() => {
    if (!selectedDate) return []
    const topicIds = studyHistory[selectedDate] || []
    return topicIds.map(id => topics[id as keyof typeof topics]).filter(Boolean)
  }, [selectedDate, studyHistory])

  const today = formatDate(new Date())
  const isToday = useCallback((date: Date) => formatDate(date) === today, [today])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
          <Calendar className="h-3.5 w-3.5 text-white" />
        </div>
        <h2 className="text-lg font-semibold">Study Session History</h2>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Study Sessions', value: stats.totalSessions, icon: Clock, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Topics Visited', value: stats.totalTopics, icon: BookOpen, color: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-500/10' },
          { label: 'Current Streak', value: `${stats.currentStreak}d`, icon: Flame, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Best Streak', value: `${stats.bestStreak}d`, icon: TrendingUp, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-500/10' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="border-0 shadow-sm">
              <CardContent className="p-3 flex items-center gap-2.5">
                <div className={`h-8 w-8 rounded-lg ${stat.bg} flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-lg font-bold leading-tight">{stat.value}</p>
                  <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Calendar Heat Map */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4 text-emerald-500" />
              Study Activity
            </CardTitle>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span>Less</span>
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map(level => (
                  <div
                    key={level}
                    className={`h-3 w-3 rounded-sm ${getHeatColor(level, isDark)}`}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Desktop Heat Map */}
          <div className="hidden sm:block overflow-x-auto custom-scrollbar">
            <div className="min-w-[680px]">
              {/* Month labels */}
              <div className="flex mb-1 ml-8">
                {monthLabels.map((ml, idx) => (
                  <div
                    key={idx}
                    className="text-[10px] text-muted-foreground"
                    style={{ width: `${(1 / dateGrid.length) * 100}%`, marginLeft: idx === 0 ? `${(ml.col / dateGrid.length) * 100}%` : 0 }}
                  >
                    {ml.month}
                  </div>
                ))}
              </div>
              {/* Day rows */}
              <div className="flex gap-[3px]">
                {/* Day labels column */}
                <div className="flex flex-col gap-[3px] shrink-0 w-8">
                  {DAY_LABELS.map((day, idx) => (
                    <div key={idx} className="h-[14px] flex items-center text-[10px] text-muted-foreground">
                      {idx % 2 === 1 ? day.slice(0, 2) : ''}
                    </div>
                  ))}
                </div>
                {/* Heat map grid */}
                <div className="flex gap-[3px] flex-1">
                  {dateGrid.map((week, weekIdx) => (
                    <div key={weekIdx} className="flex flex-col gap-[3px] flex-1">
                      {week.map((date, dayIdx) => {
                        const dateStr = formatDate(date)
                        const count = studyHistory[dateStr]?.length || 0
                        const isSelected = selectedDate === dateStr
                        const isFuture = dateStr > today
                        return (
                          <motion.button
                            key={dayIdx}
                            whileHover={{ scale: 1.3 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => !isFuture && setSelectedDate(isSelected ? null : dateStr)}
                            disabled={isFuture}
                            className={`h-[14px] w-full rounded-sm transition-colors ${getHeatColor(count, isDark)} ${
                              isToday(date) ? 'ring-1 ring-emerald-500' : ''
                            } ${isSelected ? 'ring-2 ring-primary' : ''} ${
                              isFuture ? 'opacity-20 cursor-not-allowed' : 'cursor-pointer'
                            }`}
                            title={`${formatMonthDay(date)}: ${getHeatTooltip(count)}`}
                          />
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Heat Map - Simplified list view */}
          <div className="sm:hidden">
            <div className="space-y-1">
              {(() => {
                // Show last 4 weeks on mobile
                const recentWeeks = dateGrid.slice(-4)
                return recentWeeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex items-center gap-2">
                    <span className="text-[9px] text-muted-foreground w-8 shrink-0">
                      {formatMonthDay(week[0]).split(' ')[0]}
                    </span>
                    <div className="flex gap-1 flex-1">
                      {week.map((date, dayIdx) => {
                        const dateStr = formatDate(date)
                        const count = studyHistory[dateStr]?.length || 0
                        const isSelected = selectedDate === dateStr
                        const isFuture = dateStr > today
                        return (
                          <button
                            key={dayIdx}
                            onClick={() => !isFuture && setSelectedDate(isSelected ? null : dateStr)}
                            disabled={isFuture}
                            className={`h-7 flex-1 rounded-sm transition-colors ${getHeatColor(count, isDark)} ${
                              isToday(date) ? 'ring-1 ring-emerald-500' : ''
                            } ${isSelected ? 'ring-2 ring-primary' : ''} ${
                              isFuture ? 'opacity-20' : ''
                            }`}
                            title={`${formatMonthDay(date)}: ${getHeatTooltip(count)}`}
                          />
                        )
                      })}
                    </div>
                  </div>
                ))
              })()
            }
            </div>
            <div className="flex items-center justify-between mt-2 text-[9px] text-muted-foreground">
              <div className="flex items-center gap-1">
                <span>Less</span>
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4].map(level => (
                    <div key={level} className={`h-2.5 w-2.5 rounded-sm ${getHeatColor(level, isDark)}`} />
                  ))}
                </div>
                <span>More</span>
              </div>
              <div className="flex gap-2">
                {DAY_LABELS.slice(0, 7).map((d, i) => (
                  <span key={i} className="w-7 text-center">{d.slice(0, 1)}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Day Detail */}
          <AnimatePresence>
            {selectedDate && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold">
                        {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { 
                          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                        })}
                      </span>
                      {selectedDate === today && (
                        <Badge className="text-[9px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">Today</Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => setSelectedDate(null)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                  {selectedTopics.length > 0 ? (
                    <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                      {selectedTopics.map((topic, idx) => {
                        const parentModule = modules.find(m => m.id === topic.moduleId)
                        const moduleColor = parentModule?.color || 'emerald'
                        const colorMap: Record<string, string> = {
                          'emerald': 'bg-emerald-500', 'teal': 'bg-teal-500', 'cyan': 'bg-cyan-500',
                          'sky': 'bg-sky-500', 'amber': 'bg-amber-500', 'orange': 'bg-orange-500',
                          'rose': 'bg-rose-500', 'violet': 'bg-violet-500',
                        }
                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex items-center gap-2.5 p-2 rounded-lg bg-muted/30"
                          >
                            <div className={`h-2 w-2 rounded-full ${colorMap[moduleColor] || 'bg-emerald-500'}`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium truncate">{topic.title}</p>
                              <p className="text-[10px] text-muted-foreground">{topic.moduleTitle}</p>
                            </div>
                            {completedTopics.has(topic.id as keyof typeof topics) && (
                              <Badge variant="outline" className="text-[9px] shrink-0">Completed</Badge>
                            )}
                          </motion.div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground py-2">No topics studied on this day.</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Weekly Summary */}
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">This Week&apos;s Activity</span>
              <div className="flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-sm font-bold">{stats.weeklyTopics}</span>
                <span className="text-[10px] text-muted-foreground">topics studied</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
