'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  CheckCircle2,
  XCircle,
  Scale,
  Clock,
  BookOpen,
  Eye,
  Calculator,
  Brain,
  ArrowRight,
} from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Topic reading times in minutes (duplicated from topic-viewer.tsx)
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

// Topic difficulty levels (duplicated from topic-viewer.tsx)
const TOPIC_DIFFICULTY: Record<string, { level: string; color: string }> = {
  'intro': { level: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  'intro-applications': { level: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  'intro-classification': { level: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  'components-overview': { level: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  'components-arms': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'components-end-effectors': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'components-locomotion': { level: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  'motion-analysis': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'motion-transformations': { level: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  'motion-problems': { level: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  'kinematics-specifications': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'kinematics-dh-notation': { level: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  'kinematics-forward': { level: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  'kinematics-inverse': { level: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  'trajectory-planning': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'trajectory-obstacle': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'actuators-overview': { level: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  'actuators-position-sensors': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'actuators-velocity-sensors': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'embedded-intro': { level: 'Beginner', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' },
  'embedded-avr': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'embedded-interfacing': { level: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
  'embedded-communication': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'embedded-pwm': { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' },
  'mini-project': { level: 'Advanced', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' },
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

interface ComparisonRow {
  label: string
  icon: React.ReactNode
  valueA: React.ReactNode
  valueB: React.ReactNode
}

function getComparisonData(topicId: string): {
  module: string
  difficulty: string
  difficultyColor: string
  readingTime: number
  hasVisualization: boolean
  hasCalculator: boolean
  hasQuiz: boolean
  isCompleted: boolean
  quizScore: number | undefined
  notesWordCount: number
} | null {
  const topic = topics[topicId as TopicId]
  if (!topic) return null

  const store = useAppStore.getState()
  const diff = TOPIC_DIFFICULTY[topicId]
  const noteContent = store.notes[topicId] || ''

  return {
    module: topic.moduleTitle,
    difficulty: diff?.level || 'Intermediate',
    difficultyColor: diff?.color || 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
    readingTime: TOPIC_READING_TIMES[topicId] || 10,
    hasVisualization: topic.hasVisualization,
    hasCalculator: topic.hasCalculator,
    hasQuiz: topic.hasQuiz,
    isCompleted: store.completedTopics.has(topicId as TopicId),
    quizScore: store.quizScores[topicId],
    notesWordCount: noteContent.trim() ? noteContent.trim().split(/\s+/).length : 0,
  }
}

function YesNoIcon({ value }: { value: boolean }) {
  return value ? (
    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
  ) : (
    <XCircle className="h-4 w-4 text-muted-foreground/40" />
  )
}

export function TopicCompare() {
  const { setCurrentTopic, completedTopics, quizScores, notes } = useAppStore()
  const [topicA, setTopicA] = useState<string>('')
  const [topicB, setTopicB] = useState<string>('')

  const dataA = topicA ? getComparisonData(topicA) : null
  const dataB = topicB ? getComparisonData(topicB) : null
  const showComparison = dataA && dataB

  const comparisonRows: ComparisonRow[] = showComparison ? [
    {
      label: 'Module',
      icon: <BookOpen className="h-3.5 w-3.5" />,
      valueA: <span className="text-xs">{dataA.module}</span>,
      valueB: <span className="text-xs">{dataB.module}</span>,
    },
    {
      label: 'Difficulty',
      icon: <Scale className="h-3.5 w-3.5" />,
      valueA: <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${dataA.difficultyColor}`}>{dataA.difficulty}</span>,
      valueB: <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${dataB.difficultyColor}`}>{dataB.difficulty}</span>,
    },
    {
      label: 'Reading Time',
      icon: <Clock className="h-3.5 w-3.5" />,
      valueA: <span className="text-xs">{dataA.readingTime} min</span>,
      valueB: <span className="text-xs">{dataB.readingTime} min</span>,
    },
    {
      label: 'Visualization',
      icon: <Eye className="h-3.5 w-3.5" />,
      valueA: <YesNoIcon value={dataA.hasVisualization} />,
      valueB: <YesNoIcon value={dataB.hasVisualization} />,
    },
    {
      label: 'Calculator',
      icon: <Calculator className="h-3.5 w-3.5" />,
      valueA: <YesNoIcon value={dataA.hasCalculator} />,
      valueB: <YesNoIcon value={dataB.hasCalculator} />,
    },
    {
      label: 'Quiz',
      icon: <Brain className="h-3.5 w-3.5" />,
      valueA: <YesNoIcon value={dataA.hasQuiz} />,
      valueB: <YesNoIcon value={dataB.hasQuiz} />,
    },
    {
      label: 'Completed',
      icon: <CheckCircle2 className="h-3.5 w-3.5" />,
      valueA: dataA.isCompleted
        ? <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Yes</span>
        : <span className="text-xs text-muted-foreground">No</span>,
      valueB: dataB.isCompleted
        ? <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Yes</span>
        : <span className="text-xs text-muted-foreground">No</span>,
    },
    {
      label: 'Quiz Score',
      icon: <Brain className="h-3.5 w-3.5" />,
      valueA: dataA.quizScore !== undefined
        ? <span className={`text-xs font-bold ${dataA.quizScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : dataA.quizScore >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>{dataA.quizScore}%</span>
        : <span className="text-xs text-muted-foreground">—</span>,
      valueB: dataB.quizScore !== undefined
        ? <span className={`text-xs font-bold ${dataB.quizScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : dataB.quizScore >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>{dataB.quizScore}%</span>
        : <span className="text-xs text-muted-foreground">—</span>,
    },
    {
      label: 'Notes Word Count',
      icon: <BookOpen className="h-3.5 w-3.5" />,
      valueA: <span className="text-xs">{dataA.notesWordCount} words</span>,
      valueB: <span className="text-xs">{dataB.notesWordCount} words</span>,
    },
  ] : []

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-2">
          <Scale className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold">Compare Topics</h2>
        </div>
        <p className="text-sm text-muted-foreground">Select two topics to see a side-by-side comparison</p>
      </div>

      <Card>
        <CardContent className="p-6">
          {/* Topic selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {/* Topic A selector */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Topic A</label>
              <Select value={topicA} onValueChange={setTopicA}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select first topic..." />
                </SelectTrigger>
                <SelectContent>
                  {modules.map((mod) => (
                    <SelectGroup key={mod.id}>
                      <SelectLabel className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${moduleColorMap[mod.color] || 'bg-primary'}`} />
                        {mod.title}
                      </SelectLabel>
                      {mod.topics.map((tid) => (
                        <SelectItem key={tid} value={tid} disabled={tid === topicB}>
                          <span className="flex items-center gap-2">
                            <span className={`h-1.5 w-1.5 rounded-full ${moduleColorMap[mod.color] || 'bg-primary'}`} />
                            {topics[tid]?.title}
                            {completedTopics.has(tid) && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Topic B selector */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Topic B</label>
              <Select value={topicB} onValueChange={setTopicB}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select second topic..." />
                </SelectTrigger>
                <SelectContent>
                  {modules.map((mod) => (
                    <SelectGroup key={mod.id}>
                      <SelectLabel className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${moduleColorMap[mod.color] || 'bg-primary'}`} />
                        {mod.title}
                      </SelectLabel>
                      {mod.topics.map((tid) => (
                        <SelectItem key={tid} value={tid} disabled={tid === topicA}>
                          <span className="flex items-center gap-2">
                            <span className={`h-1.5 w-1.5 rounded-full ${moduleColorMap[mod.color] || 'bg-primary'}`} />
                            {topics[tid]?.title}
                            {completedTopics.has(tid) && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Comparison table */}
          <AnimatePresence mode="wait">
            {showComparison && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {/* Header row with topic names */}
                <div className="grid grid-cols-[1fr_1fr_1fr] gap-2 mb-2 px-3">
                  <div className="text-xs font-semibold text-muted-foreground">Property</div>
                  <div className="text-xs font-semibold text-center truncate" title={topics[topicA as TopicId]?.title}>
                    {topics[topicA as TopicId]?.title}
                  </div>
                  <div className="text-xs font-semibold text-center truncate" title={topics[topicB as TopicId]?.title}>
                    {topics[topicB as TopicId]?.title}
                  </div>
                </div>

                {/* Comparison rows */}
                <div className="rounded-lg border overflow-hidden">
                  {comparisonRows.map((row, idx) => (
                    <div
                      key={row.label}
                      className={`grid grid-cols-[1fr_1fr_1fr] gap-2 px-3 py-2.5 items-center ${
                        idx % 2 === 0 ? 'bg-muted/30' : ''
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        {row.icon}
                        {row.label}
                      </div>
                      <div className="flex justify-center">{row.valueA}</div>
                      <div className="flex justify-center">{row.valueB}</div>
                    </div>
                  ))}
                </div>

                {/* Start Both button */}
                <div className="mt-4 flex justify-center">
                  <Button
                    onClick={() => setCurrentTopic(topicA as TopicId)}
                    className="gap-2"
                  >
                    <ArrowRight className="h-4 w-4" />
                    Start with {topics[topicA as TopicId]?.title?.split(' ').slice(0, 3).join(' ')}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty state */}
          {!showComparison && (
            <div className="text-center py-8 text-muted-foreground">
              <Scale className="h-10 w-10 mx-auto mb-3 opacity-20" />
              <p className="text-sm">Select two topics above to compare them</p>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
