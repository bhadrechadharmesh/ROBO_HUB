'use client'

import { useAppStore, topics, TopicId } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Play, Pause, RotateCcw, Clock, Flame, ChevronUp, ChevronDown, Timer } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useCallback, useRef } from 'react'

const PRESETS = [
  { label: '15m', seconds: 15 * 60, desc: 'Quick' },
  { label: '25m', seconds: 25 * 60, desc: 'Pomodoro' },
  { label: '45m', seconds: 45 * 60, desc: 'Deep Focus' },
]

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

// Circular timer ring
function TimerRing({
  size,
  strokeWidth,
  progress,
  color,
  remaining,
}: {
  size: number
  strokeWidth: number
  progress: number
  color: string
  remaining: number
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress)

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted/30"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-linear"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono text-sm font-bold">{formatTime(remaining)}</span>
      </div>
    </div>
  )
}

export function StudyTimerCard() {
  const { currentTopic, timerDuration, timerRemaining, timerRunning, timerSessionsToday, setTimerDuration, startTimer, pauseTimer, resetTimer, completeTimerSession } = useAppStore()
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Timer countdown logic
  useEffect(() => {
    if (timerRunning && timerRemaining > 0) {
      intervalRef.current = setInterval(() => {
        const state = useAppStore.getState()
        if (state.timerRemaining <= 1) {
          // Timer completed
          clearInterval(intervalRef.current!)
          intervalRef.current = null
          completeTimerSession()
        } else {
          useAppStore.setState({ timerRemaining: state.timerRemaining - 1 })
        }
      }, 1000)
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [timerRunning, timerRemaining, completeTimerSession])

  const progress = timerDuration > 0 ? timerRemaining / timerDuration : 0
  const ringColor = timerRunning ? '#10b981' : timerRemaining < timerDuration && timerRemaining > 0 ? '#f59e0b' : '#6b7280'
  const topicName = currentTopic ? topics[currentTopic]?.title : null

  const handlePreset = (seconds: number) => {
    setTimerDuration(seconds)
    resetTimer()
  }

  const isCompleted = timerDuration > 0 && timerRemaining === 0 && !timerRunning

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-white/10 dark:border-white/5 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <TimerRing
            size={64}
            strokeWidth={4}
            progress={progress}
            color={ringColor}
            remaining={timerRemaining}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <Timer className="h-4 w-4 text-primary" />
              <h3 className="text-xs font-semibold">Study Timer</h3>
            </div>
            {topicName && (
              <p className="text-[10px] text-muted-foreground truncate">Studying: {topicName}</p>
            )}
            <div className="flex items-center gap-1 mt-1">
              <Flame className="h-3 w-3 text-orange-500" />
              <span className="text-[10px] text-muted-foreground">{timerSessionsToday} session{timerSessionsToday !== 1 ? 's' : ''} today</span>
            </div>
            <div className="flex gap-1 mt-2">
              {PRESETS.map((preset) => (
                <Button
                  key={preset.seconds}
                  variant={timerDuration === preset.seconds && !timerRunning ? 'default' : 'outline'}
                  size="sm"
                  className="h-5 text-[8px] px-1.5"
                  onClick={() => handlePreset(preset.seconds)}
                  disabled={timerRunning}
                >
                  {preset.label}
                </Button>
              ))}
            </div>
            <div className="flex gap-1 mt-2">
              {!timerRunning ? (
                <Button size="sm" className="h-6 text-[10px] px-2 gap-1" onClick={startTimer} disabled={timerDuration === 0}>
                  <Play className="h-3 w-3" />
                  {timerRemaining < timerDuration && timerRemaining > 0 ? 'Resume' : 'Start'}
                </Button>
              ) : (
                <Button size="sm" variant="outline" className="h-6 text-[10px] px-2 gap-1" onClick={pauseTimer}>
                  <Pause className="h-3 w-3" /> Pause
                </Button>
              )}
              <Button size="sm" variant="ghost" className="h-6 text-[10px] px-2 gap-1" onClick={resetTimer}>
                <RotateCcw className="h-3 w-3" /> Reset
              </Button>
            </div>
          </div>
        </div>
        {isCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-center text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 rounded-md py-1"
          >
            🎉 Session complete! Great focus!
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

export function StudyTimerWidget() {
  const { currentTopic, timerDuration, timerRemaining, timerRunning, timerSessionsToday, setTimerDuration, startTimer, pauseTimer, resetTimer, completeTimerSession } = useAppStore()
  const [expanded, setExpanded] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Timer countdown logic
  useEffect(() => {
    if (timerRunning && timerRemaining > 0) {
      intervalRef.current = setInterval(() => {
        const state = useAppStore.getState()
        if (state.timerRemaining <= 1) {
          clearInterval(intervalRef.current!)
          intervalRef.current = null
          completeTimerSession()
        } else {
          useAppStore.setState({ timerRemaining: state.timerRemaining - 1 })
        }
      }, 1000)
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current!)
        intervalRef.current = null
      }
    }
  }, [timerRunning, timerRemaining, completeTimerSession])

  const progress = timerDuration > 0 ? timerRemaining / timerDuration : 0
  const ringColor = timerRunning ? '#10b981' : timerRemaining < timerDuration && timerRemaining > 0 ? '#f59e0b' : '#6b7280'

  const handlePreset = (seconds: number) => {
    setTimerDuration(seconds)
    resetTimer()
  }

  const isCompleted = timerDuration > 0 && timerRemaining === 0 && !timerRunning

  // Collapsed: just show mini ring
  if (!expanded) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 left-6 z-50"
      >
        <button
          onClick={() => setExpanded(true)}
          className="relative h-14 w-14 rounded-full bg-card border shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
        >
          <TimerRing
            size={48}
            strokeWidth={3}
            progress={progress}
            color={ringColor}
            remaining={timerRemaining}
          />
          {timerRunning && (
            <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
          )}
        </button>
      </motion.div>
    )
  }

  // Expanded: show full controls
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className="fixed bottom-6 left-6 z-50 w-[280px]"
      >
        <Card className="shadow-2xl border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Timer className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold">Study Timer</span>
              </div>
              <div className="flex items-center gap-1">
                <Flame className="h-3 w-3 text-orange-500" />
                <span className="text-[10px] text-muted-foreground">{timerSessionsToday} today</span>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1" onClick={() => setExpanded(false)}>
                  <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            <div className="flex justify-center mb-3">
              <TimerRing
                size={80}
                strokeWidth={5}
                progress={progress}
                color={ringColor}
                remaining={timerRemaining}
              />
            </div>

            {isCompleted && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-3 text-center text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 rounded-md py-1"
              >
                🎉 Session complete!
              </motion.div>
            )}

            <div className="flex justify-center gap-1.5 mb-3">
              {PRESETS.map((preset) => (
                <Button
                  key={preset.seconds}
                  variant={timerDuration === preset.seconds && !timerRunning ? 'default' : 'outline'}
                  size="sm"
                  className="h-6 text-[10px] px-2"
                  onClick={() => handlePreset(preset.seconds)}
                  disabled={timerRunning}
                >
                  {preset.label}
                </Button>
              ))}
            </div>

            <div className="flex justify-center gap-2">
              {!timerRunning ? (
                <Button size="sm" className="gap-1.5" onClick={startTimer} disabled={timerDuration === 0}>
                  <Play className="h-3.5 w-3.5" />
                  {timerRemaining < timerDuration && timerRemaining > 0 ? 'Resume' : 'Start'}
                </Button>
              ) : (
                <Button size="sm" variant="outline" className="gap-1.5" onClick={pauseTimer}>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </Button>
              )}
              <Button size="sm" variant="ghost" className="gap-1.5" onClick={resetTimer}>
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
