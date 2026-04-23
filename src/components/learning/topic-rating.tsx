'use client'

import { useAppStore, topics, modules, TopicId } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, BarChart3, TrendingUp } from 'lucide-react'
import { useState } from 'react'

// Inline star rating for topic viewer header
export function TopicRating({ topicId, compact = false }: { topicId: string; compact?: boolean }) {
  const { topicRatings, setTopicRating } = useAppStore()
  const currentRating = topicRatings[topicId] || 0
  const [hoverRating, setHoverRating] = useState(0)

  const displayRating = hoverRating || currentRating

  const getColor = (rating: number) => {
    if (rating <= 2) return 'text-red-500'
    if (rating === 3) return 'text-amber-500'
    return 'text-emerald-500'
  }

  const getLabel = (rating: number) => {
    if (rating === 0) return 'Not rated'
    if (rating <= 2) return 'Needs review'
    if (rating === 3) return 'Moderate'
    return 'Confident'
  }

  if (compact) {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            type="button"
            className="relative p-0"
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => setTopicRating(topicId, star === currentRating ? 0 : star)}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Rate ${star} stars`}
          >
            <Star
              className={`h-3.5 w-3.5 transition-colors duration-200 ${
                star <= displayRating
                  ? getColor(displayRating)
                  : 'text-muted-foreground/30'
              }`}
              fill={star <= displayRating ? 'currentColor' : 'none'}
            />
          </motion.button>
        ))}
        {currentRating > 0 && (
          <span className={`text-[9px] font-medium ml-1 ${getColor(currentRating)}`}>
            {getLabel(currentRating)}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground font-medium">How well do you understand this topic?</p>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            type="button"
            className="relative p-0"
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => setTopicRating(topicId, star === currentRating ? 0 : star)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            aria-label={`Rate ${star} stars`}
          >
            <motion.div
              initial={false}
              animate={{
                scale: star <= displayRating ? 1 : 0.9,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <Star
                className={`h-6 w-6 transition-colors duration-200 ${
                  star <= displayRating
                    ? getColor(displayRating)
                    : 'text-muted-foreground/25'
                }`}
                fill={star <= displayRating ? 'currentColor' : 'none'}
              />
            </motion.div>
          </motion.button>
        ))}
        <AnimatePresence mode="wait">
          {currentRating > 0 && (
            <motion.span
              key={currentRating}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 5 }}
              className={`text-xs font-semibold ml-2 ${getColor(currentRating)}`}
            >
              {getLabel(currentRating)}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// Summary card for landing page
export function TopicRatingSummary() {
  const { topicRatings, completedTopics, quizScores } = useAppStore()

  const ratedEntries = Object.entries(topicRatings).filter(([, r]) => r > 0)
  const totalRated = ratedEntries.length
  const avgRating = totalRated > 0
    ? ratedEntries.reduce((sum, [, r]) => sum + r, 0) / totalRated
    : 0

  const needsReview = ratedEntries.filter(([, r]) => r <= 2).length
  const moderate = ratedEntries.filter(([, r]) => r === 3).length
  const confident = ratedEntries.filter(([, r]) => r >= 4).length

  const getColor = (rating: number) => {
    if (rating <= 2) return 'text-red-500'
    if (rating === 3) return 'text-amber-500'
    return 'text-emerald-500'
  }

  const getBgColor = (rating: number) => {
    if (rating <= 2) return 'bg-red-500/10 border-red-500/20'
    if (rating === 3) return 'bg-amber-500/10 border-amber-500/20'
    return 'bg-emerald-500/10 border-emerald-500/20'
  }

  // Find weakest and strongest topics
  const weakestTopic = ratedEntries.length > 0
    ? ratedEntries.reduce((min, [id, r]) => r < min[1] ? [id, r] : min, ratedEntries[0])
    : null
  const strongestTopic = ratedEntries.length > 0
    ? ratedEntries.reduce((max, [id, r]) => r > max[1] ? [id, r] : max, ratedEntries[0])
    : null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
          <BarChart3 className="h-3.5 w-3.5 text-amber-500" />
        </div>
        <h2 className="text-lg font-semibold">Topic Confidence</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Average Rating Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
        >
          <Card className="h-full">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="relative w-20 h-20 mb-3">
                <svg viewBox="0 0 80 80" className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="currentColor" strokeWidth="5" className="text-muted/20" />
                  <motion.circle
                    cx="40" cy="40" r="32" fill="none"
                    stroke={avgRating <= 2 ? '#ef4444' : avgRating === 3 ? '#f59e0b' : '#10b981'}
                    strokeWidth="5" strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 32}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 32 * (1 - avgRating / 5) }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-xl font-bold ${totalRated > 0 ? getColor(avgRating) : 'text-muted-foreground'}`}>
                    {totalRated > 0 ? avgRating.toFixed(1) : '—'}
                  </span>
                  <span className="text-[8px] text-muted-foreground">/ 5</span>
                </div>
              </div>
              <p className="text-sm font-semibold">Average Confidence</p>
              <p className="text-[10px] text-muted-foreground">{totalRated} of 25 topics rated</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Rating Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
        >
          <Card className="h-full">
            <CardContent className="p-4">
              <p className="text-sm font-semibold mb-3">Rating Breakdown</p>
              <div className="space-y-2.5">
                {[
                  { label: 'Needs Review', count: needsReview, color: 'bg-red-500', textColor: 'text-red-600 dark:text-red-400' },
                  { label: 'Moderate', count: moderate, color: 'bg-amber-500', textColor: 'text-amber-600 dark:text-amber-400' },
                  { label: 'Confident', count: confident, color: 'bg-emerald-500', textColor: 'text-emerald-600 dark:text-emerald-400' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`h-2.5 w-2.5 rounded-full ${item.color} shrink-0`} />
                    <span className="text-xs text-muted-foreground flex-1">{item.label}</span>
                    <span className={`text-sm font-bold ${item.textColor}`}>{item.count}</span>
                  </div>
                ))}
              </div>
              {totalRated === 0 && (
                <p className="text-[10px] text-muted-foreground mt-3 text-center">
                  Rate topics in the topic viewer to see your breakdown
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Weakest Topic */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
        >
          <Card className="h-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
                <p className="text-sm font-semibold">Needs Attention</p>
              </div>
              {weakestTopic ? (
                <div className={`rounded-lg border p-3 ${getBgColor(weakestTopic[1])}`}>
                  <p className="text-sm font-medium truncate">
                    {(topics as Record<string, { title: string }>)[weakestTopic[0]]?.title || weakestTopic[0]}
                  </p>
                  <div className="flex items-center gap-0.5 mt-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${star <= weakestTopic[1] ? getColor(weakestTopic[1]) : 'text-muted-foreground/30'}`}
                        fill={star <= weakestTopic[1] ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <p className={`text-[10px] font-medium mt-1 ${getColor(weakestTopic[1])}`}>
                    {weakestTopic[1] <= 2 ? 'Needs review' : 'Moderate'}
                  </p>
                </div>
              ) : (
                <div className="text-center py-4">
                  <Star className="h-8 w-8 text-muted-foreground/20 mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">No ratings yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Strongest Topic */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
        >
          <Card className="h-full">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <p className="text-sm font-semibold">Strongest Topic</p>
              </div>
              {strongestTopic ? (
                <div className={`rounded-lg border p-3 ${getBgColor(strongestTopic[1])}`}>
                  <p className="text-sm font-medium truncate">
                    {(topics as Record<string, { title: string }>)[strongestTopic[0]]?.title || strongestTopic[0]}
                  </p>
                  <div className="flex items-center gap-0.5 mt-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3 w-3 ${star <= strongestTopic[1] ? getColor(strongestTopic[1]) : 'text-muted-foreground/30'}`}
                        fill={star <= strongestTopic[1] ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <p className={`text-[10px] font-medium mt-1 ${getColor(strongestTopic[1])}`}>
                    {strongestTopic[1] >= 4 ? 'Confident' : 'Moderate'}
                  </p>
                </div>
              ) : (
                <div className="text-center py-4">
                  <Star className="h-8 w-8 text-muted-foreground/20 mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">No ratings yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
