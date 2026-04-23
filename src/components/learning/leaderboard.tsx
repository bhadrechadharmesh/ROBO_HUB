'use client'

import { useAppStore, modules, topics } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Trophy, TrendingUp, Brain, Flame, Target, Award,
  BarChart3, Users, Star, Zap, Medal, Crown,
  Sparkles, ArrowUp, ArrowDown, Minus
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useMemo } from 'react'

// Simulated class average benchmarks
const CLASS_AVERAGES = {
  topicsCompleted: 8,
  avgQuizScore: 62,
  streak: 3,
  quizzesPassed: 5,
  completionPct: 32,
}

function getPercentile(completedCount: number, avgScore: number): number {
  // Spec formula: completedTopics.size * 4 + avgScore * 0.2
  const rawScore = completedCount * 4 + avgScore * 0.2
  // Map to a 0-100 percentile range
  const maxPossible = 25 * 4 + 100 * 0.2 // = 120
  const basePct = Math.min((rawScore / maxPossible) * 100, 100)
  // Apply some non-linearity to make it feel more realistic
  if (basePct >= 80) return Math.min(99, 88 + Math.floor((basePct - 80) * 0.55))
  if (basePct >= 50) return 60 + Math.floor((basePct - 50) * 0.93)
  if (basePct >= 25) return 30 + Math.floor((basePct - 25) * 1.2)
  return Math.max(3, Math.floor(basePct * 1.2))
}

function getMotivationalMessage(percentile: number): { text: string; emoji: string; color: string } {
  if (percentile >= 90) return { text: "Outstanding! You're in the elite tier!", emoji: '🏆', color: 'from-amber-500 to-orange-500' }
  if (percentile >= 80) return { text: "Amazing! You're ahead of most students!", emoji: '🌟', color: 'from-emerald-500 to-teal-500' }
  if (percentile >= 70) return { text: "Great progress! Keep pushing forward!", emoji: '💪', color: 'from-cyan-500 to-sky-500' }
  if (percentile >= 50) return { text: "Solid work! You're above average!", emoji: '👍', color: 'from-sky-500 to-blue-500' }
  if (percentile >= 30) return { text: "Good start! There's room to grow!", emoji: '🌱', color: 'from-violet-500 to-purple-500' }
  return { text: "Every journey starts with a single step!", emoji: '🎯', color: 'from-rose-500 to-pink-500' }
}

function getBadges(percentile: number, completionPct: number, avgScore: number, streak: number) {
  const badges: Array<{ name: string; icon: React.ReactNode; color: string; earned: boolean; description: string }> = []

  badges.push({
    name: 'Top 10%',
    icon: <Crown className="h-3.5 w-3.5" />,
    color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    earned: percentile >= 90,
    description: 'Reach 90th percentile',
  })
  badges.push({
    name: 'Top 25%',
    icon: <Medal className="h-3.5 w-3.5" />,
    color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    earned: percentile >= 75,
    description: 'Reach 75th percentile',
  })
  badges.push({
    name: 'Quick Learner',
    icon: <Zap className="h-3.5 w-3.5" />,
    color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    earned: percentile >= 60 && completionPct >= 40,
    description: 'Fast topic completion',
  })
  badges.push({
    name: 'Consistent Scholar',
    icon: <Star className="h-3.5 w-3.5" />,
    color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    earned: percentile >= 50 && streak >= 7,
    description: '7+ day streak & above average',
  })
  badges.push({
    name: 'Quiz Ace',
    icon: <Brain className="h-3.5 w-3.5" />,
    color: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
    earned: avgScore >= 80,
    description: '80%+ average quiz score',
  })
  badges.push({
    name: 'Rising Star',
    icon: <TrendingUp className="h-3.5 w-3.5" />,
    color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    earned: completionPct >= 20 && avgScore >= 60,
    description: '20%+ completed & 60%+ quiz score',
  })

  return badges
}

function ComparisonBar({
  label,
  yourValue,
  avgValue,
  maxValue,
  unit = '',
  icon,
  color,
  barGradient,
  delay = 0,
}: {
  label: string
  yourValue: number
  avgValue: number
  maxValue: number
  unit?: string
  icon: React.ReactNode
  color: string
  barGradient: string
  delay?: number
}) {
  const yourPct = Math.min((yourValue / maxValue) * 100, 100)
  const avgPct = Math.min((avgValue / maxValue) * 100, 100)
  const diff = yourValue - avgValue
  const isAhead = diff > 0

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`h-7 w-7 rounded-md flex items-center justify-center ${color}`}>
            {icon}
          </div>
          <span className="text-sm font-medium">{label}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-foreground">{yourValue}{unit}</span>
          <span className="text-muted-foreground">vs</span>
          <span className="text-muted-foreground">{avgValue}{unit} avg</span>
          {diff !== 0 && (
            <Badge
              variant="outline"
              className={`text-[9px] px-1.5 py-0 ${
                isAhead
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
              }`}
            >
              {isAhead ? <ArrowUp className="h-2 w-2 mr-0.5" /> : <ArrowDown className="h-2 w-2 mr-0.5" />}
              {Math.abs(diff)}{unit}
            </Badge>
          )}
          {diff === 0 && (
            <Badge variant="outline" className="text-[9px] px-1.5 py-0 bg-muted/30 text-muted-foreground border-muted/30">
              <Minus className="h-2 w-2 mr-0.5" /> Same
            </Badge>
          )}
        </div>
      </div>
      {/* Progress bars */}
      <div className="space-y-1.5">
        {/* Your bar */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-medium text-foreground/80 w-8 shrink-0">You</span>
          <div className="flex-1 h-4 bg-muted/40 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${yourPct}%` }}
              transition={{ delay, duration: 0.8, ease: 'easeOut' }}
              className={`h-full rounded-full bg-gradient-to-r ${barGradient}`}
            />
            {yourPct > 15 && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.5 }}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-bold text-white drop-shadow-sm"
              >
                {yourValue}{unit}
              </motion.span>
            )}
          </div>
        </div>
        {/* Average bar */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-medium text-muted-foreground/60 w-8 shrink-0">Avg</span>
          <div className="flex-1 h-3 bg-muted/30 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${avgPct}%` }}
              transition={{ delay: delay + 0.2, duration: 0.8, ease: 'easeOut' }}
              className="h-full rounded-full bg-muted-foreground/20"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export function Leaderboard() {
  const { completedTopics, quizScores, currentStreak, longestStreak } = useAppStore()

  const totalTopics = Object.keys(topics).length
  const completedCount = completedTopics.size
  const completionPct = Math.round((completedCount / totalTopics) * 100)
  const quizScoresArr = Object.values(quizScores)
  const avgScore = quizScoresArr.length > 0
    ? Math.round(quizScoresArr.reduce((a, b) => a + b, 0) / quizScoresArr.length)
    : 0
  const quizzesPassed = quizScoresArr.filter(s => s >= 60).length

  const percentile = useMemo(
    () => getPercentile(completedCount, avgScore),
    [completedCount, avgScore]
  )

  const motivation = useMemo(() => getMotivationalMessage(percentile), [percentile])

  const badges = useMemo(
    () => getBadges(percentile, completionPct, avgScore, currentStreak),
    [percentile, completionPct, avgScore, currentStreak]
  )

  const earnedBadges = badges.filter(b => b.earned)

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
          <Trophy className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
        </div>
        <h2 className="text-lg font-semibold">Study Leaderboard</h2>
        <span className="text-xs text-muted-foreground hidden sm:inline">You vs. Class Average</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Comparison Bars */}
        <div className="lg:col-span-2 space-y-5">
          <Card className="overflow-hidden">
            {/* Gradient top bar */}
            <div className="h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />
            <CardContent className="p-5 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Users className="h-4 w-4" />
                  How You Compare
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                  Based on {totalTopics} topics & class benchmarks
                </div>
              </div>

              <ComparisonBar
                label="Topics Completed"
                yourValue={completedCount}
                avgValue={CLASS_AVERAGES.topicsCompleted}
                maxValue={totalTopics}
                icon={<BarChart3 className="h-3 w-3" />}
                color="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                barGradient="from-emerald-500 to-teal-500"
                delay={0}
              />

              <ComparisonBar
                label="Average Quiz Score"
                yourValue={avgScore}
                avgValue={CLASS_AVERAGES.avgQuizScore}
                maxValue={100}
                unit="%"
                icon={<Brain className="h-3 w-3" />}
                color="bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                barGradient="from-cyan-500 to-sky-500"
                delay={0.15}
              />

              <ComparisonBar
                label="Current Streak"
                yourValue={currentStreak}
                avgValue={CLASS_AVERAGES.streak}
                maxValue={30}
                unit="d"
                icon={<Flame className="h-3 w-3" />}
                color="bg-orange-500/10 text-orange-600 dark:text-orange-400"
                barGradient="from-orange-500 to-red-500"
                delay={0.3}
              />

              <ComparisonBar
                label="Quizzes Passed"
                yourValue={quizzesPassed}
                avgValue={CLASS_AVERAGES.quizzesPassed}
                maxValue={25}
                icon={<Target className="h-3 w-3" />}
                color="bg-violet-500/10 text-violet-600 dark:text-violet-400"
                barGradient="from-violet-500 to-purple-500"
                delay={0.45}
              />
            </CardContent>
          </Card>
        </div>

        {/* Percentile & Badges */}
        <div className="space-y-4">
          {/* Percentile Card */}
          <Card className="overflow-hidden">
            <div className={`bg-gradient-to-br ${motivation.color} p-5 text-white text-center relative overflow-hidden`}>
              {/* Decorative background pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '20px 20px'
              }} />
              <p className="text-xs font-medium text-white/70 uppercase tracking-wider mb-1 relative">Your Percentile</p>
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="text-5xl font-extrabold mb-1 relative"
              >
                {percentile}
                <span className="text-2xl font-bold text-white/80">%</span>
              </motion.div>
              <p className="text-sm text-white/90 relative">
                {motivation.emoji} {motivation.text}
              </p>
            </div>
            <CardContent className="p-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Bottom</span>
                <span className="font-semibold text-foreground">You</span>
                <span>Top</span>
              </div>
              <div className="relative h-4 bg-muted/40 rounded-full mt-1 overflow-hidden">
                {/* Background markers */}
                <div className="absolute left-1/4 top-0 bottom-0 w-px bg-muted-foreground/10" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-muted-foreground/10" />
                <div className="absolute left-3/4 top-0 bottom-0 w-px bg-muted-foreground/10" />
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentile}%` }}
                  transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                  className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${motivation.color}`}
                />
                {/* Marker dot */}
                <motion.div
                  initial={{ left: '0%' }}
                  animate={{ left: `${percentile}%` }}
                  transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-white border-2 border-cyan-500 shadow-md z-10 flex items-center justify-center"
                >
                  <ArrowUp className="h-2.5 w-2.5 text-cyan-500" />
                </motion.div>
              </div>
              <div className="flex justify-between mt-1 text-[9px] text-muted-foreground">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
              </div>
            </CardContent>
          </Card>

          {/* Badges Card */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Award className="h-4 w-4" />
                  Performance Badges
                </div>
                {earnedBadges.length > 0 && (
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    {earnedBadges.length}/{badges.length}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {badges.map((badge, idx) => (
                  <motion.div
                    key={badge.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: badge.earned ? 1 : 0.4, scale: 1 }}
                    transition={{ delay: idx * 0.08 }}
                    className="group relative"
                  >
                    <Badge
                      variant="outline"
                      className={`gap-1.5 text-xs w-full justify-center py-1.5 ${
                        badge.earned
                          ? badge.color
                          : 'bg-muted/20 text-muted-foreground/40 border-muted/20'
                      }`}
                    >
                      {badge.icon}
                      {badge.name}
                    </Badge>
                    {/* Tooltip on hover */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-popover border text-[9px] text-popover-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 shadow-md">
                      {badge.description}
                    </div>
                  </motion.div>
                ))}
              </div>
              {earnedBadges.length === 0 && (
                <p className="text-xs text-muted-foreground/60 mt-3 text-center">
                  Keep learning to earn your first badge!
                </p>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats Card */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: 'Completion', value: `${completionPct}%`, icon: <BarChart3 className="h-3.5 w-3.5" />, color: 'text-emerald-600 dark:text-emerald-400' },
                  { label: 'Best Streak', value: `${longestStreak}d`, icon: <Flame className="h-3.5 w-3.5" />, color: 'text-orange-600 dark:text-orange-400' },
                  { label: 'Quizzes', value: `${quizzesPassed}`, icon: <Brain className="h-3.5 w-3.5" />, color: 'text-cyan-600 dark:text-cyan-400' },
                  { label: 'Percentile', value: `${percentile}%`, icon: <Trophy className="h-3.5 w-3.5" />, color: 'text-amber-600 dark:text-amber-400' },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/30 border border-muted/50"
                  >
                    <div className={stat.color}>{stat.icon}</div>
                    <div>
                      <p className="text-sm font-bold">{stat.value}</p>
                      <p className="text-[9px] text-muted-foreground">{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
