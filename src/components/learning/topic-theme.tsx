'use client'

import { useAppStore, topics, modules } from '@/lib/store'
import { motion, AnimatePresence } from 'framer-motion'
import { useMemo } from 'react'
import { 
  Bot, Cpu, Move3d, Calculator, Route, Gauge, CircuitBoard, Rocket,
  Palette
} from 'lucide-react'

// Module theme configurations
const MODULE_THEMES: Record<string, {
  icon: React.ReactNode
  color: string
  gradientFrom: string
  gradientTo: string
  bgAccent: string
  bgGradient: string
  vibe: string
  decorativeElement: string
  textColor: string
  borderColor: string
  ringColor: string
}> = {
  'module-1': {
    icon: <Bot className="h-4 w-4" />,
    color: 'emerald',
    gradientFrom: 'from-emerald-500',
    gradientTo: 'to-teal-500',
    bgAccent: 'bg-emerald-500/8',
    bgGradient: 'from-emerald-500/5 via-teal-500/3 to-transparent',
    vibe: 'Discovering the world of automation',
    decorativeElement: '🤖',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    borderColor: 'border-emerald-500/20',
    ringColor: 'ring-emerald-500/30',
  },
  'module-2': {
    icon: <Cpu className="h-4 w-4" />,
    color: 'teal',
    gradientFrom: 'from-teal-500',
    gradientTo: 'to-cyan-500',
    bgAccent: 'bg-teal-500/8',
    bgGradient: 'from-teal-500/5 via-cyan-500/3 to-transparent',
    vibe: 'Exploring robot architecture',
    decorativeElement: '🦾',
    textColor: 'text-teal-600 dark:text-teal-400',
    borderColor: 'border-teal-500/20',
    ringColor: 'ring-teal-500/30',
  },
  'module-3': {
    icon: <Move3d className="h-4 w-4" />,
    color: 'cyan',
    gradientFrom: 'from-cyan-500',
    gradientTo: 'to-sky-500',
    bgAccent: 'bg-cyan-500/8',
    bgGradient: 'from-cyan-500/5 via-sky-500/3 to-transparent',
    vibe: 'Transforming coordinates & frames',
    decorativeElement: '🔄',
    textColor: 'text-cyan-600 dark:text-cyan-400',
    borderColor: 'border-cyan-500/20',
    ringColor: 'ring-cyan-500/30',
  },
  'module-4': {
    icon: <Calculator className="h-4 w-4" />,
    color: 'sky',
    gradientFrom: 'from-sky-500',
    gradientTo: 'to-blue-500',
    bgAccent: 'bg-sky-500/8',
    bgGradient: 'from-sky-500/5 via-blue-500/3 to-transparent',
    vibe: 'Computing precise manipulations',
    decorativeElement: '📐',
    textColor: 'text-sky-600 dark:text-sky-400',
    borderColor: 'border-sky-500/20',
    ringColor: 'ring-sky-500/30',
  },
  'module-5': {
    icon: <Route className="h-4 w-4" />,
    color: 'amber',
    gradientFrom: 'from-amber-500',
    gradientTo: 'to-orange-500',
    bgAccent: 'bg-amber-500/8',
    bgGradient: 'from-amber-500/5 via-orange-500/3 to-transparent',
    vibe: 'Planning smooth trajectories',
    decorativeElement: '🗺️',
    textColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-500/20',
    ringColor: 'ring-amber-500/30',
  },
  'module-6': {
    icon: <Gauge className="h-4 w-4" />,
    color: 'orange',
    gradientFrom: 'from-orange-500',
    gradientTo: 'to-red-500',
    bgAccent: 'bg-orange-500/8',
    bgGradient: 'from-orange-500/5 via-red-500/3 to-transparent',
    vibe: 'Sensing & actuating motion',
    decorativeElement: '⚙️',
    textColor: 'text-orange-600 dark:text-orange-400',
    borderColor: 'border-orange-500/20',
    ringColor: 'ring-orange-500/30',
  },
  'module-7': {
    icon: <CircuitBoard className="h-4 w-4" />,
    color: 'rose',
    gradientFrom: 'from-rose-500',
    gradientTo: 'to-pink-500',
    bgAccent: 'bg-rose-500/8',
    bgGradient: 'from-rose-500/5 via-pink-500/3 to-transparent',
    vibe: 'Building embedded intelligence',
    decorativeElement: '🔌',
    textColor: 'text-rose-600 dark:text-rose-400',
    borderColor: 'border-rose-500/20',
    ringColor: 'ring-rose-500/30',
  },
  'module-8': {
    icon: <Rocket className="h-4 w-4" />,
    color: 'violet',
    gradientFrom: 'from-violet-500',
    gradientTo: 'to-purple-500',
    bgAccent: 'bg-violet-500/8',
    bgGradient: 'from-violet-500/5 via-purple-500/3 to-transparent',
    vibe: 'Creating your robotics project',
    decorativeElement: '🚀',
    textColor: 'text-violet-600 dark:text-violet-400',
    borderColor: 'border-violet-500/20',
    ringColor: 'ring-violet-500/30',
  },
}

export function TopicThemeIndicator() {
  const { currentTopic } = useAppStore()
  
  const theme = useMemo(() => {
    if (!currentTopic) return null
    const topic = topics[currentTopic]
    if (!topic) return null
    return MODULE_THEMES[topic.moduleId] || null
  }, [currentTopic])

  const moduleTitle = useMemo(() => {
    if (!currentTopic) return ''
    const topic = topics[currentTopic]
    if (!topic) return ''
    const mod = modules.find(m => m.id === topic.moduleId)
    return mod?.title || topic.moduleTitle
  }, [currentTopic])

  if (!theme || !currentTopic) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={theme.color}
        initial={{ opacity: 0, y: -8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.95 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={`relative overflow-hidden rounded-lg border ${theme.borderColor} ${theme.bgAccent} px-3 py-2 mb-3`}
      >
        {/* Subtle background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-r ${theme.bgGradient}`} />
        
        {/* Decorative floating element */}
        <motion.div
          className="absolute right-3 top-1/2 -translate-y-1/2 text-lg opacity-20 pointer-events-none select-none"
          animate={{ y: [0, -3, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {theme.decorativeElement}
        </motion.div>
        
        <div className="relative flex items-center gap-2.5">
          {/* Module icon with ring */}
          <div className={`h-7 w-7 rounded-lg bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} flex items-center justify-center text-white shrink-0 ring-2 ${theme.ringColor}`}>
            {theme.icon}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <Palette className={`h-3 w-3 ${theme.textColor} opacity-60`} />
              <span className="text-[10px] font-medium text-muted-foreground">Module Theme</span>
            </div>
            <p className={`text-xs font-semibold ${theme.textColor} truncate`}>{moduleTitle}</p>
          </div>
          
          <div className="text-right shrink-0 hidden sm:block">
            <p className="text-[10px] text-muted-foreground italic">{theme.vibe}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
