'use client'

import { QuizQuestion } from '@/lib/topic-content'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  CheckCircle2, X, ChevronLeft, ChevronRight,
  RotateCcw, ArrowLeft, BookOpen, Lightbulb
} from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface QuizReviewProps {
  questions: QuizQuestion[]
  userAnswers: number[]
  onRetakeQuiz: () => void
  onBackToQuiz: () => void
}

export function QuizReview({ questions, userAnswers, onRetakeQuiz, onBackToQuiz }: QuizReviewProps) {
  const [currentQ, setCurrentQ] = useState(0)

  if (questions.length === 0) {
    return <p className="text-sm text-muted-foreground">No quiz data available for review.</p>
  }

  const totalQuestions = questions.length
  const correctCount = questions.reduce((acc, q, i) => {
    return acc + (userAnswers[i] === q.correctAnswer ? 1 : 0)
  }, 0)
  const percentage = Math.round((correctCount / totalQuestions) * 100)

  const question = questions[currentQ]
  const userAnswer = userAnswers[currentQ]
  const isCorrect = userAnswer === question.correctAnswer

  return (
    <div className="space-y-6">
      {/* Score Summary */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3"
      >
        <div className={`inline-flex h-16 w-16 rounded-full items-center justify-center ${
          percentage >= 60
            ? 'bg-emerald-100 dark:bg-emerald-900/30'
            : 'bg-red-100 dark:bg-red-900/30'
        }`}>
          {percentage >= 60 ? (
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          ) : (
            <X className="h-8 w-8 text-red-500" />
          )}
        </div>
        <div>
          <h3 className="text-xl font-bold">Quiz Review</h3>
          <p className="text-2xl font-bold mt-1">
            <span className={percentage >= 60 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
              {correctCount}
            </span>
            <span className="text-muted-foreground">/{totalQuestions}</span>
            <span className="text-base font-normal text-muted-foreground ml-2">({percentage}%)</span>
          </p>
        </div>
        <Progress value={percentage} className="max-w-xs mx-auto h-2" />
        <p className="text-sm text-muted-foreground">
          {percentage >= 80
            ? 'Excellent work! Review your answers below.'
            : percentage >= 60
              ? 'Good job! Review the questions you missed.'
              : 'Keep practicing! Review the correct answers below.'}
        </p>
      </motion.div>

      <Separator />

      {/* Progress bar showing review position */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            Reviewing Question {currentQ + 1} of {totalQuestions}
          </span>
          <div className="flex items-center gap-1">
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              {correctCount} correct
            </span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-red-600 dark:text-red-400 font-medium">
              {totalQuestions - correctCount} incorrect
            </span>
          </div>
        </div>
        <Progress value={((currentQ + 1) / totalQuestions) * 100} className="h-1.5" />
      </div>

      {/* Question Navigation Dots */}
      <div className="flex flex-wrap gap-1.5 justify-center">
        {questions.map((q, i) => {
          const answerIsCorrect = userAnswers[i] === q.correctAnswer
          return (
            <button
              key={i}
              onClick={() => setCurrentQ(i)}
              className={`h-7 w-7 rounded-full text-xs font-medium transition-all duration-200 flex items-center justify-center ${
                i === currentQ
                  ? 'ring-2 ring-primary ring-offset-2 ring-offset-background scale-110'
                  : ''
              } ${
                answerIsCorrect
                  ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
                  : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'
              }`}
              title={`Question ${i + 1}: ${answerIsCorrect ? 'Correct' : 'Incorrect'}`}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      {/* Current Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className={`border-2 ${
            isCorrect
              ? 'border-emerald-500/40 dark:border-emerald-500/30'
              : 'border-red-500/40 dark:border-red-500/30'
          }`}>
            <CardContent className="p-5 space-y-4">
              {/* Question Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
                    {currentQ + 1}
                  </span>
                  <h4 className="font-semibold text-sm leading-relaxed pt-0.5">
                    {question.question}
                  </h4>
                </div>
                <Badge
                  variant={isCorrect ? 'default' : 'destructive'}
                  className={`shrink-0 text-[10px] ${
                    isCorrect
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 hover:bg-emerald-100'
                      : ''
                  }`}
                >
                  {isCorrect ? (
                    <><CheckCircle2 className="h-3 w-3 mr-1" /> Correct</>
                  ) : (
                    <><X className="h-3 w-3 mr-1" /> Incorrect</>
                  )}
                </Badge>
              </div>

              {/* Options */}
              <div className="space-y-2">
                {question.options.map((option, idx) => {
                  const isUserAnswer = idx === userAnswer
                  const isCorrectAnswer = idx === question.correctAnswer
                  const isWrongSelection = isUserAnswer && !isCorrectAnswer
                  const isMissedCorrect = isCorrectAnswer && !isUserAnswer

                  let optionClass = 'border bg-muted/30'
                  let indicatorIcon = null

                  if (isCorrectAnswer && isUserAnswer) {
                    // User selected the correct answer
                    optionClass = 'border-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                    indicatorIcon = <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  } else if (isWrongSelection) {
                    // User selected wrong answer
                    optionClass = 'border-2 border-red-500 bg-red-50 dark:bg-red-950/40'
                    indicatorIcon = <X className="h-4 w-4 text-red-500 shrink-0" />
                  } else if (isMissedCorrect) {
                    // Correct answer user didn't select
                    optionClass = 'border-2 border-emerald-500/50 bg-emerald-50/30 dark:bg-emerald-950/20'
                    indicatorIcon = <CheckCircle2 className="h-4 w-4 text-emerald-500/70 shrink-0" />
                  }

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 rounded-lg px-4 py-2.5 transition-colors ${optionClass}`}
                    >
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium ${
                        isCorrectAnswer && isUserAnswer
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : isWrongSelection
                            ? 'border-red-500 bg-red-500 text-white'
                            : isMissedCorrect
                              ? 'border-emerald-500/50 text-emerald-600 dark:text-emerald-400'
                              : 'border-muted-foreground/30 text-muted-foreground'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className={`text-sm flex-1 ${
                        isCorrectAnswer
                          ? 'font-medium text-emerald-700 dark:text-emerald-300'
                          : isWrongSelection
                            ? 'text-red-700 dark:text-red-300'
                            : 'text-muted-foreground'
                      }`}>
                        {option}
                      </span>
                      {indicatorIcon}
                    </div>
                  )
                })}
              </div>

              {/* Explanation */}
              <div className="rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-800/30 p-3">
                <div className="flex items-start gap-2">
                  <Lightbulb className="h-4 w-4 mt-0.5 text-amber-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1">Explanation</p>
                    <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">{question.explanation}</p>
                  </div>
                </div>
              </div>

              {/* Answer summary for this question */}
              {!isCorrect && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Your answer: <strong className="text-red-600 dark:text-red-400">{String.fromCharCode(65 + userAnswer)}. {question.options[userAnswer]}</strong></span>
                  <span className="text-muted-foreground/50">→</span>
                  <span>Correct: <strong className="text-emerald-600 dark:text-emerald-400">{String.fromCharCode(65 + question.correctAnswer)}. {question.options[question.correctAnswer]}</strong></span>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={currentQ === 0}
          onClick={() => setCurrentQ(prev => prev - 1)}
        >
          <ChevronLeft className="h-4 w-4 mr-1" /> Previous
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onBackToQuiz}
          >
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Quiz
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onRetakeQuiz}
          >
            <RotateCcw className="h-4 w-4 mr-1" /> Retake Quiz
          </Button>
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={currentQ === totalQuestions - 1}
          onClick={() => setCurrentQ(prev => prev + 1)}
        >
          Next <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>

      {/* Full Question List (Expandable scrollable) */}
      <Separator />
      <div>
        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <BookOpen className="h-4 w-4" /> All Questions Summary
        </h4>
        <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
          {questions.map((q, i) => {
            const answerIsCorrect = userAnswers[i] === q.correctAnswer
            return (
              <button
                key={i}
                onClick={() => setCurrentQ(i)}
                className={`w-full text-left rounded-lg border p-3 transition-all duration-200 hover:shadow-sm ${
                  answerIsCorrect
                    ? 'border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/30 dark:bg-emerald-950/10'
                    : 'border-red-200 dark:border-red-800/50 bg-red-50/30 dark:bg-red-950/10'
                } ${i === currentQ ? 'ring-2 ring-primary ring-offset-1 ring-offset-background' : ''}`}
              >
                <div className="flex items-start gap-2">
                  <span className="shrink-0 mt-0.5">
                    {answerIsCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <X className="h-4 w-4 text-red-500" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium truncate">{q.question}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        variant={answerIsCorrect ? 'default' : 'destructive'}
                        className={`text-[9px] px-1.5 py-0 ${
                          answerIsCorrect
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 hover:bg-emerald-100'
                            : ''
                        }`}
                      >
                        {answerIsCorrect ? 'Correct' : 'Incorrect'}
                      </Badge>
                      {!answerIsCorrect && (
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400">
                          Answer: {String.fromCharCode(65 + q.correctAnswer)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex justify-center gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onBackToQuiz}
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Quiz
        </Button>
        <Button onClick={onRetakeQuiz}>
          <RotateCcw className="h-4 w-4 mr-2" /> Retake Quiz
        </Button>
      </div>
    </div>
  )
}
