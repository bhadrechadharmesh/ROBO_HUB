'use client'

import { useAppStore, topics } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import {
  Footprints, Brain, Trophy, GraduationCap,
  Crown, BookMarked, Star, Scroll, Lock
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  earnedIcon: React.ReactNode
  checkEarned: (state: {
    completedTopics: Set<string>
    quizScores: Record<string, number>
    bookmarks: string[]
  }) => boolean
  detail: string
  progressLabel: string
  progressCheck: (state: {
    completedTopics: Set<string>
    quizScores: Record<string, number>
    bookmarks: string[]
  }) => string
}

const achievements: Achievement[] = [
  {
    id: 'first-step',
    title: 'First Step',
    description: 'Complete 1 topic',
    icon: <Footprints className="h-6 w-6" />,
    earnedIcon: <Footprints className="h-6 w-6" />,
    checkEarned: (s) => s.completedTopics.size >= 1,
    detail: 'Every journey begins with a single step. You completed your first topic and started your robotics adventure!',
    progressLabel: 'Topics',
    progressCheck: (s) => `${Math.min(s.completedTopics.size, 1)}/1`,
  },
  {
    id: 'quick-learner',
    title: 'Quick Learner',
    description: 'Complete 5 topics',
    icon: <Brain className="h-6 w-6" />,
    earnedIcon: <Brain className="h-6 w-6" />,
    checkEarned: (s) => s.completedTopics.size >= 5,
    detail: 'You are picking up the pace! Five topics down means you have a solid foundation in robotics concepts.',
    progressLabel: 'Topics',
    progressCheck: (s) => `${Math.min(s.completedTopics.size, 5)}/5`,
  },
  {
    id: 'halfway',
    title: 'Halfway There',
    description: 'Complete 13 topics',
    icon: <Trophy className="h-6 w-6" />,
    earnedIcon: <Trophy className="h-6 w-6" />,
    checkEarned: (s) => s.completedTopics.size >= 13,
    detail: 'Past the halfway mark! You have covered more than half the curriculum. Keep pushing forward!',
    progressLabel: 'Topics',
    progressCheck: (s) => `${Math.min(s.completedTopics.size, 13)}/13`,
  },
  {
    id: 'scholar',
    title: 'Scholar',
    description: 'Complete all 25 topics',
    icon: <GraduationCap className="h-6 w-6" />,
    earnedIcon: <GraduationCap className="h-6 w-6" />,
    checkEarned: (s) => s.completedTopics.size >= Object.keys(topics).length,
    detail: 'A true scholar! You have completed the entire Automation & Robotics curriculum. Outstanding achievement!',
    progressLabel: 'Topics',
    progressCheck: (s) => `${Math.min(s.completedTopics.size, 25)}/25`,
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Pass 10 quizzes',
    icon: <Crown className="h-6 w-6" />,
    earnedIcon: <Crown className="h-6 w-6" />,
    checkEarned: (s) => Object.values(s.quizScores).filter(sc => sc >= 60).length >= 10,
    detail: 'Master of quizzes! Passing 10 quizzes proves your deep understanding across multiple robotics topics.',
    progressLabel: 'Quizzes',
    progressCheck: (s) => `${Math.min(Object.values(s.quizScores).filter(sc => sc >= 60).length, 10)}/10`,
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist',
    description: 'Score 100% on 5 quizzes',
    icon: <Star className="h-6 w-6" />,
    earnedIcon: <Star className="h-6 w-6" />,
    checkEarned: (s) => Object.values(s.quizScores).filter(sc => sc === 100).length >= 5,
    detail: 'Perfection achieved! Five perfect quiz scores demonstrate exceptional mastery of the material.',
    progressLabel: 'Perfect',
    progressCheck: (s) => `${Math.min(Object.values(s.quizScores).filter(sc => sc === 100).length, 5)}/5`,
  },
  {
    id: 'bookworm',
    title: 'Bookworm',
    description: 'Bookmark 10 topics',
    icon: <BookMarked className="h-6 w-6" />,
    earnedIcon: <BookMarked className="h-6 w-6" />,
    checkEarned: (s) => s.bookmarks.length >= 10,
    detail: 'An organized learner! You have bookmarked 10 topics for quick reference and review.',
    progressLabel: 'Bookmarks',
    progressCheck: (s) => `${Math.min(s.bookmarks.length, 10)}/10`,
  },
  {
    id: 'course-complete',
    title: 'Course Complete',
    description: 'Complete 20 topics',
    icon: <Scroll className="h-6 w-6" />,
    earnedIcon: <Scroll className="h-6 w-6" />,
    checkEarned: (s) => s.completedTopics.size >= 20,
    detail: 'Nearly finished! 20 topics completed means you are on the home stretch to full course completion.',
    progressLabel: 'Topics',
    progressCheck: (s) => `${Math.min(s.completedTopics.size, 20)}/20`,
  },
]

const badgeColors: Record<string, { earned: string; unearned: string; glow: string; bg: string; shimmer: string; sparkle: string; border: string; pulseGlow: string; ringColor: string }> = {
  'first-step': {
    earned: 'from-emerald-500 to-teal-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-emerald-500/30',
    bg: 'from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30',
    shimmer: 'from-emerald-200/60 to-teal-200/60',
    sparkle: '#10b981',
    border: 'border-emerald-300/50 dark:border-emerald-600/50',
    pulseGlow: 'rgba(16,185,129,0.3)',
    ringColor: 'ring-emerald-400/30',
  },
  'quick-learner': {
    earned: 'from-sky-500 to-cyan-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-sky-500/30',
    bg: 'from-sky-50 to-cyan-50 dark:from-sky-950/30 dark:to-cyan-950/30',
    shimmer: 'from-sky-200/60 to-cyan-200/60',
    sparkle: '#0ea5e9',
    border: 'border-sky-300/50 dark:border-sky-600/50',
    pulseGlow: 'rgba(14,165,233,0.3)',
    ringColor: 'ring-sky-400/30',
  },
  'halfway': {
    earned: 'from-amber-500 to-orange-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-amber-500/30',
    bg: 'from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30',
    shimmer: 'from-amber-200/60 to-orange-200/60',
    sparkle: '#f59e0b',
    border: 'border-amber-300/50 dark:border-amber-600/50',
    pulseGlow: 'rgba(245,158,11,0.3)',
    ringColor: 'ring-amber-400/30',
  },
  'scholar': {
    earned: 'from-violet-500 to-purple-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-violet-500/30',
    bg: 'from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30',
    shimmer: 'from-violet-200/60 to-purple-200/60',
    sparkle: '#8b5cf6',
    border: 'border-violet-300/50 dark:border-violet-600/50',
    pulseGlow: 'rgba(139,92,246,0.3)',
    ringColor: 'ring-violet-400/30',
  },
  'quiz-master': {
    earned: 'from-rose-500 to-pink-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-rose-500/30',
    bg: 'from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30',
    shimmer: 'from-rose-200/60 to-pink-200/60',
    sparkle: '#f43f5e',
    border: 'border-rose-300/50 dark:border-rose-600/50',
    pulseGlow: 'rgba(244,63,94,0.3)',
    ringColor: 'ring-rose-400/30',
  },
  'perfectionist': {
    earned: 'from-yellow-400 to-amber-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-yellow-500/30',
    bg: 'from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30',
    shimmer: 'from-yellow-200/60 to-amber-200/60',
    sparkle: '#eab308',
    border: 'border-yellow-300/50 dark:border-yellow-600/50',
    pulseGlow: 'rgba(234,179,8,0.3)',
    ringColor: 'ring-yellow-400/30',
  },
  'bookworm': {
    earned: 'from-teal-500 to-emerald-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-teal-500/30',
    bg: 'from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30',
    shimmer: 'from-teal-200/60 to-emerald-200/60',
    sparkle: '#14b8a6',
    border: 'border-teal-300/50 dark:border-teal-600/50',
    pulseGlow: 'rgba(20,184,166,0.3)',
    ringColor: 'ring-teal-400/30',
  },
  'course-complete': {
    earned: 'from-amber-400 to-yellow-500',
    unearned: 'from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700',
    glow: 'shadow-amber-500/30',
    bg: 'from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30',
    shimmer: 'from-amber-200/60 to-yellow-200/60',
    sparkle: '#f59e0b',
    border: 'border-amber-300/50 dark:border-amber-600/50',
    pulseGlow: 'rgba(245,158,11,0.3)',
    ringColor: 'ring-amber-400/30',
  },
}

// Sparkle effect for earned badges - enhanced with scale pop
function SparkleEffect({ color, delay, x, y, size }: { color: string; delay: number; x: number; y: number; size: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0, 1.2, 0.8, 0],
        rotate: [0, 90, 180],
      }}
      transition={{
        duration: 1.8,
        delay,
        repeat: Infinity,
        repeatDelay: 3 + Math.random() * 2,
        ease: 'easeInOut',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 10 10">
        <path
          d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z"
          fill={color}
          opacity={0.8}
        />
      </svg>
    </motion.div>
  )
}

// Floating particle component for earned badges - enhanced with horizontal drift
function FloatingParticle({ delay, x, size, color }: { delay: number; x: number; size: number; color: string }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: '50%',
        backgroundColor: color,
      }}
      initial={{ y: 0, opacity: 0, scale: 0 }}
      animate={{
        y: [0, -15, -35],
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0.3],
        x: [0, (x > 50 ? 8 : -8)],
      }}
      transition={{
        duration: 2.2,
        delay,
        repeat: Infinity,
        repeatDelay: 3.5,
        ease: 'easeOut',
      }}
    />
  )
}

export function AchievementBadge() {
  const { completedTopics, quizScores, bookmarks } = useAppStore()
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const state = { completedTopics, quizScores, bookmarks }

  const earnedCount = achievements.filter(a => a.checkEarned(state)).length

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">Achievements</h2>
        <p className="text-sm text-muted-foreground mt-1">
          <motion.span
            key={earnedCount}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="inline-block font-semibold text-emerald-500"
          >
            {earnedCount}
          </motion.span>
          /{achievements.length} badges earned
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {achievements.map((achievement, idx) => {
          const isEarned = achievement.checkEarned(state)
          const colors = badgeColors[achievement.id]
          const isExpanded = expandedId === achievement.id
          const progressText = achievement.progressCheck(state)

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 40, scale: 0.8, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{
                delay: idx * 0.1,
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                scale: { delay: idx * 0.1, duration: 0.5 },
                rotateX: { delay: idx * 0.1, duration: 0.4 },
              }}
              className={`${isExpanded ? 'col-span-2 sm:col-span-2 lg:col-span-2' : ''}`}
              style={{ perspective: '600px' }}
            >
              <Card
                className={`text-center transition-all duration-300 cursor-pointer overflow-hidden group relative ${
                  isEarned
                    ? `shadow-lg ${colors.glow} hover:shadow-xl hover:scale-[1.03] ${colors.border}`
                    : 'opacity-60 grayscale hover:opacity-80 hover:grayscale-[0.5] hover:scale-[1.02]'
                } ${isExpanded ? 'row-span-2' : ''}`}
                onClick={() => setExpandedId(isExpanded ? null : achievement.id)}
              >
                {/* Pulsing glow ring behind earned badges */}
                {isEarned && (
                  <motion.div
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    style={{ boxShadow: `0 0 20px 4px ${colors.pulseGlow}` }}
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [0.98, 1.02, 0.98],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.2,
                    }}
                  />
                )}

                {/* Gradient background for earned badges */}
                {isEarned && (
                  <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-60`} />
                )}

                {/* Enhanced shimmer effect for earned badges - diagonal sweep */}
                {isEarned && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ x: '-100%', opacity: 0 }}
                    animate={{
                      x: ['-100%', '200%'],
                      opacity: [0, 0.6, 0.6, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 6,
                      ease: 'easeInOut',
                      delay: idx * 0.3,
                    }}
                  >
                    <div
                      className="h-full w-1/3"
                      style={{
                        background: `linear-gradient(105deg, transparent 40%, ${colors.pulseGlow} 50%, transparent 60%)`,
                      }}
                    />
                  </motion.div>
                )}

                <CardContent className="relative p-4 flex flex-col items-center gap-2">
                  <div className="relative">
                    {/* Sparkle effects around earned badges */}
                    {isEarned && (
                      <div className="absolute -inset-6 overflow-visible">
                        <SparkleEffect color={colors.sparkle} delay={0} x={10} y={10} size={8} />
                        <SparkleEffect color={colors.sparkle} delay={1.2} x={75} y={5} size={6} />
                        <SparkleEffect color={colors.sparkle} delay={2.5} x={5} y={70} size={7} />
                        <SparkleEffect color={colors.sparkle} delay={0.8} x={80} y={75} size={5} />
                        <SparkleEffect color={colors.sparkle} delay={1.8} x={40} y={0} size={6} />
                      </div>
                    )}

                    {/* Floating particles around earned badges */}
                    {isEarned && (
                      <div className="absolute inset-0 overflow-visible">
                        <FloatingParticle delay={0} x={20} size={4} color={colors.sparkle} />
                        <FloatingParticle delay={0.5} x={60} size={3} color={colors.sparkle} />
                        <FloatingParticle delay={1} x={80} size={3} color={colors.sparkle} />
                      </div>
                    )}

                    <motion.div
                      className={`h-14 w-14 rounded-full bg-gradient-to-br ${
                        isEarned ? colors.earned : colors.unearned
                      } flex items-center justify-center text-white shadow-md ring-4 ${
                        isEarned ? colors.ringColor : 'ring-transparent'
                      }`}
                      whileHover={{ scale: 1.12, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    >
                      {isEarned ? achievement.earnedIcon : achievement.icon}
                    </motion.div>

                    {/* Pulsing lock icon for unearned badges */}
                    {!isEarned && (
                      <motion.div
                        className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shadow-sm"
                        animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <Lock className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                      </motion.div>
                    )}

                    {/* Earned checkmark ring */}
                    {isEarned && (
                      <motion.div
                        className="absolute -bottom-0.5 -right-0.5 h-5 w-5 rounded-full bg-emerald-500 flex items-center justify-center shadow-sm"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15, delay: idx * 0.1 + 0.3 }}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </motion.div>
                    )}
                  </div>
                  <h4 className="text-xs font-semibold leading-tight">{achievement.title}</h4>
                  <p className="text-[10px] text-muted-foreground leading-tight">
                    {achievement.description}
                  </p>

                  {/* Progress indicator for unearned badges */}
                  {!isEarned && (
                    <div className="w-full mt-0.5">
                      <div className="flex items-center justify-between text-[8px] text-muted-foreground mb-0.5">
                        <span>{achievement.progressLabel}</span>
                        <span className="font-mono">{progressText}</span>
                      </div>
                      <div className="h-1 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-gray-400 to-gray-500 dark:from-gray-500 dark:to-gray-600"
                          initial={{ width: 0 }}
                          animate={{
                            width: (() => {
                              const [current, total] = progressText.split('/').map(Number)
                              return total > 0 ? `${(current / total) * 100}%` : '0%'
                            })()
                          }}
                          transition={{ duration: 0.5, delay: idx * 0.1 + 0.2 }}
                        />
                      </div>
                    </div>
                  )}

                  {isEarned && (
                    <motion.span
                      className="text-[9px] font-bold uppercase tracking-wider"
                      style={{ color: colors.sparkle }}
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      Earned ✓
                    </motion.span>
                  )}

                  {/* Expand animation for details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden w-full"
                      >
                        <div className="pt-2 border-t border-border/50 mt-1 space-y-1.5">
                          <p className="text-[10px] text-muted-foreground leading-relaxed">
                            {achievement.detail}
                          </p>
                          <div className="flex items-center justify-center">
                            <span className={`text-[9px] font-medium ${isEarned ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}`}>
                              {isEarned ? '🎉 Achievement unlocked!' : `Progress: ${progressText}`}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
