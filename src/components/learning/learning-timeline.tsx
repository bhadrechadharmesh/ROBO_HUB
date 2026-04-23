'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import {
  CheckCircle2, Award, Brain, BookOpen, Star,
  Trophy, Clock, Flame, Zap, Target, Calendar,
  TrendingUp, Sparkles
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMemo } from 'react'

interface TimelineEvent {
  id: string
  type: 'topic_completed' | 'quiz_passed' | 'quiz_perfect' | 'achievement_earned' | 'streak_milestone'
  title: string
  subtitle: string
  timestamp: number
  moduleColor: string
  icon: React.ReactNode
}

function getModuleColorHex(color: string): string {
  const map: Record<string, string> = {
    'emerald': '#10b981',
    'teal': '#14b8a6',
    'cyan': '#06b6d4',
    'sky': '#0ea5e9',
    'amber': '#f59e0b',
    'orange': '#f97316',
    'rose': '#f43f5e',
    'violet': '#8b5cf6',
  }
  return map[color] || '#10b981'
}

function getModuleColorBg(color: string): string {
  const map: Record<string, string> = {
    'emerald': 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    'teal': 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
    'cyan': 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    'sky': 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    'amber': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    'orange': 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    'rose': 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    'violet': 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  }
  return map[color] || 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
}

function getModuleColorGradient(color: string): string {
  const map: Record<string, string> = {
    'emerald': 'from-emerald-500 to-teal-500',
    'teal': 'from-teal-500 to-cyan-500',
    'cyan': 'from-cyan-500 to-sky-500',
    'sky': 'from-sky-500 to-blue-500',
    'amber': 'from-amber-500 to-orange-500',
    'orange': 'from-orange-500 to-red-500',
    'rose': 'from-rose-500 to-pink-500',
    'violet': 'from-violet-500 to-purple-500',
  }
  return map[color] || 'from-emerald-500 to-teal-500'
}

function formatTimeAgo(timestamp: number): string {
  const now = Date.now()
  const diff = now - timestamp

  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return new Date(timestamp).toLocaleDateString()
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function getDateLabel(timestamp: number): string {
  const now = new Date()
  const date = new Date(timestamp)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const eventDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const diffDays = Math.floor((today.getTime() - eventDate.getTime()) / 86400000)

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  return date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
}

function groupEventsByDate(events: TimelineEvent[]): Array<{ label: string; events: TimelineEvent[] }> {
  const groups: Array<{ label: string; events: TimelineEvent[] }> = []
  let currentLabel = ''
  let currentEvents: TimelineEvent[] = []

  for (const event of events) {
    const label = getDateLabel(event.timestamp)
    if (label !== currentLabel) {
      if (currentEvents.length > 0) {
        groups.push({ label: currentLabel, events: currentEvents })
      }
      currentLabel = label
      currentEvents = [event]
    } else {
      currentEvents.push(event)
    }
  }

  if (currentEvents.length > 0) {
    groups.push({ label: currentLabel, events: currentEvents })
  }

  return groups
}

export function LearningTimeline() {
  const {
    completedTopics, quizScores, recentTopicTimestamps,
    currentStreak, longestStreak, bookmarks, quizAnswers
  } = useAppStore()

  const events = useMemo(() => {
    const timelineEvents: TimelineEvent[] = []

    // Topic completion events from recentTopicTimestamps
    for (const [topicId, timestamp] of Object.entries(recentTopicTimestamps)) {
      const topic = topics[topicId as TopicId]
      if (!topic || !completedTopics.has(topicId as TopicId)) continue
      const parentModule = modules.find(m => m.id === topic.moduleId)
      const moduleColor = parentModule?.color || 'emerald'

      timelineEvents.push({
        id: `completed-${topicId}`,
        type: 'topic_completed',
        title: `Completed ${topic.title}`,
        subtitle: topic.moduleTitle,
        timestamp,
        moduleColor,
        icon: <CheckCircle2 className="h-4 w-4" />,
      })
    }

    // Quiz events from quizScores
    for (const [topicId, score] of Object.entries(quizScores)) {
      const topic = topics[topicId as TopicId]
      if (!topic) continue
      const parentModule = modules.find(m => m.id === topic.moduleId)
      const moduleColor = parentModule?.color || 'emerald'

      // Use the recentTopicTimestamps if available, otherwise a slightly offset time
      const baseTimestamp = recentTopicTimestamps[topicId] || Date.now() - 86400000

      if (score === 100) {
        timelineEvents.push({
          id: `perfect-${topicId}`,
          type: 'quiz_perfect',
          title: `Perfect Score on ${topic.title}`,
          subtitle: `${score}% — Outstanding!`,
          timestamp: baseTimestamp + 60000,
          moduleColor,
          icon: <Star className="h-4 w-4" />,
        })
      } else if (score >= 60) {
        timelineEvents.push({
          id: `quiz-${topicId}`,
          type: 'quiz_passed',
          title: `Passed Quiz: ${topic.title}`,
          subtitle: `Score: ${score}%`,
          timestamp: baseTimestamp + 60000,
          moduleColor,
          icon: <Brain className="h-4 w-4" />,
        })
      }
    }

    // Achievement events
    const completedCount = completedTopics.size
    const quizzesPassed = Object.values(quizScores).filter(s => s >= 60).length
    const perfectScores = Object.values(quizScores).filter(s => s === 100).length

    const achievementChecks: Array<{ threshold: boolean; name: string; id: string }> = [
      { threshold: completedCount >= 1, name: 'First Step', id: 'ach-first' },
      { threshold: completedCount >= 5, name: 'Quick Learner', id: 'ach-quick' },
      { threshold: completedCount >= 13, name: 'Halfway There', id: 'ach-half' },
      { threshold: completedCount >= 25, name: 'Scholar', id: 'ach-scholar' },
      { threshold: quizzesPassed >= 10, name: 'Quiz Master', id: 'ach-quiz' },
      { threshold: perfectScores >= 5, name: 'Perfectionist', id: 'ach-perfect' },
      { threshold: bookmarks.length >= 10, name: 'Bookworm', id: 'ach-book' },
    ]

    achievementChecks.forEach((ach, idx) => {
      if (ach.threshold) {
        timelineEvents.push({
          id: ach.id,
          type: 'achievement_earned',
          title: `Earned: ${ach.name}`,
          subtitle: 'Achievement Unlocked!',
          timestamp: Date.now() - (86400000 * (idx + 1)),
          moduleColor: 'amber',
          icon: <Award className="h-4 w-4" />,
        })
      }
    })

    // Streak milestone events
    const streakMilestones = [7, 14, 30, 60, 90]
    streakMilestones.forEach(milestone => {
      if (longestStreak >= milestone) {
        timelineEvents.push({
          id: `streak-${milestone}`,
          type: 'streak_milestone',
          title: `${milestone}-Day Streak!`,
          subtitle: 'Consistent learning pays off',
          timestamp: Date.now() - (86400000 * (milestone - currentStreak)),
          moduleColor: 'orange',
          icon: <Flame className="h-4 w-4" />,
        })
      }
    })

    // Sort by timestamp, most recent first
    timelineEvents.sort((a, b) => b.timestamp - a.timestamp)

    return timelineEvents
  }, [completedTopics, quizScores, recentTopicTimestamps, currentStreak, longestStreak, bookmarks, quizAnswers])

  const hasEvents = events.length > 0
  const eventGroups = useMemo(() => groupEventsByDate(events), [events])

  // Summary stats
  const completedEventCount = events.filter(e => e.type === 'topic_completed').length
  const quizEventCount = events.filter(e => e.type === 'quiz_passed' || e.type === 'quiz_perfect').length
  const achievementEventCount = events.filter(e => e.type === 'achievement_earned').length

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-cyan-500/20 to-sky-500/20 flex items-center justify-center">
            <Clock className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <h2 className="text-lg font-semibold">Learning Timeline</h2>
          {hasEvents && (
            <span className="text-xs text-muted-foreground ml-1">({events.length} events)</span>
          )}
        </div>
        {hasEvents && (
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
              <span>{completedEventCount} completed</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <Brain className="h-3 w-3 text-cyan-500" />
              <span>{quizEventCount} quizzes</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <Award className="h-3 w-3 text-amber-500" />
              <span>{achievementEventCount} achievements</span>
            </div>
          </div>
        )}
      </div>

      {hasEvents ? (
        <div className="relative">
          {/* Animated timeline line - pulsing gradient */}
          <div className="absolute left-[19px] sm:left-[23px] top-0 bottom-0 w-0.5">
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-cyan-500/40 via-sky-500/20 to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
            <motion.div
              className="absolute left-0 w-full h-8 bg-gradient-to-b from-cyan-400/60 to-transparent rounded-full"
              animate={{ top: ['0%', '100%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          <div className="space-y-1 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
            {eventGroups.map((group, groupIdx) => (
              <div key={group.label}>
                {/* Date group header */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: groupIdx * 0.1 }}
                  className="flex items-center gap-2 py-2 pl-10 sm:pl-12"
                >
                  <div className="h-5 px-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-sky-500/10 border border-cyan-500/20 flex items-center gap-1.5">
                    <Calendar className="h-2.5 w-2.5 text-cyan-600 dark:text-cyan-400" />
                    <span className="text-[10px] font-semibold text-cyan-600 dark:text-cyan-400">{group.label}</span>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/20 to-transparent" />
                </motion.div>

                {/* Events in this group */}
                <AnimatePresence mode="popLayout">
                  {group.events.map((event, idx) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -20, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -20, scale: 0.95 }}
                      transition={{
                        delay: Math.min(groupIdx * 0.1 + idx * 0.05, 0.8),
                        duration: 0.3,
                        ease: 'easeOut',
                      }}
                      className="relative pl-10 sm:pl-12 py-1.5"
                    >
                      {/* Timeline dot with pulse animation */}
                      <div className="absolute left-2.5 sm:left-3.5 top-3.5">
                        <motion.div
                          className="h-4 w-4 rounded-full border-[2.5px] border-background"
                          style={{ backgroundColor: getModuleColorHex(event.moduleColor) }}
                          whileHover={{ scale: 1.3 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                        />
                        {/* Subtle glow behind dot */}
                        <div
                          className="absolute inset-0 rounded-full opacity-30 blur-[2px]"
                          style={{ backgroundColor: getModuleColorHex(event.moduleColor) }}
                        />
                      </div>

                      {/* Event Card */}
                      <motion.div
                        whileHover={{ x: 4, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
                        transition={{ duration: 0.2 }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-card border hover:border-primary/20 transition-colors"
                      >
                        {/* Icon with module-colored background */}
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 bg-gradient-to-br ${getModuleColorGradient(event.moduleColor)} bg-opacity-10 ${getModuleColorBg(event.moduleColor)}`}>
                          {event.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium leading-tight">{event.title}</p>
                            <span className="text-[10px] text-muted-foreground whitespace-nowrap shrink-0">
                              {formatTimeAgo(event.timestamp)}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 truncate">{event.subtitle}</p>
                          <p className="text-[10px] text-muted-foreground/50 mt-0.5 hidden sm:block">{formatDate(event.timestamp)}</p>
                        </div>
                        {/* Module color dot indicator */}
                        <div
                          className="h-2 w-2 rounded-full shrink-0 mt-2"
                          style={{ backgroundColor: getModuleColorHex(event.moduleColor) }}
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Timeline footer with summary */}
          <div className="mt-4 pl-10 sm:pl-12">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3 text-cyan-500" />
              <span>Keep learning to add more events to your timeline!</span>
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="overflow-hidden">
            <CardContent className="p-8 sm:p-12 text-center">
              {/* Animated empty state illustration */}
              <div className="relative mx-auto mb-5">
                <motion.div
                  className="h-20 w-20 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-sky-500/10 flex items-center justify-center mx-auto border border-cyan-500/20"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Clock className="h-10 w-10 text-cyan-500/40" />
                </motion.div>
                {/* Floating decorative dots */}
                <motion.div
                  className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-emerald-500/20"
                  animate={{ y: [-2, 2, -2] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute -bottom-1 -left-3 h-3 w-3 rounded-full bg-cyan-500/20"
                  animate={{ y: [2, -2, 2] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                />
                <motion.div
                  className="absolute top-1 -left-6 h-2 w-2 rounded-full bg-amber-500/20"
                  animate={{ y: [-1, 3, -1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                />
              </div>
              <p className="text-base font-semibold mb-1">Start learning to build your timeline!</p>
              <p className="text-sm text-muted-foreground/70 max-w-sm mx-auto">
                Complete topics, pass quizzes, and earn achievements — every milestone will appear here
              </p>
              <div className="flex items-center justify-center gap-4 mt-5">
                {[
                  { icon: <CheckCircle2 className="h-4 w-4" />, label: 'Completions', color: 'text-emerald-500' },
                  { icon: <Brain className="h-4 w-4" />, label: 'Quizzes', color: 'text-cyan-500' },
                  { icon: <Award className="h-4 w-4" />, label: 'Achievements', color: 'text-amber-500' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <span className={item.color}>{item.icon}</span>
                    {item.label}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </section>
  )
}
