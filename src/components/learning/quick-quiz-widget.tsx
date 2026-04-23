'use client'

import { useState, useMemo, useCallback } from 'react'
import { useAppStore, modules, topics } from '@/lib/store'
import { topicContents, QuizQuestion } from '@/lib/topic-content'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Brain, CheckCircle2, XCircle, ArrowRight, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface QuestionWithTopic extends QuizQuestion {
  topicId: string
  topicTitle: string
  moduleColor: string
}

function getAllQuestions(): QuestionWithTopic[] {
  const allQuestions: QuestionWithTopic[] = []
  for (const [topicId, content] of Object.entries(topicContents)) {
    if (content.quizQuestions && content.quizQuestions.length > 0) {
      const topic = topics[topicId as keyof typeof topics]
      if (!topic) continue
      const parentModule = modules.find(m => m.id === topic.moduleId)
      const moduleColor = parentModule?.color || 'emerald'
      for (const q of content.quizQuestions) {
        allQuestions.push({
          ...q,
          topicId,
          topicTitle: topic.title,
          moduleColor,
        })
      }
    }
  }
  return allQuestions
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

export function QuickQuizWidget() {
  const { completedTopics, quizScores } = useAppStore()
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [questionKey, setQuestionKey] = useState(0)

  const allQuestions = useMemo(() => getAllQuestions(), [])

  const currentQuestion = useMemo(() => {
    if (allQuestions.length === 0) return null
    return allQuestions[currentQuestionIndex % allQuestions.length]
  }, [allQuestions, currentQuestionIndex])

  const handleAnswer = useCallback((answerIndex: number) => {
    if (isAnswered || !currentQuestion) return
    setSelectedAnswer(answerIndex)
    setIsAnswered(true)
    setTotalAnswered(prev => prev + 1)
    if (answerIndex === currentQuestion.correctAnswer) {
      setCorrectCount(prev => prev + 1)
    }
  }, [isAnswered, currentQuestion])

  const handleNextQuestion = useCallback(() => {
    // Pick a random next question (different from current)
    let nextIndex: number
    if (allQuestions.length <= 1) {
      nextIndex = 0
    } else {
      do {
        nextIndex = Math.floor(Math.random() * allQuestions.length)
      } while (nextIndex === currentQuestionIndex)
    }
    setCurrentQuestionIndex(nextIndex)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setQuestionKey(prev => prev + 1)
  }, [allQuestions.length, currentQuestionIndex])

  if (!currentQuestion) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6">
        <div className="rounded-xl p-[2px] bg-gradient-to-r from-cyan-500 to-sky-500">
          <Card className="bg-card rounded-[10px]">
            <CardContent className="p-6 text-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Brain className="h-10 w-10 mx-auto text-cyan-500 mb-3" />
              </motion.div>
              <p className="text-sm font-medium">Quick Quiz</p>
              <p className="text-xs text-muted-foreground mt-1">Complete quizzes in topics to unlock questions here!</p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer
  const labels = ['A', 'B', 'C', 'D']

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-6">
      <div className="rounded-xl p-[2px] bg-gradient-to-r from-cyan-500 to-sky-500">
        <Card className="bg-card rounded-[10px] overflow-hidden">
          <CardContent className="p-4 sm:p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Brain className="h-5 w-5 text-cyan-500" />
                </motion.div>
                <span className="text-sm font-bold">Quick Quiz</span>
              </div>
              <div className="flex items-center gap-2">
                {totalAnswered > 0 && (
                  <Badge variant="outline" className="text-[10px] gap-1 border-cyan-500/30 text-cyan-600 dark:text-cyan-400">
                    <Sparkles className="h-3 w-3" />
                    {correctCount}/{totalAnswered} correct
                  </Badge>
                )}
                <div className="flex items-center gap-1">
                  <div className={`h-2 w-2 rounded-full ${moduleColorMap[currentQuestion.moduleColor] || 'bg-emerald-500'}`} />
                  <span className="text-[10px] text-muted-foreground max-w-[120px] truncate">{currentQuestion.topicTitle}</span>
                </div>
              </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div
                key={questionKey}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-sm font-medium mb-3 leading-relaxed">{currentQuestion.question}</p>

                {/* Answer buttons - compact style */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {currentQuestion.options.map((option, idx) => {
                    let buttonStyle = 'border-border/60 bg-card hover:bg-muted/50 hover:border-border'
                    if (isAnswered) {
                      if (idx === currentQuestion.correctAnswer) {
                        buttonStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      } else if (idx === selectedAnswer && !isCorrect) {
                        buttonStyle = 'border-red-500 bg-red-500/10 text-red-700 dark:text-red-300'
                      } else {
                        buttonStyle = 'border-border/30 bg-muted/20 opacity-50'
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        disabled={isAnswered}
                        className={`text-left px-3 py-2 rounded-lg border text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${buttonStyle}`}
                        whileHover={!isAnswered ? { scale: 1.02 } : undefined}
                        whileTap={!isAnswered ? { scale: 0.98 } : undefined}
                      >
                        <span className={`shrink-0 h-5 w-5 rounded flex items-center justify-center text-[9px] font-bold ${
                          isAnswered && idx === currentQuestion.correctAnswer
                            ? 'bg-emerald-500 text-white'
                            : isAnswered && idx === selectedAnswer && !isCorrect
                            ? 'bg-red-500 text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {isAnswered && idx === currentQuestion.correctAnswer ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : isAnswered && idx === selectedAnswer && !isCorrect ? (
                            <XCircle className="h-3 w-3" />
                          ) : (
                            labels[idx]
                          )}
                        </span>
                        <span className="truncate">{option}</span>
                      </motion.button>
                    )
                  })}
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className={`rounded-lg p-2.5 mb-3 text-xs ${
                        isCorrect
                          ? 'bg-emerald-500/10 border border-emerald-500/20'
                          : 'bg-red-500/10 border border-red-500/20'
                      }`}>
                        <div className="flex items-center gap-1.5 mb-1">
                          {isCorrect ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          ) : (
                            <XCircle className="h-3.5 w-3.5 text-red-500" />
                          )}
                          <span className={`font-semibold ${isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                            {isCorrect ? 'Correct!' : 'Not quite'}
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{currentQuestion.explanation}</p>
                      </div>

                      <Button
                        size="sm"
                        onClick={handleNextQuestion}
                        className="w-full gap-1.5 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white border-0 text-xs h-8"
                      >
                        Next Question <ArrowRight className="h-3 w-3" />
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
