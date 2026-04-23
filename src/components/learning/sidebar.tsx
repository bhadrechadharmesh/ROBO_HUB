'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { CheckCircle2, ChevronDown, Search, BookmarkCheck, BookOpen, Cpu, Move3d, Calculator, Route, Gauge, CircuitBoard, Rocket, X, Bot, Star, Clock, Eye, Brain } from 'lucide-react'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const moduleIcons: Record<string, React.ReactNode> = {
  'Bot': <BookOpen className="h-4 w-4" />,
  'Cpu': <Cpu className="h-4 w-4" />,
  'Move3d': <Move3d className="h-4 w-4" />,
  'Calculator': <Calculator className="h-4 w-4" />,
  'Route': <Route className="h-4 w-4" />,
  'Gauge': <Gauge className="h-4 w-4" />,
  'CircuitBoard': <CircuitBoard className="h-4 w-4" />,
  'Rocket': <Rocket className="h-4 w-4" />,
}

const colorMap: Record<string, string> = {
  'emerald': 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  'teal': 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
  'cyan': 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
  'sky': 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
  'amber': 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  'orange': 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
  'rose': 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
  'violet': 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
}

const colorDot: Record<string, string> = {
  'emerald': 'bg-emerald-500',
  'teal': 'bg-teal-500',
  'cyan': 'bg-cyan-500',
  'sky': 'bg-sky-500',
  'amber': 'bg-amber-500',
  'orange': 'bg-orange-500',
  'rose': 'bg-rose-500',
  'violet': 'bg-violet-500',
}

const colorBorderLeft: Record<string, string> = {
  'emerald': 'border-l-emerald-500',
  'teal': 'border-l-teal-500',
  'cyan': 'border-l-cyan-500',
  'sky': 'border-l-sky-500',
  'amber': 'border-l-amber-500',
  'orange': 'border-l-orange-500',
  'rose': 'border-l-rose-500',
  'violet': 'border-l-violet-500',
}

// Gradient background map for module group headers
const gradientHeaderMap: Record<string, string> = {
  'emerald': 'from-emerald-500/10 to-emerald-500/5',
  'teal': 'from-teal-500/10 to-teal-500/5',
  'cyan': 'from-cyan-500/10 to-cyan-500/5',
  'sky': 'from-sky-500/10 to-sky-500/5',
  'amber': 'from-amber-500/10 to-amber-500/5',
  'orange': 'from-orange-500/10 to-orange-500/5',
  'rose': 'from-rose-500/10 to-rose-500/5',
  'violet': 'from-violet-500/10 to-violet-500/5',
}

// Hover glow map for topic items
const hoverGlowMap: Record<string, string> = {
  'emerald': 'hover:shadow-emerald-500/10',
  'teal': 'hover:shadow-teal-500/10',
  'cyan': 'hover:shadow-cyan-500/10',
  'sky': 'hover:shadow-sky-500/10',
  'amber': 'hover:shadow-amber-500/10',
  'orange': 'hover:shadow-orange-500/10',
  'rose': 'hover:shadow-rose-500/10',
  'violet': 'hover:shadow-violet-500/10',
}

// Mini progress ring for module (24px)
function MiniProgressRing({ progress, color }: { progress: number; color: string }) {
  const size = 24
  const strokeWidth = 2.5
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const clampedProgress = Math.min(100, Math.max(0, progress))

  const strokeColorMap: Record<string, string> = {
    'emerald': '#10b981', 'teal': '#14b8a6', 'cyan': '#06b6d4', 'sky': '#0ea5e9',
    'amber': '#f59e0b', 'orange': '#f97316', 'rose': '#f43f5e', 'violet': '#8b5cf6',
  }
  const bgColorMap: Record<string, string> = {
    'emerald': 'rgba(16,185,129,0.15)', 'teal': 'rgba(20,184,166,0.15)', 'cyan': 'rgba(6,182,212,0.15)', 'sky': 'rgba(14,165,233,0.15)',
    'amber': 'rgba(245,158,11,0.15)', 'orange': 'rgba(249,115,22,0.15)', 'rose': 'rgba(244,63,94,0.15)', 'violet': 'rgba(139,92,246,0.15)',
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90 shrink-0">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={bgColorMap[color] || bgColorMap.emerald} strokeWidth={strokeWidth} />
      <motion.circle
        cx={size / 2} cy={size / 2} r={radius} fill="none"
        stroke={strokeColorMap[color] || strokeColorMap.emerald}
        strokeWidth={strokeWidth} strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: circumference * (1 - clampedProgress / 100) }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </svg>
  )
}

// Topic icon map for recently viewed section
const topicIconMap: Record<string, React.ReactNode> = {
  'BookOpen': <BookOpen className="h-3 w-3" />,
  'Globe': <Eye className="h-3 w-3" />,
  'Box': <Move3d className="h-3 w-3" />,
  'GitBranch': <Cpu className="h-3 w-3" />,
  'Arm': <Move3d className="h-3 w-3" />,
  'Hand': <Route className="h-3 w-3" />,
  'Zap': <Cpu className="h-3 w-3" />,
  'Move': <Move3d className="h-3 w-3" />,
  'RotateCw': <Calculator className="h-3 w-3" />,
  'FileText': <BookOpen className="h-3 w-3" />,
  'Grid3x3': <Calculator className="h-3 w-3" />,
  'Ruler': <Calculator className="h-3 w-3" />,
  'ArrowRight': <Route className="h-3 w-3" />,
  'Target': <Gauge className="h-3 w-3" />,
  'Activity': <Gauge className="h-3 w-3" />,
  'Chip': <Cpu className="h-3 w-3" />,
  'MemoryStick': <Cpu className="h-3 w-3" />,
  'Plug': <CircuitBoard className="h-3 w-3" />,
  'Wifi': <CircuitBoard className="h-3 w-3" />,
  'Sliders': <CircuitBoard className="h-3 w-3" />,
  'Waypoints': <Route className="h-3 w-3" />,
  'ShieldAlert': <Rocket className="h-3 w-3" />,
  'Cog': <Gauge className="h-3 w-3" />,
  'Rocket': <Rocket className="h-3 w-3" />,
}

export function Sidebar() {
  const { currentTopic, setCurrentTopic, completedTopics, bookmarks, toggleBookmark, sidebarOpen, setSidebarOpen, searchQuery, setSearchQuery, quizScores, recentTopics, recentTopicTimestamps } = useAppStore()
  const [openModules, setOpenModules] = useState<string[]>(modules.map(m => m.id))
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false)
  const [hoveredModuleId, setHoveredModuleId] = useState<string | null>(null)
  const [hoveredTopicId, setHoveredTopicId] = useState<string | null>(null)
  const [searchFocused, setSearchFocused] = useState(false)

  const filteredModules = useMemo(() => {
    if (!searchQuery && !showBookmarksOnly) return modules
    return modules.map(m => ({
      ...m,
      topics: m.topics.filter(tId => {
        const topic = topics[tId]
        const matchesSearch = !searchQuery || 
          topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          topic.description.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesBookmark = !showBookmarksOnly || bookmarks.includes(tId)
        return matchesSearch && matchesBookmark
      })
    })).filter(m => m.topics.length > 0)
  }, [searchQuery, showBookmarksOnly, bookmarks])

  // Recently viewed topics (last 3 with valid timestamps)
  const recentlyViewed = useMemo(() => {
    const validRecent = recentTopics
      .filter(tId => topics[tId] && recentTopicTimestamps[tId])
      .sort((a, b) => (recentTopicTimestamps[b] || 0) - (recentTopicTimestamps[a] || 0))
      .slice(0, 3)
    return validRecent
  }, [recentTopics, recentTopicTimestamps])

  const toggleModule = (moduleId: string) => {
    setOpenModules(prev => 
      prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]
    )
  }

  const overallProgress = useMemo(() => {
    const totalTopics = Object.keys(topics).length
    const completed = completedTopics.size
    return Math.round((completed / totalTopics) * 100)
  }, [completedTopics])

  // Stats for top area
  const bookmarkCount = bookmarks.length
  const completedCount = completedTopics.size
  const totalTopicCount = Object.keys(topics).length

  return (
    <div className="w-72 border-r bg-gradient-to-b from-card via-card to-muted/20 flex flex-col h-full shrink-0">
      <div className="p-4 space-y-3">
        {/* Logo/Avatar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md shadow-primary/20">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-bold text-sm tracking-tight">RoboLearn</h2>
              <p className="text-[10px] text-muted-foreground">Interactive Robotics</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="h-7 w-7 p-0 md:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
        
        {/* Stats Area - Bookmark count and Completed count */}
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/15">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">{completedCount}</span>
            <span className="text-[9px] text-emerald-600/60 dark:text-emerald-400/60">done</span>
          </div>
          <div className="flex-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/15">
            <BookmarkCheck className="h-3.5 w-3.5 text-amber-500" />
            <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">{bookmarkCount}</span>
            <span className="text-[9px] text-amber-600/60 dark:text-amber-400/60">saved</span>
          </div>
        </div>
        
        {/* Search with focus ring animation */}
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground transition-colors" style={{ color: searchFocused ? 'hsl(var(--primary))' : undefined }} />
          <Input
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={`pl-8 h-8 text-xs bg-muted/30 focus:bg-background transition-all duration-200 ${
              searchFocused ? 'ring-2 ring-primary/30 border-primary/50' : ''
            }`}
          />
        </div>

        {/* Recently Viewed Quick Section */}
        <AnimatePresence>
          {recentlyViewed.length > 0 && !searchQuery && !showBookmarksOnly && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 px-1">Recently Viewed</p>
              <div className="space-y-0.5">
                {recentlyViewed.map((topicId) => {
                  const topic = topics[topicId]
                  if (!topic) return null
                  const parentModule = modules.find(m => m.id === topic.moduleId)
                  const moduleColor = parentModule?.color || 'emerald'
                  const isCurrent = currentTopic === topicId
                  return (
                    <button
                      key={topicId}
                      onClick={() => setCurrentTopic(topicId)}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left transition-all hover:bg-accent/60 ${
                        isCurrent ? 'bg-accent' : ''
                      }`}
                    >
                      <div className={`h-5 w-5 rounded flex items-center justify-center shrink-0 ${colorMap[moduleColor]}`}>
                        {topicIconMap[topic.icon] || <BookOpen className="h-3 w-3" />}
                      </div>
                      <span className="text-[10px] truncate leading-tight flex-1">{topic.title}</span>
                      {completedTopics.has(topicId) && <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0" />}
                    </button>
                  )
                })}
              </div>
              <Separator className="mt-2" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <Button
            variant={showBookmarksOnly ? "default" : "outline"}
            size="sm"
            className="h-6 text-[10px] px-2 gap-1"
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
          >
            <BookmarkCheck className="h-3 w-3" />
            Bookmarked
          </Button>
          <div className="flex-1" />
          <span className="text-[10px] text-muted-foreground font-medium">{overallProgress}% done</span>
        </div>

        {/* Progress bar with shimmer */}
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full transition-all duration-700 relative"
            style={{ width: `${overallProgress}%` }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
          </div>
        </div>
      </div>

      <Separator />

      <ScrollArea className="flex-1 min-h-0">
        <div className="p-2 space-y-1">
          {filteredModules.map((module) => {
            const completedInModule = module.topics.filter(t => completedTopics.has(t)).length
            const moduleProgress = module.topics.length > 0 ? Math.round((completedInModule / module.topics.length) * 100) : 0
            const isOpen = openModules.includes(module.id)

            return (
              <Collapsible
                key={module.id}
                open={isOpen}
                onOpenChange={() => toggleModule(module.id)}
              >
                {/* Module group header with gradient background */}
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    className={`w-full justify-between h-9 px-2 transition-all duration-200 bg-gradient-to-r ${gradientHeaderMap[module.color] || 'from-muted/20 to-transparent'} rounded-lg ${
                      hoveredModuleId === module.id ? 'bg-accent/80 shadow-sm' : 'hover:bg-accent'
                    }`}
                    onMouseEnter={() => setHoveredModuleId(module.id)}
                    onMouseLeave={() => setHoveredModuleId(null)}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`h-5 w-5 rounded flex items-center justify-center ${colorMap[module.color]}`}>
                        {moduleIcons[module.icon]}
                      </div>
                      <span className="text-xs font-medium truncate">{module.title}</span>
                      {/* Subtle divider after title */}
                      <div className="flex-1 min-w-4" />
                      <div className="h-px flex-1 bg-gradient-to-r from-border/50 to-transparent max-w-[40px]" />
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Mini progress ring (24px) next to module name */}
                      {completedInModule > 0 && (
                        <MiniProgressRing progress={moduleProgress} color={module.color} />
                      )}
                      {completedInModule === module.topics.length && completedInModule > 0 && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      )}
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </motion.div>
                    </div>
                  </Button>
                </CollapsibleTrigger>
                {/* Module completion progress bar */}
                {completedInModule > 0 && (
                  <div className="mx-2 mt-0.5 mb-0.5">
                    <div className="h-1 bg-muted/50 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          module.color === 'emerald' ? 'bg-gradient-to-r from-emerald-400 to-teal-400' :
                          module.color === 'teal' ? 'bg-gradient-to-r from-teal-400 to-cyan-400' :
                          module.color === 'cyan' ? 'bg-gradient-to-r from-cyan-400 to-sky-400' :
                          module.color === 'sky' ? 'bg-gradient-to-r from-sky-400 to-blue-400' :
                          module.color === 'amber' ? 'bg-gradient-to-r from-amber-400 to-orange-400' :
                          module.color === 'orange' ? 'bg-gradient-to-r from-orange-400 to-red-400' :
                          module.color === 'rose' ? 'bg-gradient-to-r from-rose-400 to-pink-400' :
                          'bg-gradient-to-r from-violet-400 to-purple-400'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${moduleProgress}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                    <div className="flex justify-between mt-0.5">
                      <span className="text-[8px] text-muted-foreground">{completedInModule}/{module.topics.length} done</span>
                      <span className="text-[8px] text-muted-foreground">{moduleProgress}%</span>
                    </div>
                  </div>
                )}
                {/* Animated expand/collapse for topic lists */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className={`ml-3 pl-3 border-l-2 space-y-0.5 mt-0.5 mb-1 ${colorBorderLeft[module.color] || 'border-l-border'}`}>
                        {module.topics.map((topicId) => {
                          const topic = topics[topicId]
                          if (!topic) return null
                          const isActive = currentTopic === topicId
                          const isCompleted = completedTopics.has(topicId)
                          const isBookmarked = bookmarks.includes(topicId)
                          const quizScore = quizScores[topicId]
                          const isHovered = hoveredTopicId === topicId
                          // Determine if topic is locked (prerequisites not met - first incomplete topic in module chain)
                          const topicIdxInModule = module.topics.indexOf(topicId)
                          const isFirstIncomplete = !isCompleted && module.topics.slice(0, topicIdxInModule).every(t => completedTopics.has(t))
                          const hasPrerequisite = topicIdxInModule > 0 && !completedTopics.has(module.topics[topicIdxInModule - 1])
                          const isLocked = hasPrerequisite && !isCompleted
                          
                          return (
                            <motion.div
                              key={topicId}
                              whileHover={!isLocked ? { x: 6, paddingLeft: '4px' } : {}}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                            >
                              <Button
                                variant={isActive ? "secondary" : "ghost"}
                                className={`w-full justify-start h-auto py-1.5 px-2 text-left gap-1.5 transition-all duration-200 relative rounded-lg ${
                                  isActive 
                                    ? `bg-accent border-l-[3px] ${colorBorderLeft[module.color]} shadow-sm` 
                                    : isCompleted 
                                      ? 'hover:bg-emerald-500/5 border-l-[3px] border-l-emerald-400/40' 
                                      : isLocked 
                                        ? 'opacity-40 cursor-not-allowed border-l-[3px] border-l-muted' 
                                        : isFirstIncomplete 
                                          ? `hover:bg-accent/50 border-l-[3px] ${colorBorderLeft[module.color]} hover:shadow-md ${hoverGlowMap[module.color] || ''}` 
                                          : `hover:bg-accent/50 border-l-[3px] border-l-transparent ${hoverGlowMap[module.color] || ''}`
                                } ${isHovered && !isActive && !isLocked ? 'shadow-sm' : ''}`}
                                onClick={() => !isLocked && setCurrentTopic(topicId)}
                                onMouseEnter={() => setHoveredTopicId(topicId)}
                                onMouseLeave={() => setHoveredTopicId(null)}
                              >
                                {/* Animated active topic indicator with pulsing ring */}
                                {isActive && (
                                  <motion.div 
                                    className={`absolute left-0 top-1 bottom-1 w-[3px] rounded-full ${colorDot[module.color]}`}
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ scaleY: { duration: 0.3, ease: 'easeOut' } }}
                                    style={{ transformOrigin: 'top', animation: 'activeIndicatorPulse 2s ease-in-out infinite' }}
                                  />
                                )}
                                {/* Hover accent border-left indicator */}
                                {isHovered && !isActive && !isLocked && (
                                  <motion.div
                                    className={`absolute left-0 top-2 bottom-2 w-[2px] rounded-full ${colorDot[module.color]}`}
                                    initial={{ scaleY: 0, opacity: 0 }}
                                    animate={{ scaleY: 1, opacity: 1 }}
                                    transition={{ duration: 0.15 }}
                                    style={{ transformOrigin: 'top' }}
                                  />
                                )}
                                <div className="flex items-center gap-1.5 min-w-0 w-full">
                                  {isCompleted ? (
                                    <motion.div
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                                      className="shrink-0"
                                    >
                                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
                                        <motion.path
                                          d="M5 12l5 5L20 7"
                                          initial={{ pathLength: 0 }}
                                          animate={{ pathLength: 1 }}
                                          transition={{ duration: 0.4, ease: 'easeOut' }}
                                        />
                                      </svg>
                                    </motion.div>
                                  ) : isLocked ? (
                                    <div className="h-2 w-2 rounded-full shrink-0 bg-muted-foreground/30" />
                                  ) : isActive ? (
                                    /* Current topic indicator - pulsing ring with colored dot */
                                    <motion.div 
                                      className={`h-2.5 w-2.5 rounded-full shrink-0 ${colorDot[module.color]}`}
                                      layoutId={`active-dot-${module.color}`}
                                      animate={{ scale: [1, 1.3, 1] }}
                                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                                      style={{ animation: 'activeIndicatorPulse 2s ease-in-out infinite' }}
                                    />
                                  ) : isFirstIncomplete ? (
                                    /* Next recommended topic - brighter dot */
                                    <div className={`h-2.5 w-2.5 rounded-full shrink-0 ${colorDot[module.color]} ring-2 ring-offset-1 ring-offset-background`} style={{ ringColor: 'currentColor' }} />
                                  ) : (
                                    <div className={`h-2 w-2 rounded-full shrink-0 ${colorDot[module.color]} opacity-40`} />
                                  )}
                                  <span className={`text-[11px] truncate leading-tight ${isCompleted ? 'text-emerald-700 dark:text-emerald-300' : isLocked ? 'text-muted-foreground/50' : ''}`}>{topic.title}</span>
                                  {quizScore !== undefined && quizScore >= 80 && (
                                    <Star className="h-3 w-3 text-amber-500 shrink-0 ml-auto fill-amber-500" />
                                  )}
                                  {isBookmarked && !((quizScore !== undefined && quizScore >= 80)) && (
                                    <BookmarkCheck className="h-3 w-3 text-amber-500 shrink-0 ml-auto" />
                                  )}
                                </div>
                              </Button>
                            </motion.div>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Collapsible>
            )
          })}
        </div>
      </ScrollArea>

      <div className="p-3 text-center border-t bg-muted/20">
        <div className="flex items-center justify-center gap-1.5">
          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
          <p className="text-[10px] text-muted-foreground font-medium">
            {completedCount}/{totalTopicCount} topics completed
          </p>
        </div>
      </div>
    </div>
  )
}
