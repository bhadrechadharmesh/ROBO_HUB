'use client'

import { useAppStore, topics, modules, TopicId } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  Bookmark, BookmarkX, Star, CheckCircle2, BookOpen, Clock,
  BarChart3, Trash2, ArrowUpDown, Filter, LayoutGrid
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'

type SortOption = 'recent' | 'module' | 'rating' | 'completion'

export function BookmarkManager() {
  const { bookmarks, toggleBookmark, setCurrentTopic, topicRatings, completedTopics, quizScores, recentTopicTimestamps } = useAppStore()
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [filterModule, setFilterModule] = useState<string | null>(null)

  const moduleColors: Record<string, string> = {
    'emerald': 'bg-emerald-500',
    'teal': 'bg-teal-500',
    'cyan': 'bg-cyan-500',
    'sky': 'bg-sky-500',
    'amber': 'bg-amber-500',
    'orange': 'bg-orange-500',
    'rose': 'bg-rose-500',
    'violet': 'bg-violet-500',
  }

  const moduleBorderColors: Record<string, string> = {
    'emerald': 'border-emerald-500/30 hover:border-emerald-500/50',
    'teal': 'border-teal-500/30 hover:border-teal-500/50',
    'cyan': 'border-cyan-500/30 hover:border-cyan-500/50',
    'sky': 'border-sky-500/30 hover:border-sky-500/50',
    'amber': 'border-amber-500/30 hover:border-amber-500/50',
    'orange': 'border-orange-500/30 hover:border-orange-500/50',
    'rose': 'border-rose-500/30 hover:border-rose-500/50',
    'violet': 'border-violet-500/30 hover:border-violet-500/50',
  }

  const moduleBgColors: Record<string, string> = {
    'emerald': 'from-emerald-500/5 to-transparent',
    'teal': 'from-teal-500/5 to-transparent',
    'cyan': 'from-cyan-500/5 to-transparent',
    'sky': 'from-sky-500/5 to-transparent',
    'amber': 'from-amber-500/5 to-transparent',
    'orange': 'from-orange-500/5 to-transparent',
    'rose': 'from-rose-500/5 to-transparent',
    'violet': 'from-violet-500/5 to-transparent',
  }

  const getRatingColor = (rating: number) => {
    if (rating <= 2) return 'text-red-500'
    if (rating === 3) return 'text-amber-500'
    return 'text-emerald-500'
  }

  const getQuizScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 dark:text-emerald-400'
    if (score >= 60) return 'text-amber-600 dark:text-amber-400'
    return 'text-red-600 dark:text-red-400'
  }

  // Get bookmarked topics with full data
  const bookmarkedTopics = useMemo(() => {
    return bookmarks
      .map((id) => {
        const topic = topics[id]
        if (!topic) return null
        const mod = modules.find((m) => m.id === topic.moduleId)
        return {
          id,
          topic,
          module: mod,
          rating: topicRatings[id] || 0,
          isCompleted: completedTopics.has(id),
          quizScore: quizScores[id],
          lastVisited: recentTopicTimestamps[id] || 0,
        }
      })
      .filter(Boolean) as Array<{
      id: TopicId
      topic: (typeof topics)[TopicId]
      module: (typeof modules)[0] | undefined
      rating: number
      isCompleted: boolean
      quizScore: number | undefined
      lastVisited: number
    }>
  }, [bookmarks, topicRatings, completedTopics, quizScores, recentTopicTimestamps])

  // Filter by module
  const filtered = useMemo(() => {
    if (!filterModule) return bookmarkedTopics
    return bookmarkedTopics.filter((b) => b.topic.moduleId === filterModule)
  }, [bookmarkedTopics, filterModule])

  // Sort
  const sorted = useMemo(() => {
    const items = [...filtered]
    switch (sortBy) {
      case 'recent':
        return items.sort((a, b) => b.lastVisited - a.lastVisited)
      case 'module':
        return items.sort((a, b) => a.topic.moduleTitle.localeCompare(b.topic.moduleTitle))
      case 'rating':
        return items.sort((a, b) => b.rating - a.rating)
      case 'completion':
        return items.sort((a, b) => (b.isCompleted ? 1 : 0) - (a.isCompleted ? 1 : 0))
      default:
        return items
    }
  }, [filtered, sortBy])

  // Modules that have bookmarked topics
  const activeModules = useMemo(() => {
    const moduleIds = new Set(bookmarkedTopics.map((b) => b.topic.moduleId))
    return modules.filter((m) => moduleIds.has(m.id))
  }, [bookmarkedTopics])

  if (bookmarks.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-2 mb-5">
          <div className="h-7 w-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <Bookmark className="h-3.5 w-3.5 text-amber-500" />
          </div>
          <h2 className="text-lg font-semibold">Bookmarked Topics</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-dashed">
            <CardContent className="py-12 flex flex-col items-center text-center">
              <div className="h-16 w-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
                <Bookmark className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <h3 className="text-sm font-semibold mb-1">No Bookmarked Topics</h3>
              <p className="text-xs text-muted-foreground max-w-xs">
                Bookmark topics while learning to quickly access them later. Click the bookmark icon in any topic to save it here.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <Bookmark className="h-3.5 w-3.5 text-amber-500" />
          </div>
          <h2 className="text-lg font-semibold">Bookmarked Topics</h2>
          <Badge variant="outline" className="text-[10px]">{bookmarks.length}</Badge>
        </div>

        <div className="flex items-center gap-2">
          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-8 pl-7 pr-3 rounded-md border bg-background text-xs appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="recent">Recent</option>
              <option value="module">Module</option>
              <option value="rating">Rating</option>
              <option value="completion">Completion</option>
            </select>
            <ArrowUpDown className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
          </div>

          {/* Remove All */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 text-xs text-destructive hover:text-destructive gap-1">
                <Trash2 className="h-3 w-3" />
                <span className="hidden sm:inline">Remove All</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remove All Bookmarks?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will remove all {bookmarks.length} bookmarked topics. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    bookmarks.forEach((id) => {
                      if (useAppStore.getState().bookmarks.includes(id)) {
                        toggleBookmark(id)
                      }
                    })
                  }}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Remove All
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Module Filter Buttons */}
      {activeModules.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setFilterModule(null)}
            className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-[10px] font-medium border transition-colors ${
              filterModule === null
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-muted/50 text-muted-foreground border-border hover:bg-muted'
            }`}
          >
            All
          </button>
          {activeModules.map((mod) => (
            <button
              key={mod.id}
              onClick={() => setFilterModule(filterModule === mod.id ? null : mod.id)}
              className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-[10px] font-medium border transition-colors ${
                filterModule === mod.id
                  ? `bg-${mod.color}-500 text-white border-${mod.color}-500`
                  : 'bg-muted/50 text-muted-foreground border-border hover:bg-muted'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${moduleColors[mod.color] || 'bg-muted'}`} />
              <span className="hidden sm:inline truncate max-w-[120px]">{mod.title.split(' ').slice(-1)[0]}</span>
              <span className="sm:hidden">{mod.id.replace('module-', 'M')}</span>
            </button>
          ))}
        </div>
      )}

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <AnimatePresence mode="popLayout">
          {sorted.map((item, idx) => {
            const modColor = item.module?.color || 'emerald'
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.03 }}
              >
                <Card className={`group relative overflow-hidden border ${moduleBorderColors[modColor] || ''} hover:shadow-md transition-all`}>
                  {/* Module color accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${moduleColors[modColor] ? `from-${modColor}-500 to-${modColor}-400` : 'from-primary to-primary/80'}`} style={{ background: `linear-gradient(to right, var(--color-${modColor}-500, currentColor), var(--color-${modColor}-400, currentColor))` }} />
                  <div className={`absolute inset-0 bg-gradient-to-br ${moduleBgColors[modColor] || ''} opacity-50`} />

                  <CardContent className="relative p-4">
                    {/* Module badge */}
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className={`h-2 w-2 rounded-full ${moduleColors[modColor] || 'bg-muted'}`} />
                      <span className="text-[10px] text-muted-foreground truncate">{item.topic.moduleTitle}</span>
                    </div>

                    {/* Title and remove button */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3
                        className="text-sm font-semibold leading-tight cursor-pointer hover:text-primary transition-colors line-clamp-2"
                        onClick={() => setCurrentTopic(item.id)}
                      >
                        {item.topic.title}
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={() => toggleBookmark(item.id)}
                        title="Remove bookmark"
                      >
                        <BookmarkX className="h-3.5 w-3.5" />
                      </Button>
                    </div>

                    {/* Status badges */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* Completion */}
                      {item.isCompleted ? (
                        <Badge variant="outline" className="text-[9px] text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                          <CheckCircle2 className="h-2.5 w-2.5 mr-0.5" /> Done
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[9px] text-muted-foreground">
                          <BookOpen className="h-2.5 w-2.5 mr-0.5" /> In Progress
                        </Badge>
                      )}

                      {/* Rating */}
                      {item.rating > 0 && (
                        <Badge variant="outline" className={`text-[9px] ${getRatingColor(item.rating)}`}>
                          <Star className="h-2.5 w-2.5 mr-0.5" fill="currentColor" /> {item.rating}/5
                        </Badge>
                      )}

                      {/* Quiz Score */}
                      {item.quizScore !== undefined && (
                        <Badge variant="outline" className={`text-[9px] ${getQuizScoreColor(item.quizScore)}`}>
                          <BarChart3 className="h-2.5 w-2.5 mr-0.5" /> {item.quizScore}%
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {sorted.length === 0 && filterModule && (
        <div className="text-center py-8">
          <LayoutGrid className="h-8 w-8 text-muted-foreground/20 mx-auto mb-2" />
          <p className="text-xs text-muted-foreground">No bookmarked topics in this module</p>
          <Button
            variant="ghost"
            size="sm"
            className="mt-2 text-xs"
            onClick={() => setFilterModule(null)}
          >
            Clear filter
          </Button>
        </div>
      )}
    </section>
  )
}
