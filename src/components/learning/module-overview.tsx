'use client'

import { useAppStore, modules, topics, TopicId, Module } from '@/lib/store'
import { ProgressRing } from '@/components/learning/progress-ring'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Bot, Cpu, Move3d, Calculator, Route, Gauge, CircuitBoard, Rocket,
  CheckCircle2, Circle, Eye, Brain, ArrowRight, ChevronRight,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const moduleIcons: Record<string, React.ReactNode> = {
  'Bot': <Bot className="h-5 w-5" />,
  'Cpu': <Cpu className="h-5 w-5" />,
  'Move3d': <Move3d className="h-5 w-5" />,
  'Calculator': <Calculator className="h-5 w-5" />,
  'Route': <Route className="h-5 w-5" />,
  'Gauge': <Gauge className="h-5 w-5" />,
  'CircuitBoard': <CircuitBoard className="h-5 w-5" />,
  'Rocket': <Rocket className="h-5 w-5" />,
}

const moduleTextColors: Record<string, string> = {
  'emerald': 'text-emerald-600 dark:text-emerald-400',
  'teal': 'text-teal-600 dark:text-teal-400',
  'cyan': 'text-cyan-600 dark:text-cyan-400',
  'sky': 'text-sky-600 dark:text-sky-400',
  'amber': 'text-amber-600 dark:text-amber-400',
  'orange': 'text-orange-600 dark:text-orange-400',
  'rose': 'text-rose-600 dark:text-rose-400',
  'violet': 'text-violet-600 dark:text-violet-400',
}

const moduleBgColors: Record<string, string> = {
  'emerald': 'bg-emerald-500/10',
  'teal': 'bg-teal-500/10',
  'cyan': 'bg-cyan-500/10',
  'sky': 'bg-sky-500/10',
  'amber': 'bg-amber-500/10',
  'orange': 'bg-orange-500/10',
  'rose': 'bg-rose-500/10',
  'violet': 'bg-violet-500/10',
}

interface ModuleOverviewProps {
  module: Module | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ModuleOverview({ module, open, onOpenChange }: ModuleOverviewProps) {
  const { completedTopics, quizScores, setCurrentTopic } = useAppStore()

  if (!module) return null

  const moduleTopicObjects = module.topics.map(id => topics[id]).filter(Boolean)
  const completedInModule = module.topics.filter(id => completedTopics.has(id)).length
  const progressPercent = module.topics.length > 0
    ? Math.round((completedInModule / module.topics.length) * 100)
    : 0

  // Find the first incomplete topic, or first topic if all completed
  const firstIncompleteTopic = module.topics.find(id => !completedTopics.has(id)) || module.topics[0]

  const handleStartModule = () => {
    setCurrentTopic(firstIncompleteTopic as TopicId)
    onOpenChange(false)
  }

  const handleTopicClick = (topicId: TopicId) => {
    setCurrentTopic(topicId)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-hidden flex flex-col p-0">
        {/* Header with gradient background */}
        <div className={`relative bg-gradient-to-br ${moduleBgColors[module.color]} p-6 pb-4`}>
          <DialogHeader className="space-y-0">
            <div className="flex items-start gap-4">
              <div className={`h-12 w-12 rounded-xl ${moduleBgColors[module.color]} flex items-center justify-center shrink-0 ${moduleTextColors[module.color]}`}>
                {moduleIcons[module.icon]}
              </div>
              <div className="flex-1 min-w-0">
                <DialogTitle className="text-lg leading-snug">{module.title}</DialogTitle>
                <DialogDescription className="text-xs mt-1">
                  {completedInModule} of {module.topics.length} topics completed
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Large progress ring */}
          <div className="flex justify-center mt-4">
            <ProgressRing
              progress={progressPercent}
              size={100}
              strokeWidth={6}
              color={module.color}
              showPercentage={true}
            />
          </div>
        </div>

        {/* Topic list */}
        <div className="flex-1 overflow-y-auto px-6 py-3 min-h-0" style={{ scrollbarWidth: 'thin' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={module.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="space-y-1.5"
            >
              {moduleTopicObjects.map((topic, idx) => {
                const isCompleted = completedTopics.has(topic.id)
                const quizScore = quizScores[topic.id]

                return (
                  <motion.button
                    key={topic.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                    onClick={() => handleTopicClick(topic.id)}
                    className="w-full text-left p-3 rounded-lg border bg-card hover:bg-accent/50 hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      {/* Completion status */}
                      <div className={`shrink-0 ${isCompleted ? moduleTextColors[module.color] : 'text-muted-foreground/40'}`}>
                        {isCompleted ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Circle className="h-4 w-4" />
                        )}
                      </div>

                      {/* Topic info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium truncate ${isCompleted ? '' : 'text-muted-foreground'}`}>
                            {topic.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {quizScore !== undefined && (
                            <Badge variant="outline" className={`text-[9px] h-4 px-1.5 ${quizScore >= 60 ? 'text-emerald-600 border-emerald-500/30' : 'text-amber-600 border-amber-500/30'}`}>
                              {Math.round(quizScore)}%
                            </Badge>
                          )}
                          {topic.hasVisualization && (
                            <Badge variant="outline" className="text-[9px] h-4 px-1">
                              <Eye className="h-2.5 w-2.5 mr-0.5" />Viz
                            </Badge>
                          )}
                          {topic.hasCalculator && (
                            <Badge variant="outline" className="text-[9px] h-4 px-1">
                              <Calculator className="h-2.5 w-2.5 mr-0.5" />Calc
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Navigate arrow */}
                      <ChevronRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors shrink-0" />
                    </div>
                  </motion.button>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer with Start Module button */}
        <div className="border-t p-4 shrink-0">
          <Button
            onClick={handleStartModule}
            className={`w-full gap-2`}
          >
            {completedInModule === module.topics.length ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Review Module
              </>
            ) : completedInModule === 0 ? (
              <>
                <ArrowRight className="h-4 w-4" /> Start Module
              </>
            ) : (
              <>
                <ArrowRight className="h-4 w-4" /> Continue Module
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
