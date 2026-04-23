'use client'

import { useAppStore, topics, modules, TopicId } from '@/lib/store'
import { topicContents, QuizQuestion } from '@/lib/topic-content'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Brain, CheckCircle2, XCircle, ArrowRight, Sparkles, RotateCcw } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, useCallback, useEffect, useRef } from 'react'

interface WeightedQuestion extends QuizQuestion {
  topicId: string
  topicTitle: string
  moduleColor: string
  weight: number
}

function getAllQuestions(): WeightedQuestion[] {
  const allQuestions: WeightedQuestion[] = []
  for (const [topicId, content] of Object.entries(topicContents)) {
    const topic = topics[topicId as TopicId]
    if (!topic) continue
    const parentModule = modules.find(m => m.id === topic.moduleId)
    const moduleColor = parentModule?.color || 'emerald'
    for (const q of content.quizQuestions) {
      allQuestions.push({ ...q, topicId, topicTitle: topic.title, moduleColor, weight: 0 })
    }
  }
  return allQuestions
}

function selectQuestion(
  allQuestions: WeightedQuestion[],
  quizScores: Record<string, number>,
  completedTopics: Set<TopicId>,
  spacedRepetitionReviews: Record<string, number>,
  questionHistory: Set<string>
): WeightedQuestion | null {
  if (allQuestions.length === 0) return null

  const available = allQuestions.filter(q => !questionHistory.has(q.id))
  const pool = available.length > 0 ? available : allQuestions

  const weighted = pool.map(q => {
    const score = quizScores[q.topicId] ?? -1
    const lastReviewed = spacedRepetitionReviews[q.topicId] ?? 0
    const timeSinceReview = Date.now() - lastReviewed
    const isCompleted = completedTopics.has(q.topicId as TopicId)

    let weight = 0

    if (score >= 0 && score < 80) {
      weight += (80 - score) * 3
    }

    if (!isCompleted) {
      weight += 40
    }

    if (lastReviewed === 0) {
      weight += 50
    } else {
      const daysSinceReview = timeSinceReview / 86400000
      weight += Math.min(daysSinceReview * 8, 50)
    }

    weight += (q.id.charCodeAt(0) * 7 + q.id.charCodeAt(q.id.length - 1) * 13) % 10

    return { ...q, weight }
  })

  weighted.sort((a, b) => b.weight - a.weight)
  return weighted[0]
}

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

// Memory strength color based on score
function getMemoryStrength(score: number | undefined): { level: string; color: string; bgColor: string; percent: number } {
  if (score === undefined) return { level: 'New', color: 'text-violet-500', bgColor: 'bg-violet-500', percent: 0 }
  if (score >= 90) return { level: 'Strong', color: 'text-emerald-500', bgColor: 'bg-emerald-500', percent: 100 }
  if (score >= 70) return { level: 'Good', color: 'text-teal-500', bgColor: 'bg-teal-500', percent: 70 }
  if (score >= 50) return { level: 'Fair', color: 'text-amber-500', bgColor: 'bg-amber-500', percent: 40 }
  return { level: 'Weak', color: 'text-red-500', bgColor: 'bg-red-500', percent: 20 }
}

// Circular progress component for session accuracy
function CircularProgress({ percent, size = 44 }: { percent: number; size?: number }) {
  const radius = (size - 4) / 2
  const circumference = 2 * Math.PI * radius
  const strokeColor = percent >= 80 ? '#10b981' : percent >= 60 ? '#f59e0b' : '#ef4444'

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth={3} className="text-muted/30" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={strokeColor}
          strokeWidth={3} strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - percent / 100) }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-bold">{Math.round(percent)}%</span>
      </div>
    </div>
  )
}

// Animated percentage counter
function AnimatedCounter({ target, duration = 800 }: { target: number; duration?: number }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const startTime = Date.now()
    const startVal = current
    const diff = target - startVal

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease out cubic
      setCurrent(Math.round(startVal + diff * eased))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [target, duration])

  return <>{current}</>
}

export function SpacedRepetition() {
  const {
    quizScores,
    completedTopics,
    spacedRepetitionReviews,
    spacedRepetitionToday,
    spacedRepetitionLastDate,
    markSpacedReview,
  } = useAppStore()

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [sessionCorrect, setSessionCorrect] = useState(0)
  const [sessionTotal, setSessionTotal] = useState(0)
  const [questionHistory, setQuestionHistory] = useState<Set<string>>(new Set())
  const [questionKey, setQuestionKey] = useState(0)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    requestAnimationFrame(() => setMounted(true))
  }, [])

  const allQuestions = useMemo(() => getAllQuestions(), [])

  const currentQuestion = useMemo(
    () => selectQuestion(allQuestions, quizScores, completedTopics, spacedRepetitionReviews, questionHistory),
    [allQuestions, quizScores, completedTopics, spacedRepetitionReviews, questionHistory]
  )

  const today = new Date().toISOString().split('T')[0]
  const isSameDay = spacedRepetitionLastDate === today
  const todayCount = isSameDay ? spacedRepetitionToday : 0

  const sessionAccuracy = sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0

  const memoryStrength = getMemoryStrength(currentQuestion ? quizScores[currentQuestion.topicId] : undefined)

  const handleAnswer = useCallback((answerIndex: number) => {
    if (isAnswered || !currentQuestion) return
    setSelectedAnswer(answerIndex)
    setIsAnswered(true)
    setSessionTotal(prev => prev + 1)
    if (answerIndex === currentQuestion.correctAnswer) {
      setSessionCorrect(prev => prev + 1)
    }
    markSpacedReview(currentQuestion.topicId)
  }, [isAnswered, currentQuestion, markSpacedReview])

  const handleNextQuestion = useCallback(() => {
    if (currentQuestion) {
      setQuestionHistory(prev => new Set([...prev, currentQuestion.id]))
    }
    setSelectedAnswer(null)
    setIsAnswered(false)
    setQuestionKey(prev => prev + 1)
  }, [currentQuestion])

  const getAnswerStyle = (index: number) => {
    if (!isAnswered || !currentQuestion) {
      return 'border-border/50 hover:border-violet-500/50 hover:bg-violet-500/5'
    }
    if (index === currentQuestion.correctAnswer) {
      return 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
    }
    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return 'border-red-500 bg-red-500/10 text-red-700 dark:text-red-300'
    }
    return 'border-border/30 opacity-50'
  }

  const getAnswerIcon = (index: number) => {
    if (!isAnswered || !currentQuestion) return null
    if (index === currentQuestion.correctAnswer) {
      return <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
    }
    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return <XCircle className="h-4 w-4 text-red-500 shrink-0" />
    }
    return null
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Gradient border wrapper */}
        <div className="relative rounded-2xl p-[2px] bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500">
          <Card className="rounded-2xl border-0 overflow-hidden">
            <CardContent className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <motion.div
                    className="h-11 w-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/20"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Brain className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h2 className="text-lg font-bold">Spaced Review</h2>
                    <p className="text-xs text-muted-foreground">Review topics to boost retention</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Session accuracy circular progress */}
                  {sessionTotal > 0 && (
                    <div className="flex items-center gap-2">
                      <CircularProgress percent={sessionAccuracy} />
                      <div className="hidden sm:block">
                        <p className="text-[10px] font-semibold">Accuracy</p>
                        <p className="text-[9px] text-muted-foreground">{sessionCorrect}/{sessionTotal}</p>
                      </div>
                    </div>
                  )}

                  {/* Today's review count */}
                  <div className="flex items-center gap-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full px-3 py-1">
                    <Sparkles className="h-3.5 w-3.5 text-violet-500" />
                    <span className="text-xs font-bold text-violet-600 dark:text-violet-400">
                      {todayCount} reviewed today
                    </span>
                  </div>
                </div>
              </div>

              {/* No questions available */}
              {!currentQuestion && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="h-14 w-14 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-4">
                    <Brain className="h-7 w-7 text-violet-500" />
                  </div>
                  <p className="text-sm font-semibold mb-1">No questions available yet</p>
                  <p className="text-xs text-muted-foreground max-w-sm">
                    Complete some quizzes first to unlock spaced repetition review questions.
                  </p>
                </div>
              )}

              {/* Question area */}
              <AnimatePresence mode="wait">
                {mounted && currentQuestion && (
                  <motion.div
                    key={questionKey}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Topic source badge + Memory strength meter */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${moduleColorMap[currentQuestion.moduleColor] || 'bg-violet-500'}`} />
                        <span className={`text-[11px] font-medium ${moduleTextColorMap[currentQuestion.moduleColor] || 'text-violet-600 dark:text-violet-400'}`}>
                          {currentQuestion.topicTitle}
                        </span>
                      </div>

                      {/* Memory strength meter */}
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-semibold ${memoryStrength.color}`}>
                          {memoryStrength.level}
                        </span>
                        <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${memoryStrength.bgColor}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${memoryStrength.percent}%` }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                          />
                        </div>
                        {quizScores[currentQuestion.topicId] !== undefined && (
                          <span className="text-[10px] text-muted-foreground">
                            <AnimatedCounter target={quizScores[currentQuestion.topicId]} />%
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Pulsing brain while waiting */}
                    <div className="mb-5 relative">
                      {!isAnswered && (
                        <motion.div
                          className="absolute -left-1 top-0.5 text-violet-500/30"
                          animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.1, 0.9] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          <Brain className="h-5 w-5" />
                        </motion.div>
                      )}
                      <p className="text-sm font-medium leading-relaxed pl-5">{currentQuestion.question}</p>
                    </div>

                    {/* Answer options with staggered entry */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                      {currentQuestion.options.map((option, index) => (
                        <motion.button
                          key={index}
                          onClick={() => handleAnswer(index)}
                          disabled={isAnswered}
                          className={`flex items-center gap-2.5 p-3 rounded-xl border-2 text-left text-sm transition-all duration-200 ${getAnswerStyle(index)} ${
                            !isAnswered ? 'cursor-pointer active:scale-[0.98]' : 'cursor-default'
                          }`}
                          whileHover={!isAnswered ? { scale: 1.01 } : undefined}
                          whileTap={!isAnswered ? { scale: 0.98 } : undefined}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: index * 0.08 }}
                        >
                          <span className={`h-6 w-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                            isAnswered && index === currentQuestion.correctAnswer
                              ? 'bg-emerald-500 text-white'
                              : isAnswered && index === selectedAnswer && index !== currentQuestion.correctAnswer
                                ? 'bg-red-500 text-white'
                                : 'bg-muted text-muted-foreground'
                          }`}>
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="flex-1">{option}</span>
                          {getAnswerIcon(index)}
                        </motion.button>
                      ))}
                    </div>

                    {/* Result reveal */}
                    <AnimatePresence>
                      {isAnswered && selectedAnswer !== null && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <div className={`rounded-xl p-4 border-2 ${
                            selectedAnswer === currentQuestion.correctAnswer
                              ? 'bg-emerald-500/5 border-emerald-500/30'
                              : 'bg-red-500/5 border-red-500/30'
                          }`}>
                            <div className="flex items-center gap-2 mb-2">
                              {selectedAnswer === currentQuestion.correctAnswer ? (
                                <>
                                  <motion.div
                                    initial={{ rotate: -20, scale: 0 }}
                                    animate={{ rotate: 0, scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                                  >
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                  </motion.div>
                                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                                    Great recall!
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
                                    We&apos;ll review this again soon
                                  </span>
                                </>
                              )}
                            </div>
                            {selectedAnswer !== currentQuestion.correctAnswer && (
                              <p className="text-xs text-muted-foreground leading-relaxed mb-1">
                                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                                  Correct answer: {currentQuestion.options[currentQuestion.correctAnswer]}
                                </span>
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {currentQuestion.explanation}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Next Question button with shimmer */}
                    <AnimatePresence>
                      {isAnswered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.3, delay: 0.3 }}
                          className="mt-4 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <RotateCcw className="h-3.5 w-3.5 text-violet-500" />
                            <span>Smart selection based on your progress</span>
                          </div>
                          <Button
                            size="sm"
                            onClick={handleNextQuestion}
                            className="relative gap-1.5 bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white border-0 shadow-md shadow-violet-500/20 overflow-hidden"
                          >
                            {/* Shimmer effect */}
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                              animate={{ x: ['-100%', '200%'] }}
                              transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
                            />
                            <span className="relative z-10">Next Question</span>
                            <ArrowRight className="h-3.5 w-3.5 relative z-10" />
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom stats */}
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-violet-500" />
                    <span>{todayCount} question{todayCount !== 1 ? 's' : ''} reviewed today</span>
                  </div>
                  {sessionTotal > 0 && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Brain className="h-3.5 w-3.5 text-violet-500" />
                      <span>Session: <AnimatedCounter target={sessionAccuracy} />% accuracy</span>
                    </div>
                  )}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  Priority: low scores &amp; older reviews
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  )
}
