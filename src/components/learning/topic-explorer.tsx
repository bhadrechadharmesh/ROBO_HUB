'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  BookOpen, Eye, Brain, Calculator, CheckCircle2, Lock,
  ChevronRight, Clock, Star, Sparkles, ArrowRight
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'

const moduleColorMap: Record<string, { bg: string; border: string; text: string; glow: string; gradient: string }> = {
  'emerald': { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-600 dark:text-emerald-400', glow: 'shadow-emerald-500/20', gradient: 'from-emerald-500 to-teal-500' },
  'teal': { bg: 'bg-teal-500/10', border: 'border-teal-500/30', text: 'text-teal-600 dark:text-teal-400', glow: 'shadow-teal-500/20', gradient: 'from-teal-500 to-cyan-500' },
  'cyan': { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-600 dark:text-cyan-400', glow: 'shadow-cyan-500/20', gradient: 'from-cyan-500 to-sky-500' },
  'sky': { bg: 'bg-sky-500/10', border: 'border-sky-500/30', text: 'text-sky-600 dark:text-sky-400', glow: 'shadow-sky-500/20', gradient: 'from-sky-500 to-blue-500' },
  'amber': { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-600 dark:text-amber-400', glow: 'shadow-amber-500/20', gradient: 'from-amber-500 to-orange-500' },
  'orange': { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-600 dark:text-orange-400', glow: 'shadow-orange-500/20', gradient: 'from-orange-500 to-red-500' },
  'rose': { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-600 dark:text-rose-400', glow: 'shadow-rose-500/20', gradient: 'from-rose-500 to-pink-500' },
  'violet': { bg: 'bg-violet-500/10', border: 'border-violet-500/30', text: 'text-violet-600 dark:text-violet-400', glow: 'shadow-violet-500/20', gradient: 'from-violet-500 to-purple-500' },
}

const difficultyInfo: Record<string, { label: string; color: string; stars: number }> = {
  'Beginner': { label: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300', stars: 1 },
  'Intermediate': { label: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300', stars: 2 },
  'Advanced': { label: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300', stars: 3 },
}

const TOPIC_DIFFICULTY: Record<string, string> = {
  'intro': 'Beginner', 'intro-applications': 'Beginner', 'intro-classification': 'Beginner',
  'components-overview': 'Beginner', 'components-arms': 'Intermediate', 'components-end-effectors': 'Intermediate', 'components-locomotion': 'Beginner',
  'motion-analysis': 'Intermediate', 'motion-transformations': 'Advanced', 'motion-problems': 'Advanced',
  'kinematics-specifications': 'Intermediate', 'kinematics-dh-notation': 'Advanced', 'kinematics-forward': 'Advanced', 'kinematics-inverse': 'Advanced',
  'trajectory-planning': 'Intermediate', 'trajectory-obstacle': 'Intermediate',
  'actuators-overview': 'Beginner', 'actuators-position-sensors': 'Intermediate', 'actuators-velocity-sensors': 'Intermediate',
  'embedded-intro': 'Beginner', 'embedded-avr': 'Intermediate', 'embedded-interfacing': 'Advanced', 'embedded-communication': 'Intermediate', 'embedded-pwm': 'Intermediate',
  'mini-project': 'Advanced',
}

const TOPIC_READING_TIMES: Record<string, number> = {
  'intro': 8, 'intro-applications': 10, 'intro-classification': 12,
  'components-overview': 10, 'components-arms': 15, 'components-end-effectors': 12, 'components-locomotion': 10,
  'motion-analysis': 12, 'motion-transformations': 20, 'motion-problems': 15,
  'kinematics-specifications': 10, 'kinematics-dh-notation': 18, 'kinematics-forward': 20, 'kinematics-inverse': 20,
  'trajectory-planning': 15, 'trajectory-obstacle': 12,
  'actuators-overview': 10, 'actuators-position-sensors': 12, 'actuators-velocity-sensors': 10,
  'embedded-intro': 10, 'embedded-avr': 15, 'embedded-interfacing': 18, 'embedded-communication': 12, 'embedded-pwm': 15,
  'mini-project': 30,
}

export function TopicExplorer() {
  const { completedTopics, quizScores, setCurrentTopic, bookmarks } = useAppStore()
  const [selectedModule, setSelectedModule] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'completed' | 'incomplete' | 'bookmarked'>('all')

  const filteredModules = useMemo(() => {
    if (selectedModule) {
      return modules.filter(m => m.id === selectedModule)
    }
    return modules
  }, [selectedModule])

  const getFilteredTopics = useMemo(() => {
    return (moduleTopics: TopicId[]) => {
      return moduleTopics.filter(topicId => {
        const topic = topics[topicId]
        if (!topic) return false
        if (filter === 'completed') return completedTopics.has(topicId)
        if (filter === 'incomplete') return !completedTopics.has(topicId)
        if (filter === 'bookmarked') return bookmarks.includes(topicId)
        return true
      })
    }
  }, [completedTopics, bookmarks, filter])

  const totalCompleted = completedTopics.size
  const totalTopics = Object.keys(topics).length

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Topic Explorer</h2>
              <p className="text-xs text-muted-foreground">
                Browse and discover all {totalTopics} topics
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Filter tabs */}
            {[
              { key: 'all' as const, label: 'All', count: totalTopics },
              { key: 'completed' as const, label: 'Done', count: totalCompleted },
              { key: 'incomplete' as const, label: 'Todo', count: totalTopics - totalCompleted },
              { key: 'bookmarked' as const, label: 'Saved', count: bookmarks.length },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
                  filter === tab.key
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-muted/50 text-muted-foreground border-border/50 hover:bg-muted hover:border-border'
                }`}
              >
                {tab.label} <span className="opacity-70">({tab.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-muted-foreground">Overall Progress</span>
            <span className="text-xs font-bold">{totalCompleted}/{totalTopics} ({Math.round((totalCompleted / totalTopics) * 100)}%)</span>
          </div>
          <div className="h-2.5 bg-muted/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500"
              initial={{ width: 0 }}
              animate={{ width: `${(totalCompleted / totalTopics) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Module filter chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setSelectedModule(null)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
              !selectedModule
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-muted/50 text-muted-foreground border-border/50 hover:bg-muted'
            }`}
          >
            All Modules
          </button>
          {modules.map(mod => {
            const colors = moduleColorMap[mod.color]
            const modCompleted = mod.topics.filter(t => completedTopics.has(t)).length
            const modTotal = mod.topics.length
            return (
              <button
                key={mod.id}
                onClick={() => setSelectedModule(selectedModule === mod.id ? null : mod.id)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 flex items-center gap-1.5 ${
                  selectedModule === mod.id
                    ? `${colors.bg} ${colors.text} ${colors.border}`
                    : 'bg-muted/50 text-muted-foreground border-border/50 hover:bg-muted'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${selectedModule === mod.id ? 'bg-current' : colors.bg}`} />
                {mod.title.split(' ').slice(0, 2).join(' ')}
                <span className="opacity-60">({modCompleted}/{modTotal})</span>
              </button>
            )
          })}
        </div>

        {/* Topic cards grid */}
        <div className="space-y-6">
          <AnimatePresence>
            {filteredModules.map((mod, modIdx) => {
              const colors = moduleColorMap[mod.color]
              const modTopics = getFilteredTopics(mod.topics)
              if (modTopics.length === 0) return null

              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ delay: modIdx * 0.05, duration: 0.3 }}
                >
                  {/* Module header */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`h-6 w-6 rounded-lg ${colors.bg} flex items-center justify-center ${colors.text}`}>
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <h3 className="text-sm font-semibold">{mod.title}</h3>
                    <div className={`h-px flex-1 ${colors.border}`} />
                    <span className={`text-[10px] font-medium ${colors.text}`}>
                      {mod.topics.filter(t => completedTopics.has(t)).length}/{mod.topics.length}
                    </span>
                  </div>

                  {/* Topic cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    {modTopics.map((topicId, topicIdx) => {
                      const topic = topics[topicId]
                      const isCompleted = completedTopics.has(topicId)
                      const quizScore = quizScores[topicId]
                      const difficulty = TOPIC_DIFFICULTY[topicId] || 'Beginner'
                      const diffInfo = difficultyInfo[difficulty]
                      const readingTime = TOPIC_READING_TIMES[topicId] || 10
                      const isBookmarked = bookmarks.includes(topicId)

                      return (
                        <motion.div
                          key={topicId}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: topicIdx * 0.03, duration: 0.25 }}
                        >
                          <Card
                            className={`group cursor-pointer transition-all duration-300 rounded-xl border ${
                              isCompleted
                                ? `${colors.border} ${colors.bg}`
                                : 'border-border/50 hover:border-border'
                            } hover:shadow-lg ${colors.glow} hover:scale-[1.02]`}
                            onClick={() => setCurrentTopic(topicId)}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <h4 className="text-sm font-semibold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                                  {topic.title}
                                </h4>
                                {isCompleted && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                                  >
                                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${colors.text}`} />
                                  </motion.div>
                                )}
                              </div>

                              <p className="text-[11px] text-muted-foreground line-clamp-2 mb-3">
                                {topic.description}
                              </p>

                              {/* Feature indicators */}
                              <div className="flex items-center gap-1.5 mb-3">
                                {topic.hasVisualization && (
                                  <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                                    <Eye className="h-3 w-3" />
                                    <span>Viz</span>
                                  </div>
                                )}
                                {topic.hasQuiz && (
                                  <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                                    <Brain className="h-3 w-3" />
                                    <span>Quiz</span>
                                  </div>
                                )}
                                {topic.hasCalculator && (
                                  <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                                    <Calculator className="h-3 w-3" />
                                    <span>Calc</span>
                                  </div>
                                )}
                              </div>

                              {/* Bottom row: difficulty, reading time, quiz score */}
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded ${diffInfo.color}`}>
                                    {diffInfo.label}
                                  </span>
                                  <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                                    <Clock className="h-2.5 w-2.5" />
                                    {readingTime}m
                                  </span>
                                </div>
                                {quizScore !== undefined && (
                                  <span className={`text-[10px] font-bold ${
                                    quizScore >= 80 ? 'text-emerald-500' : quizScore >= 60 ? 'text-amber-500' : 'text-red-500'
                                  }`}>
                                    {quizScore}%
                                  </span>
                                )}
                              </div>

                              {/* Hover arrow */}
                              <div className={`mt-2 flex items-center gap-1 text-[10px] ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
                                <span>Start learning</span>
                                <ArrowRight className="h-3 w-3" />
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}
