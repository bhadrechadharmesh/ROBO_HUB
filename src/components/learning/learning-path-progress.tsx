'use client'

import { useAppStore, modules, TopicId } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Lock, Clock, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { useMemo } from 'react'

const moduleColors: Record<string, { bg: string; border: string; text: string; ring: string }> = {
  'emerald': { bg: 'bg-emerald-500', border: 'border-emerald-500', text: 'text-emerald-600 dark:text-emerald-400', ring: 'ring-emerald-500/40' },
  'teal':    { bg: 'bg-teal-500', border: 'border-teal-500', text: 'text-teal-600 dark:text-teal-400', ring: 'ring-teal-500/40' },
  'cyan':    { bg: 'bg-cyan-500', border: 'border-cyan-500', text: 'text-cyan-600 dark:text-cyan-400', ring: 'ring-cyan-500/40' },
  'sky':     { bg: 'bg-sky-500', border: 'border-sky-500', text: 'text-sky-600 dark:text-sky-400', ring: 'ring-sky-500/40' },
  'amber':   { bg: 'bg-amber-500', border: 'border-amber-500', text: 'text-amber-600 dark:text-amber-400', ring: 'ring-amber-500/40' },
  'orange':  { bg: 'bg-orange-500', border: 'border-orange-500', text: 'text-orange-600 dark:text-orange-400', ring: 'ring-orange-500/40' },
  'rose':    { bg: 'bg-rose-500', border: 'border-rose-500', text: 'text-rose-600 dark:text-rose-400', ring: 'ring-rose-500/40' },
  'violet':  { bg: 'bg-violet-500', border: 'border-violet-500', text: 'text-violet-600 dark:text-violet-400', ring: 'ring-violet-500/40' },
}

// Estimated time per module in minutes (total for all topics in module)
const moduleEstimatedTimes: Record<string, number> = {
  'module-1': 30,
  'module-2': 47,
  'module-3': 47,
  'module-4': 68,
  'module-5': 27,
  'module-6': 32,
  'module-7': 70,
  'module-8': 30,
}

export function LearningPathProgress() {
  const { completedTopics, setCurrentTopic } = useAppStore()

  const moduleStatuses = useMemo(() => {
    return modules.map((mod, index) => {
      const completedInModule = mod.topics.filter((t: TopicId) => completedTopics.has(t)).length
      const totalInModule = mod.topics.length
      const isComplete = completedInModule === totalInModule && totalInModule > 0
      const hasStarted = completedInModule > 0

      // A module is "current" if it's the first incomplete one that has been started,
      // or the first one that hasn't been started (if none started yet)
      let isCurrent = false
      if (!isComplete) {
        // Check if all previous modules are complete
        const prevComplete = modules.slice(0, index).every((prevMod) => {
          const prevCompleted = prevMod.topics.filter((t: TopicId) => completedTopics.has(t)).length
          return prevCompleted === prevMod.topics.length && prevMod.topics.length > 0
        })
        if (prevComplete) {
          isCurrent = true
        }
      }

      // A module is locked if a previous module isn't complete
      let isLocked = false
      if (!isComplete && !isCurrent) {
        // Check if there's any prior incomplete module
        const prevIncomplete = modules.slice(0, index).some((prevMod) => {
          const prevCompleted = prevMod.topics.filter((t: TopicId) => completedTopics.has(t)).length
          return prevCompleted < prevMod.topics.length
        })
        if (prevIncomplete) {
          isLocked = true
        }
      }

      return {
        module: mod,
        index,
        completedInModule,
        totalInModule,
        isComplete,
        hasStarted,
        isCurrent,
        isLocked,
      }
    })
  }, [completedTopics])

  const completedModules = moduleStatuses.filter(s => s.isComplete).length
  const totalModules = modules.length
  const progressPercent = Math.round((completedModules / totalModules) * 100)

  // Estimate remaining time
  const remainingTime = useMemo(() => {
    let totalMinutes = 0
    for (const status of moduleStatuses) {
      if (!status.isComplete) {
        totalMinutes += moduleEstimatedTimes[status.module.id] || 30
      }
    }
    const hours = Math.floor(totalMinutes / 60)
    const mins = totalMinutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }, [moduleStatuses])

  const handleClick = (status: typeof moduleStatuses[0]) => {
    if (status.isLocked) return
    // Navigate to the first incomplete topic in the module
    const firstIncomplete = status.module.topics.find((t: TopicId) => !completedTopics.has(t))
    if (firstIncomplete) {
      setCurrentTopic(firstIncomplete)
    } else if (status.module.topics.length > 0) {
      setCurrentTopic(status.module.topics[0])
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-border/50 overflow-hidden">
          <CardContent className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Learning Path</h2>
                  <p className="text-xs text-muted-foreground">Track your module progress</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-xs gap-1.5 font-semibold">
                  <Clock className="h-3 w-3" />
                  ~{remainingTime} remaining
                </Badge>
                <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {progressPercent}% complete
                  </span>
                </div>
              </div>
            </div>

            {/* Progress Steps */}
            <div className="relative">
              {/* Connecting line - desktop */}
              <div className="hidden sm:flex items-center w-full relative">
                {moduleStatuses.map((status, index) => {
                  const colors = moduleColors[status.module.color] || moduleColors['emerald']
                  const isLast = index === moduleStatuses.length - 1

                  return (
                    <div key={status.module.id} className="flex items-center flex-1 last:flex-none">
                      {/* Step circle */}
                      <motion.button
                        onClick={() => handleClick(status)}
                        disabled={status.isLocked}
                        className={`relative flex items-center justify-center shrink-0 ${
                          status.isLocked ? 'cursor-not-allowed' : 'cursor-pointer'
                        }`}
                        whileHover={!status.isLocked ? { scale: 1.1 } : undefined}
                        whileTap={!status.isLocked ? { scale: 0.95 } : undefined}
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                      >
                        {/* Pulsing ring for current step */}
                        {status.isCurrent && (
                          <motion.div
                            className={`absolute inset-0 rounded-full ${colors.ring} ring-4`}
                            animate={{
                              opacity: [0.3, 0.8, 0.3],
                              scale: [1, 1.3, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        )}

                        {/* Circle */}
                        <div
                          className={`relative h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${
                            status.isComplete
                              ? `${colors.bg} text-white ${colors.border} shadow-md`
                              : status.isCurrent
                                ? `bg-background ${colors.border} ${colors.text} shadow-md`
                                : status.isLocked
                                  ? 'bg-muted/50 border-muted-foreground/20 text-muted-foreground/40'
                                  : `bg-background border-border ${colors.text}`
                          }`}
                        >
                          {status.isComplete ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : status.isLocked ? (
                            <Lock className="h-4 w-4" />
                          ) : (
                            <span>{index + 1}</span>
                          )}
                        </div>

                        {/* Module short label under circle */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                          <span className={`text-[9px] font-medium ${
                            status.isComplete
                              ? colors.text
                              : status.isLocked
                                ? 'text-muted-foreground/30'
                                : 'text-muted-foreground'
                          }`}>
                            {status.module.title.split(' ').slice(0, 2).join(' ')}
                          </span>
                        </div>
                      </motion.button>

                      {/* Connecting line */}
                      {!isLast && (
                        <div className="flex-1 h-[2px] mx-1.5 relative overflow-hidden">
                          <div className={`absolute inset-0 ${
                            status.isComplete
                              ? colors.bg
                              : 'bg-border/50'
                          }`} />
                          {status.isComplete && (
                            <motion.div
                              className={`absolute inset-0 ${colors.bg}`}
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.6, delay: index * 0.08 + 0.2 }}
                              style={{ transformOrigin: 'left' }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Mobile: Vertical step list */}
              <div className="sm:hidden space-y-0">
                {moduleStatuses.map((status, index) => {
                  const colors = moduleColors[status.module.color] || moduleColors['emerald']
                  const isLast = index === moduleStatuses.length - 1

                  return (
                    <div key={status.module.id} className="flex items-start gap-3">
                      {/* Vertical line + circle */}
                      <div className="flex flex-col items-center">
                        <motion.button
                          onClick={() => handleClick(status)}
                          disabled={status.isLocked}
                          className={`relative flex items-center justify-center shrink-0 ${
                            status.isLocked ? 'cursor-not-allowed' : 'cursor-pointer'
                          }`}
                          whileHover={!status.isLocked ? { scale: 1.1 } : undefined}
                          whileTap={!status.isLocked ? { scale: 0.95 } : undefined}
                          initial={{ opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.06 }}
                        >
                          {/* Pulsing ring for current */}
                          {status.isCurrent && (
                            <motion.div
                              className={`absolute inset-0 rounded-full ${colors.ring} ring-4`}
                              animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.3, 1] }}
                              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            />
                          )}
                          <div
                            className={`relative h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                              status.isComplete
                                ? `${colors.bg} text-white ${colors.border}`
                                : status.isCurrent
                                  ? `bg-background ${colors.border} ${colors.text}`
                                  : status.isLocked
                                    ? 'bg-muted/50 border-muted-foreground/20 text-muted-foreground/40'
                                    : `bg-background border-border ${colors.text}`
                            }`}
                          >
                            {status.isComplete ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : status.isLocked ? (
                              <Lock className="h-3.5 w-3.5" />
                            ) : (
                              <span>{index + 1}</span>
                            )}
                          </div>
                        </motion.button>
                        {!isLast && (
                          <div className={`w-[2px] h-8 my-0.5 ${
                            status.isComplete ? colors.bg : 'bg-border/50'
                          }`} />
                        )}
                      </div>
                      {/* Module info */}
                      <div className="flex-1 pb-3 min-w-0">
                        <p className={`text-xs font-semibold leading-tight ${
                          status.isLocked ? 'text-muted-foreground/40' : ''
                        }`}>
                          {status.module.title}
                        </p>
                        <p className={`text-[10px] mt-0.5 ${
                          status.isComplete ? colors.text : 'text-muted-foreground'
                        }`}>
                          {status.completedInModule}/{status.totalInModule} topics
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Spacer for bottom labels on desktop */}
              <div className="h-7 sm:h-7" />
            </div>

            {/* Bottom info */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">
                  {completedModules}/{totalModules} modules completed
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                <span>~{remainingTime} to finish</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
