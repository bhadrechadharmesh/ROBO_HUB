'use client'

import { useAppStore, topics, modules } from '@/lib/store'
import { topicContents, QuizQuestion } from '@/lib/topic-content'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Flame, Clock, Trophy, CheckCircle2, XCircle, Sparkles, RotateCcw } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useMemo, useCallback, useRef } from 'react'

// Deterministic daily quiz selection based on date
function getDailyQuestion(): QuizQuestion & { topicTitle: string; topicId: string; moduleColor: string } {
  const today = new Date()
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  )

  const allQuestions: Array<QuizQuestion & { topicTitle: string; topicId: string; moduleColor: string }> = []
  for (const [topicId, content] of Object.entries(topicContents)) {
    const topic = topics[topicId as keyof typeof topics]
    if (!topic) continue
    const parentModule = modules.find(m => m.id === topic.moduleId)
    const moduleColor = parentModule?.color || 'emerald'
    for (const q of content.quizQuestions) {
      allQuestions.push({ ...q, topicTitle: topic.title, topicId, moduleColor })
    }
  }

  const index = dayOfYear % allQuestions.length
  return allQuestions[index]
}

function getTimeUntilMidnight(): { hours: number; minutes: number; seconds: number; totalSeconds: number } {
  const now = new Date()
  const midnight = new Date(now)
  midnight.setHours(24, 0, 0, 0)
  const diff = midnight.getTime() - now.getTime()
  const hours = Math.floor(diff / 3600000)
  const minutes = Math.floor((diff % 3600000) / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)
  return { hours, minutes, seconds, totalSeconds: Math.floor(diff / 1000) }
}

const TOTAL_DAY_SECONDS = 86400

// Flip clock digit component with CSS perspective flip effect
function FlipDigit({ value, urgent = false }: { value: string; urgent?: boolean }) {
  const isUrgent = urgent
  return (
    <div
      className="relative inline-flex flex-col items-center"
      style={{ perspective: '300px' }}
    >
      <div className={`relative border rounded-md min-w-[28px] text-center overflow-hidden transition-all duration-500 ${
        isUrgent
          ? 'bg-red-500/15 border-red-500/30'
          : 'bg-amber-500/10 border-amber-500/20'
      }`}
      style={isUrgent ? { animation: 'urgentGlowPulse 2s ease-in-out infinite' } : undefined}
      >
        {/* Upper half - static background */}
        <div className="px-1.5 pt-1 pb-0.5">
          <span className={`text-xs font-mono font-bold block ${isUrgent ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}>
            {value}
          </span>
        </div>
        {/* Center divider line */}
        <div className={`absolute left-0 right-0 top-1/2 h-px ${isUrgent ? 'bg-red-500/20' : 'bg-amber-500/15'}`} />
        {/* Lower half */}
        <div className="px-1.5 pt-0.5 pb-1">
          <AnimatePresence mode="wait">
            <motion.span
              key={value}
              initial={{ rotateX: 90, opacity: 0, y: 4 }}
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={{ rotateX: -90, opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={`text-xs font-mono font-bold block ${isUrgent ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}
              style={{ transformOrigin: 'center top' }}
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </div>
        {/* Glow overlay when urgent (< 1 hour) */}
        {isUrgent && (
          <div className="absolute inset-0 bg-gradient-to-b from-red-500/10 to-red-500/5 pointer-events-none"
            style={{ animation: 'pulseGlow 1.5s ease-in-out infinite' }}
          />
        )}
      </div>
    </div>
  )
}

// Pulsing colon separator with scale pulse
function PulsingColon({ urgent = false }: { urgent?: boolean }) {
  return (
    <motion.span
      className={`font-bold text-xs mx-0.5 ${urgent ? 'text-red-500/70' : 'text-amber-500/60'}`}
      animate={urgent ? { opacity: [1, 0.2, 1], scale: [1, 0.7, 1] } : { opacity: [1, 0.3, 1], scale: [1, 0.9, 1] }}
      transition={{ duration: urgent ? 0.5 : 1, repeat: Infinity, ease: 'easeInOut' }}
    >
      :
    </motion.span>
  )
}

// Celebration particle
function CelebrationParticle({ delay, color }: { delay: number; color: string }) {
  const angle = (delay * 72) % 360
  const distance = 40 + (delay * 17) % 60
  const rad = (angle * Math.PI) / 180
  const endX = Math.cos(rad) * distance
  const endY = Math.sin(rad) * distance

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
      style={{ backgroundColor: color }}
      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
      animate={{ x: endX, y: endY, scale: [0, 1.2, 0.5], opacity: [1, 1, 0] }}
      transition={{ duration: 0.8, delay: delay * 0.06, ease: 'easeOut' }}
    />
  )
}

export function DailyChallenge() {
  const { dailyChallengeDate, dailyChallengeAnswered, dailyChallengeCorrect, dailyChallengeStreak, markDailyChallenge } = useAppStore()
  const today = new Date().toISOString().split('T')[0]
  const isTodayAnswered = dailyChallengeDate === today && dailyChallengeAnswered
  const question = useMemo(() => getDailyQuestion(), [])

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(isTodayAnswered)
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 })
  const mountedRef = useRef(false)
  const [tick, setTick] = useState(0)
  const [justSelected, setJustSelected] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  const effectiveShowResult = showResult || isTodayAnswered

  useEffect(() => {
    mountedRef.current = true
    const interval = setInterval(() => {
      setTimeLeft(getTimeUntilMidnight())
      setTick(t => t + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleAnswer = useCallback((answerIndex: number) => {
    if (isTodayAnswered || effectiveShowResult) return
    setSelectedAnswer(answerIndex)
    setJustSelected(true)
    setTimeout(() => {
      setJustSelected(false)
      setShowResult(true)
      const isCorrect = answerIndex === question.correctAnswer
      if (isCorrect) {
        setShowCelebration(true)
        setTimeout(() => setShowCelebration(false), 1500)
      }
      setTimeout(() => {
        markDailyChallenge(isCorrect)
      }, 1500)
    }, 300)
  }, [isTodayAnswered, effectiveShowResult, question.correctAnswer, markDailyChallenge])

  const moduleColorMap: Record<string, string> = {
    'emerald': 'bg-emerald-500',
    'teal': 'bg-teal-500',
    'cyan': 'bg-cyan-500',
    'sky': 'bg-sky-500',
    'amber': 'bg-amber-500',
    'orange': 'bg-orange-500',
    'rose': 'bg-rose-500',
    'violet': 'bg-violet-500',
  }

  const moduleTextColorMap: Record<string, string> = {
    'emerald': 'text-emerald-600 dark:text-emerald-400',
    'teal': 'text-teal-600 dark:text-teal-400',
    'cyan': 'text-cyan-600 dark:text-cyan-400',
    'sky': 'text-sky-600 dark:text-sky-400',
    'amber': 'text-amber-600 dark:text-amber-400',
    'orange': 'text-orange-600 dark:text-orange-400',
    'rose': 'text-rose-600 dark:text-rose-400',
    'violet': 'text-violet-600 dark:text-violet-400',
  }

  const getAnswerStyle = (index: number) => {
    if (justSelected && index === selectedAnswer) {
      return 'border-amber-500 bg-amber-500/20 ring-2 ring-amber-500/30 shadow-lg shadow-amber-500/10 scale-[1.02]'
    }
    if (!effectiveShowResult) {
      return 'border-border/50 hover:border-amber-500/50 hover:bg-amber-500/5 hover:shadow-md hover:shadow-amber-500/5'
    }
    if (index === question.correctAnswer) {
      return 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/20 shadow-lg shadow-emerald-500/10'
    }
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return 'border-red-500 bg-red-500/15 text-red-700 dark:text-red-300 ring-2 ring-red-500/20 shadow-lg shadow-red-500/10'
    }
    return 'border-border/30 opacity-40'
  }

  const getAnswerIcon = (index: number) => {
    if (!effectiveShowResult) return null
    if (index === question.correctAnswer) {
      return (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12 }}
          className="shrink-0"
        >
          <CheckCircle2 className="h-6 w-6 text-emerald-500" />
        </motion.div>
      )
    }
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return (
        <motion.div
          initial={{ scale: 0, rotate: 180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12 }}
          className="shrink-0"
        >
          <XCircle className="h-6 w-6 text-red-500" />
        </motion.div>
      )
    }
    return null
  }

  const pad = (n: number) => String(n).padStart(2, '0')
  const timeProgressPercent = tick > 0 && timeLeft.totalSeconds > 0 ? (timeLeft.totalSeconds / TOTAL_DAY_SECONDS) * 100 : 0

  const celebrationColors = ['#f59e0b', '#ef4444', '#10b981', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899', '#14b8a6']

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Gradient border wrapper with animated shift and pulsing glow */}
        <div className="relative rounded-2xl p-[2px]" style={{
          background: 'linear-gradient(90deg, #f59e0b, #f97316, #ef4444, #f97316, #f59e0b)',
          backgroundSize: '300% 100%',
          animation: 'gradientShiftBorder 4s ease infinite',
        }}>
          {/* Pulsing glow overlay */}
          <div className="absolute -inset-1 rounded-2xl blur-md" style={{
            background: 'linear-gradient(90deg, rgba(245,158,11,0.15), rgba(249,115,22,0.15), rgba(239,68,68,0.15))',
            animation: 'pulseGlow 3s ease-in-out infinite',
          }} />
          <Card className="rounded-2xl border-0 overflow-hidden relative">
            <CardContent className="p-6 relative">
              {/* Celebration burst overlay */}
              <AnimatePresence>
                {showCelebration && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
                  >
                    <div className="relative w-40 h-40">
                      {celebrationColors.map((color, i) => (
                        <CelebrationParticle key={i} delay={i} color={color} />
                      ))}
                      {/* Center burst */}
                      <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.5, 1] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Trophy className="h-10 w-10 text-amber-500 drop-shadow-lg" />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <motion.div
                    className="h-11 w-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Flame className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h2 className="text-lg font-bold">Daily Challenge</h2>
                    <p className="text-xs text-muted-foreground">Test your knowledge every day</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Streak counter with fire gradient */}
                  {dailyChallengeStreak > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="relative flex items-center gap-1.5 rounded-full px-3 py-1 overflow-hidden border border-amber-500/20"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10" />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/30 to-red-500/20"
                        animate={{ opacity: [0.3, 0.8, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      />
                      <Flame className="h-3.5 w-3.5 text-amber-500 relative z-10" />
                      <span className="text-xs font-bold bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent relative z-10">
                        {dailyChallengeStreak} streak
                      </span>
                    </motion.div>
                  )}

                  {/* Flip-clock timer with urgent glow when < 1 hour */}
                  <div
                    className={`flex items-center gap-1 transition-all duration-500 rounded-lg px-2 py-1 ${
                      tick > 0 && timeLeft.hours < 1
                        ? 'bg-red-500/5 shadow-[0_0_16px_rgba(239,68,68,0.2)]'
                        : ''
                    }`}
                  >
                    <FlipDigit value={tick > 0 ? pad(timeLeft.hours) : '--'} urgent={tick > 0 && timeLeft.hours < 1} />
                    <PulsingColon urgent={tick > 0 && timeLeft.hours < 1} />
                    <FlipDigit value={tick > 0 ? pad(timeLeft.minutes) : '--'} urgent={tick > 0 && timeLeft.hours < 1} />
                    <PulsingColon urgent={tick > 0 && timeLeft.hours < 1} />
                    <FlipDigit value={tick > 0 ? pad(timeLeft.seconds) : '--'} urgent={tick > 0 && timeLeft.hours < 1} />
                  </div>
                </div>
              </div>

              {/* Time remaining progress bar */}
              <div className="mb-5">
                <div className="relative h-1.5 rounded-full bg-amber-500/10 overflow-hidden">
                  <motion.div
                    className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${timeProgressPercent}%` }}
                    transition={{ duration: 1, ease: 'linear' }}
                  />
                  <div className="absolute right-0 top-0 h-full w-2 bg-gradient-to-l from-red-500/50 to-transparent rounded-full" />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[9px] text-muted-foreground">Time remaining today</span>
                  <span className="text-[9px] text-amber-600 dark:text-amber-400 font-medium">
                    {tick > 0 ? `${pad(timeLeft.hours)}h ${pad(timeLeft.minutes)}m left` : '--h --m left'}
                  </span>
                </div>
              </div>

              {/* Topic source badge */}
              <div className="flex items-center gap-2 mb-4">
                <div className={`h-2 w-2 rounded-full ${moduleColorMap[question.moduleColor] || 'bg-emerald-500'}`} />
                <span className={`text-[11px] font-medium ${moduleTextColorMap[question.moduleColor] || 'text-emerald-600 dark:text-emerald-400'}`}>
                  {question.topicTitle}
                </span>
              </div>

              {/* Question */}
              <div className="mb-5">
                <p className="text-sm font-medium leading-relaxed">{question.question}</p>
              </div>

              {/* Answer options with gradient border on hover */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {question.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={isTodayAnswered || effectiveShowResult || justSelected}
                    className={`group relative flex items-center gap-3 p-4 rounded-xl border-2 text-left text-sm transition-all duration-200 ${getAnswerStyle(index)} ${
                      !effectiveShowResult && !isTodayAnswered && !justSelected ? 'cursor-pointer active:scale-[0.98]' : 'cursor-default'
                    }`}
                    whileHover={!effectiveShowResult && !isTodayAnswered && !justSelected ? { scale: 1.02 } : undefined}
                    whileTap={!effectiveShowResult && !isTodayAnswered && !justSelected ? { scale: 0.98 } : undefined}
                    animate={justSelected && index === selectedAnswer ? { scale: [1, 1.03, 1] } : undefined}
                    transition={justSelected && index === selectedAnswer ? { duration: 0.3 } : undefined}
                  >
                    {/* Gradient border overlay on hover (only when not answered) */}
                    {!effectiveShowResult && !isTodayAnswered && !justSelected && (
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-500/0 via-orange-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:via-orange-500/5 group-hover:to-amber-500/5 transition-all duration-300" />
                    )}
                    <span className={`h-7 w-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 relative z-10 ${
                      effectiveShowResult && index === question.correctAnswer
                        ? 'bg-emerald-500 text-white'
                        : effectiveShowResult && index === selectedAnswer && index !== question.correctAnswer
                          ? 'bg-red-500 text-white'
                          : justSelected && index === selectedAnswer
                            ? 'bg-amber-500 text-white'
                            : 'bg-muted text-muted-foreground group-hover:bg-amber-500/10 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1 font-medium relative z-10">{option}</span>
                    {getAnswerIcon(index)}
                  </motion.button>
                ))}
              </div>

              {/* Result reveal */}
              <AnimatePresence>
                {effectiveShowResult && selectedAnswer !== null && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className={`rounded-xl p-4 border-2 ${
                      selectedAnswer === question.correctAnswer
                        ? 'bg-emerald-500/5 border-emerald-500/30'
                        : 'bg-red-500/5 border-red-500/30'
                    }`}>
                      <div className="flex items-center gap-2 mb-2">
                        {selectedAnswer === question.correctAnswer ? (
                          <>
                            <motion.div
                              initial={{ rotate: -20, scale: 0 }}
                              animate={{ rotate: 0, scale: 1 }}
                              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                            >
                              <Trophy className="h-5 w-5 text-emerald-500" />
                            </motion.div>
                            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                              Correct! Well done!
                            </span>
                          </>
                        ) : (
                          <>
                            <motion.div
                              initial={{ rotate: 20, scale: 0 }}
                              animate={{ rotate: 0, scale: 1 }}
                              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                            >
                              <XCircle className="h-5 w-5 text-red-500" />
                            </motion.div>
                            <span className="text-sm font-bold text-red-600 dark:text-red-400">
                              Not quite right
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Already answered today message */}
              {isTodayAnswered && !effectiveShowResult && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 bg-muted/30 rounded-xl p-4 border border-border/50"
                >
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 flex items-center justify-center">
                    {dailyChallengeCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold">
                      {dailyChallengeCorrect ? "You got today's challenge right!" : "You already tried today's challenge"}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Come back tomorrow for a new question. {dailyChallengeStreak > 0 && `Current streak: ${dailyChallengeStreak}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="text-[10px]">Resets at midnight</span>
                  </div>
                </motion.div>
              )}

              {/* Bottom stats */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    <span>New question daily</span>
                  </div>
                  {dailyChallengeStreak > 0 && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Trophy className="h-3.5 w-3.5 text-amber-500" />
                      <span>Best streak: {dailyChallengeStreak}</span>
                    </div>
                  )}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {tick > 0 ? `Resets in ${pad(timeLeft.hours)}h ${pad(timeLeft.minutes)}m` : 'Resets at midnight'}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  )
}
