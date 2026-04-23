'use client'

import { useAppStore, topics, modules, TopicId } from '@/lib/store'
import { Clock, ChevronRight, ArrowRight, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const moduleBorderColors: Record<string, string> = {
  'emerald': 'border-l-emerald-500',
  'teal': 'border-l-teal-500',
  'cyan': 'border-l-cyan-500',
  'sky': 'border-l-sky-500',
  'amber': 'border-l-amber-500',
  'orange': 'border-l-orange-500',
  'rose': 'border-l-rose-500',
  'violet': 'border-l-violet-500',
}

const moduleDotColors: Record<string, string> = {
  'emerald': 'bg-emerald-500',
  'teal': 'bg-teal-500',
  'cyan': 'bg-cyan-500',
  'sky': 'bg-sky-500',
  'amber': 'bg-amber-500',
  'orange': 'bg-orange-500',
  'rose': 'bg-rose-500',
  'violet': 'bg-violet-500',
}

const moduleGlowColors: Record<string, string> = {
  'emerald': 'hover:shadow-emerald-500/15',
  'teal': 'hover:shadow-teal-500/15',
  'cyan': 'hover:shadow-cyan-500/15',
  'sky': 'hover:shadow-sky-500/15',
  'amber': 'hover:shadow-amber-500/15',
  'orange': 'hover:shadow-orange-500/15',
  'rose': 'hover:shadow-rose-500/15',
  'violet': 'hover:shadow-violet-500/15',
}

const moduleGradientBg: Record<string, string> = {
  'emerald': 'from-emerald-500/5 to-transparent',
  'teal': 'from-teal-500/5 to-transparent',
  'cyan': 'from-cyan-500/5 to-transparent',
  'sky': 'from-sky-500/5 to-transparent',
  'amber': 'from-amber-500/5 to-transparent',
  'orange': 'from-orange-500/5 to-transparent',
  'rose': 'from-rose-500/5 to-transparent',
  'violet': 'from-violet-500/5 to-transparent',
}

function formatTimeAgo(timestamp: number): string {
  const now = Date.now()
  const diffMs = now - timestamp
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)

  if (diffSec < 60) return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  if (diffHour < 24) return `${diffHour}h ago`
  return `${diffDay}d ago`
}

export function RecentTopics() {
  const { recentTopics, recentTopicTimestamps, completedTopics, setCurrentTopic } = useAppStore()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  if (recentTopics.length === 0) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header with decorative accent */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500/10 to-purple-500/10 flex items-center justify-center">
              <Clock className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            </div>
            {/* Animated pulse dot */}
            <motion.div
              className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-violet-500"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <div>
            <h2 className="text-lg font-bold">Recently Visited</h2>
            <p className="text-[10px] text-muted-foreground">Pick up where you left off</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <Sparkles className="h-3 w-3 text-violet-500" />
          <span>{recentTopics.length} recent</span>
        </div>
      </div>

      {/* Horizontal scrollable card row */}
      <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-muted-foreground/20 scrollbar-track-transparent">
        <AnimatePresence>
          {recentTopics.map((topicId, idx) => {
            const topic = topics[topicId]
            if (!topic) return null
            const parentModule = modules.find(m => m.id === topic.moduleId)
            const moduleColor = parentModule?.color || 'emerald'
            const timestamp = recentTopicTimestamps[topicId]
            const timeAgo = timestamp ? formatTimeAgo(timestamp) : ''
            const isCompleted = completedTopics.has(topicId)
            const isHovered = hoveredId === topicId

            return (
              <motion.button
                key={topicId}
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, x: -10 }}
                transition={{ delay: idx * 0.06, duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                onClick={() => setCurrentTopic(topicId)}
                onMouseEnter={() => setHoveredId(topicId)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative flex-shrink-0 text-left bg-card rounded-xl border border-border/60 overflow-hidden min-w-[200px] max-w-[240px] transition-all duration-300 group cursor-pointer ${moduleGlowColors[moduleColor]} hover:shadow-lg hover:border-border`}
              >
                {/* Gradient top accent line */}
                <div className={`h-0.5 bg-gradient-to-r ${moduleGradientBg[moduleColor].replace('/5', '/40').replace('to-transparent', `to-${moduleColor}-500/20`)}`} />

                {/* Module color left border */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${moduleGradientBg[moduleColor].replace('/5', '/60').replace('to-transparent', `to-${moduleColor}-500/20`)}`} />

                <div className="p-3.5 pl-4">
                  {/* Module dot + title */}
                  <div className="flex items-center gap-2 mb-2">
                    <motion.div
                      className={`h-2.5 w-2.5 rounded-full ${moduleDotColors[moduleColor]} shrink-0`}
                      animate={isHovered ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                    <h4 className="text-xs font-semibold truncate leading-tight group-hover:text-primary transition-colors">
                      {topic.title}
                    </h4>
                  </div>

                  {/* Module name */}
                  <p className="text-[10px] text-muted-foreground truncate mb-2">
                    {parentModule?.title}
                  </p>

                  {/* Bottom row: time + completion */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Clock className="h-2.5 w-2.5 text-muted-foreground/50" />
                      <span className="text-[9px] text-muted-foreground/60">{timeAgo}</span>
                    </div>
                    {isCompleted && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-[8px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded-full"
                      >
                        ✓ Done
                      </motion.span>
                    )}
                  </div>

                  {/* Hover action */}
                  <motion.div
                    className="flex items-center gap-0.5 mt-2 overflow-hidden"
                    animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-[10px] text-primary font-medium">Continue</span>
                    <ArrowRight className="h-2.5 w-2.5 text-primary" />
                  </motion.div>
                </div>
              </motion.button>
            )
          })}
        </AnimatePresence>
      </div>
    </section>
  )
}
