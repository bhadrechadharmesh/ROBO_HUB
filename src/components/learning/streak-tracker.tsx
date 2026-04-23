'use client'

import { useAppStore } from '@/lib/store'
import { Flame, Trophy, TrendingUp } from 'lucide-react'
import { useEffect } from 'react'
import { motion } from 'framer-motion'

// Small streak icon for navbars
export function StreakIcon() {
  const { currentStreak, updateStreak } = useAppStore()

  useEffect(() => {
    updateStreak()
  }, [updateStreak])

  if (currentStreak <= 0) return null

  return (
    <motion.div
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      className="flex items-center gap-1"
    >
      <div className="relative">
        <Flame className="h-4 w-4 text-orange-500" />
        {/* Mini pulse dot */}
        <motion.div
          className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-orange-400"
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <span className="text-xs font-bold bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
        {currentStreak}
      </span>
    </motion.div>
  )
}

// Streak card for landing page dashboard
export function StreakCard() {
  const { currentStreak, longestStreak, lastVisitDate, updateStreak } = useAppStore()

  useEffect(() => {
    updateStreak()
  }, [updateStreak])

  // Generate 7-day heatmap (Mon-Sun of current week)
  const getWeekDays = () => {
    const today = new Date()
    const dayOfWeek = today.getDay() // 0=Sun, 1=Mon...
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
    const days = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(today)
      d.setDate(today.getDate() + mondayOffset + i)
      const dateStr = d.toISOString().split('T')[0]
      const isToday = dateStr === new Date().toISOString().split('T')[0]
      const isPast = d <= today
      const wasVisited = isPast && (dateStr === lastVisitDate || (currentStreak > 0 && isWithinStreak(dateStr)))
      days.push({ dateStr, isToday, isPast, wasVisited, label: ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i] })
    }
    return days
  }

  // Check if a date falls within the current streak
  const isWithinStreak = (dateStr: string) => {
    if (!lastVisitDate) return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const checkDate = new Date(dateStr + 'T00:00:00')
    const diff = Math.floor((today.getTime() - checkDate.getTime()) / 86400000)
    return diff >= 0 && diff < currentStreak
  }

  const weekDays = getWeekDays()
  const streakPercent = longestStreak > 0 ? Math.min((currentStreak / longestStreak) * 100, 100) : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border bg-card/50 backdrop-blur-sm overflow-hidden"
    >
      {/* Gradient top accent */}
      <div className="h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500" />

      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center">
                <Flame className="h-4 w-4 text-orange-500" />
              </div>
              {/* Animated fire glow */}
              <motion.div
                className="absolute -inset-1 rounded-lg"
                style={{ boxShadow: '0 0 8px 2px rgba(249,115,22,0.3)' }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div>
              <p className="text-xs font-semibold">Learning Streak</p>
              <p className="text-[10px] text-muted-foreground">Keep it going!</p>
            </div>
          </div>
          <div className="text-right">
            <motion.p
              key={currentStreak}
              initial={{ scale: 1.2, color: '#f97316' }}
              animate={{ scale: 1, color: '#f97316' }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="text-2xl font-bold"
            >
              {currentStreak}
            </motion.p>
            <p className="text-[10px] text-muted-foreground">day{currentStreak !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {/* 7-day heatmap with enhanced styling */}
        <div className="flex gap-1.5 justify-center mb-3">
          {weekDays.map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <motion.div
                className={`h-6 w-6 rounded-md transition-all duration-300 relative ${
                  day.wasVisited
                    ? 'bg-gradient-to-br from-orange-500 to-amber-500 shadow-sm shadow-orange-500/20'
                    : day.isToday
                      ? 'bg-orange-200 dark:bg-orange-900/40 border-2 border-orange-400 dark:border-orange-600'
                      : 'bg-muted/60'
                }`}
                title={day.dateStr}
                whileHover={{ scale: 1.15 }}
              >
                {day.wasVisited && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  </div>
                )}
                {day.isToday && !day.wasVisited && (
                  <motion.div
                    className="absolute inset-0 rounded-md border-2 border-orange-400 dark:border-orange-600"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </motion.div>
              <span className={`text-[8px] ${day.isToday ? 'font-bold text-orange-500' : 'text-muted-foreground'}`}>
                {day.label}
              </span>
            </div>
          ))}
        </div>

        {/* Streak progress bar toward longest */}
        {longestStreak > 0 && (
          <div className="space-y-1 mb-2">
            <div className="flex items-center justify-between text-[9px]">
              <span className="text-muted-foreground flex items-center gap-0.5">
                <Trophy className="h-2.5 w-2.5 text-amber-500" />
                Best: {longestStreak} days
              </span>
              <span className="text-muted-foreground flex items-center gap-0.5">
                <TrendingUp className="h-2.5 w-2.5 text-orange-500" />
                {Math.round(streakPercent)}%
              </span>
            </div>
            <div className="h-1 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-400"
                initial={{ width: 0 }}
                animate={{ width: `${streakPercent}%` }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
          </div>
        )}

        {/* Longest streak text */}
        <div className="text-center">
          <p className="text-[10px] text-muted-foreground">
            Longest streak: <span className="font-semibold bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">{longestStreak}</span> days
          </p>
        </div>
      </div>
    </motion.div>
  )
}
