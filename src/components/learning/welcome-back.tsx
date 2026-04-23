'use client'

import { useAppStore, topics, TopicId } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, BookOpen, Flame, TrendingUp, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export function WelcomeBack() {
  const { completedTopics, currentStreak, recentTopics, setCurrentTopic, quizScores } = useAppStore()

  // Don't show if user hasn't started
  if (completedTopics.size === 0) return null

  const totalTopics = Object.keys(topics).length
  const completionPct = Math.round((completedTopics.size / totalTopics) * 100)
  const lastTopic = recentTopics.length > 0 ? recentTopics[0] : null
  const lastTopicData = lastTopic ? topics[lastTopic] : null
  const quizAvg = Object.values(quizScores).length > 0
    ? Math.round(Object.values(quizScores).reduce((a, b) => a + b, 0) / Object.values(quizScores).length)
    : 0

  // Get time of day greeting
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <Card className="relative overflow-hidden border-emerald-200/50 dark:border-emerald-800/30 bg-gradient-to-r from-emerald-50/80 via-teal-50/50 to-cyan-50/80 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-cyan-950/30">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-200/30 dark:from-emerald-700/10 to-transparent rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-cyan-200/30 dark:from-cyan-700/10 to-transparent rounded-tr-full" />
        
        <CardContent className="p-4 sm:p-5 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-100" suppressHydrationWarning>
                  {greeting}! Welcome back 👋
                </h3>
                <p className="text-xs text-emerald-700/70 dark:text-emerald-300/70 mt-0.5">
                  You&apos;ve completed <span className="font-bold text-emerald-600 dark:text-emerald-400">{completedTopics.size}/{totalTopics}</span> topics ({completionPct}%)
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600/80 dark:text-emerald-400/80">
                    <Flame className="h-3 w-3" />
                    <span className="font-medium">{currentStreak} day streak</span>
                  </div>
                  {quizAvg > 0 && (
                    <div className="flex items-center gap-1 text-[10px] text-emerald-600/80 dark:text-emerald-400/80">
                      <TrendingUp className="h-3 w-3" />
                      <span className="font-medium">{quizAvg}% avg score</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Progress bar mini */}
              <div className="hidden sm:flex items-center gap-2 mr-2">
                <div className="w-24 h-2 bg-emerald-200/50 dark:bg-emerald-800/30 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${completionPct}%` }}
                    transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{completionPct}%</span>
              </div>
              {lastTopicData && (
                <Button
                  size="sm"
                  onClick={() => setCurrentTopic(lastTopic as TopicId)}
                  className="gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md shadow-emerald-500/20"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Continue Learning
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
