'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ChevronLeft, ChevronRight, Shuffle, RotateCcw,
  CheckCircle2, XCircle, Layers, Hand, PartyPopper
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FlashcardTerm {
  term: string
  definition: string
}

interface FlashcardDeckProps {
  keyTerms: FlashcardTerm[]
  topicId: string
}

export function FlashcardDeck({ keyTerms, topicId }: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [shuffledIndices, setShuffledIndices] = useState<number[]>(
    () => keyTerms.map((_, i) => i)
  )
  const [knownCards, setKnownCards] = useState<Set<number>>(() => {
    if (typeof window === 'undefined') return new Set()
    try {
      const saved = localStorage.getItem(`flashcard-state-${topicId}`)
      if (saved) {
        const parsed = JSON.parse(saved) as { knownCards: number[] }
        return new Set(parsed.knownCards)
      }
    } catch { /* ignore */ }
    return new Set()
  })
  const [unknownCards, setUnknownCards] = useState<Set<number>>(() => {
    if (typeof window === 'undefined') return new Set()
    try {
      const saved = localStorage.getItem(`flashcard-state-${topicId}`)
      if (saved) {
        const parsed = JSON.parse(saved) as { unknownCards: number[] }
        return new Set(parsed.unknownCards)
      }
    } catch { /* ignore */ }
    return new Set()
  })
  const [showCelebration, setShowCelebration] = useState(false)

  const totalCards = keyTerms.length
  const knownCount = knownCards.size
  const unknownCount = unknownCards.size
  const reviewedCount = knownCount + unknownCount

  // Persist flashcard state per topic
  const storageKey = `flashcard-state-${topicId}`

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          knownCards: Array.from(knownCards),
          unknownCards: Array.from(unknownCards),
        })
      )
    } catch {
      // ignore
    }
  }, [knownCards, unknownCards, storageKey])

  // Show celebration when all cards reviewed
  useEffect(() => {
    if (reviewedCount === totalCards && totalCards > 0 && !showCelebration) {
      setShowCelebration(true)
      const timer = setTimeout(() => setShowCelebration(false), 4000)
      return () => clearTimeout(timer)
    }
  }, [reviewedCount, totalCards, showCelebration])

  const currentCardIndex = shuffledIndices[currentIndex]
  const currentCard = keyTerms[currentCardIndex]

  const goNext = useCallback(() => {
    if (currentIndex < totalCards - 1 && !isAnimating) {
      setIsFlipped(false)
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1)
        setIsAnimating(false)
      }, 200)
    }
  }, [currentIndex, totalCards, isAnimating])

  const goPrev = useCallback(() => {
    if (currentIndex > 0 && !isAnimating) {
      setIsFlipped(false)
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentIndex(prev => prev - 1)
        setIsAnimating(false)
      }, 200)
    }
  }, [currentIndex, isAnimating])

  const flipCard = useCallback(() => {
    if (!isAnimating) {
      setIsFlipped(prev => !prev)
    }
  }, [isAnimating])

  const shuffle = useCallback(() => {
    const newIndices = keyTerms.map((_, i) => i)
    // Fisher-Yates shuffle
    for (let i = newIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[newIndices[i], newIndices[j]] = [newIndices[j], newIndices[i]]
    }
    setShuffledIndices(newIndices)
    setCurrentIndex(0)
    setIsFlipped(false)
  }, [keyTerms])

  const resetDeck = useCallback(() => {
    setShuffledIndices(keyTerms.map((_, i) => i))
    setCurrentIndex(0)
    setIsFlipped(false)
    setKnownCards(new Set())
    setUnknownCards(new Set())
    setShowCelebration(false)
    try {
      localStorage.removeItem(storageKey)
    } catch {
      // ignore
    }
  }, [keyTerms, storageKey])

  const markKnown = useCallback(() => {
    setKnownCards(prev => new Set([...prev, currentCardIndex]))
    setUnknownCards(prev => {
      const next = new Set(prev)
      next.delete(currentCardIndex)
      return next
    })
    // Auto-advance
    if (currentIndex < totalCards - 1) {
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1)
        setIsFlipped(false)
      }, 400)
    }
  }, [currentCardIndex, currentIndex, totalCards])

  const markUnknown = useCallback(() => {
    setUnknownCards(prev => new Set([...prev, currentCardIndex]))
    setKnownCards(prev => {
      const next = new Set(prev)
      next.delete(currentCardIndex)
      return next
    })
    // Auto-advance
    if (currentIndex < totalCards - 1) {
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1)
        setIsFlipped(false)
      }, 400)
    }
  }, [currentCardIndex, currentIndex, totalCards])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          goPrev()
          break
        case 'ArrowRight':
          e.preventDefault()
          goNext()
          break
        case ' ':
          e.preventDefault()
          flipCard()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev, flipCard])

  const cardStatus = useMemo(() => {
    if (knownCards.has(currentCardIndex)) return 'known'
    if (unknownCards.has(currentCardIndex)) return 'unknown'
    return 'unmarked'
  }, [currentCardIndex, knownCards, unknownCards])

  const progressPct = totalCards > 0 ? (reviewedCount / totalCards) * 100 : 0

  // Animated counter for current index
  const [displayIndex, setDisplayIndex] = useState(currentIndex + 1)
  useEffect(() => {
    setDisplayIndex(currentIndex + 1)
  }, [currentIndex])

  // Card stack depth - show remaining cards behind
  const stackDepth = Math.min(totalCards - currentIndex - 1, 3)

  return (
    <div className="space-y-6">
      {/* Stats bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Flashcard Revision</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[10px] gap-1 border-emerald-300 dark:border-emerald-700">
            <CheckCircle2 className="h-3 w-3 text-emerald-500" /> {knownCount} Known
          </Badge>
          <Badge variant="outline" className="text-[10px] gap-1 border-red-300 dark:border-red-700">
            <XCircle className="h-3 w-3 text-red-500" /> {unknownCount} Unknown
          </Badge>
        </div>
      </div>

      {/* Enhanced Progress bar with card count */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5">
            {/* Card count indicator pill */}
            <span className="inline-flex items-center gap-1 bg-primary/10 text-primary rounded-full px-2 py-0.5 font-semibold text-[11px]">
              <motion.span
                key={displayIndex}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="inline-block font-bold"
              >
                {displayIndex}
              </motion.span>
              <span className="text-primary/60">/</span>
              <span className="text-primary/60">{totalCards}</span>
            </span>
            <span className="text-muted-foreground text-[10px]">cards</span>
          </span>
          <span className="text-muted-foreground">
            <motion.span
              key={reviewedCount}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="inline-block font-semibold text-emerald-500"
            >
              {reviewedCount}
            </motion.span>
            /{totalCards} reviewed ({Math.round(progressPct)}%)
          </span>
        </div>
        <div className="relative h-2.5 rounded-full bg-muted overflow-hidden">
          {/* Known progress (green) */}
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
            initial={{ width: 0 }}
            animate={{ width: `${totalCards > 0 ? (knownCount / totalCards) * 100 : 0}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          {/* Unknown progress (red) after known */}
          <motion.div
            className="absolute inset-y-0 rounded-full bg-gradient-to-r from-red-400 to-red-500"
            initial={{ width: 0, left: 0 }}
            animate={{
              width: `${totalCards > 0 ? (unknownCount / totalCards) * 100 : 0}%`,
              left: `${totalCards > 0 ? (knownCount / totalCards) * 100 : 0}%`,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          {/* Shimmer effect on progress */}
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ width: 0, x: '-100%' }}
            animate={{ width: '40%', x: ['0%', '260%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        {/* Legend for dual-color progress */}
        <div className="flex items-center gap-3 text-[9px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Known ({knownCount})
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
            Unknown ({unknownCount})
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-muted-foreground/30" />
            Remaining ({totalCards - knownCount - unknownCount})
          </span>
        </div>
      </div>

      {/* Flashcard with 3D flip using CSS perspective + card stack depth */}
      <div className="flex justify-center">
        <div
          className="w-full max-w-lg cursor-pointer relative"
          style={{ perspective: '1200px' }}
          onClick={flipCard}
        >
          {/* Card stack depth layers behind */}
          {Array.from({ length: stackDepth }).map((_, i) => (
            <motion.div
              key={`stack-${currentIndex}-${i}`}
              className="absolute inset-0 rounded-2xl"
              style={{
                transform: `translateY(${(i + 1) * 4}px) scale(${1 - (i + 1) * 0.015})`,
                zIndex: -i - 1,
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 0.12 - i * 0.03,
                boxShadow: `0 ${4 + i * 2}px ${8 + i * 4}px rgba(0,0,0,${0.05 + i * 0.02})`,
              }}
            >
              <div className={`w-full h-full rounded-2xl border ${
                cardStatus === 'known'
                  ? 'border-emerald-300/30 bg-emerald-100/20 dark:border-emerald-700/20 dark:bg-emerald-900/10'
                  : cardStatus === 'unknown'
                  ? 'border-red-300/30 bg-red-100/20 dark:border-red-700/20 dark:bg-red-900/10'
                  : 'border-border/30 bg-muted/20'
              }`} />
            </motion.div>
          ))}

          {/* Main card with 3D flip */}
          <motion.div
            className="relative w-full"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 25,
              mass: 0.8,
            }}
          >
            {/* Dynamic shadow during flip */}
            <motion.div
              className="absolute -inset-2 rounded-3xl pointer-events-none"
              animate={{
                boxShadow: isFlipped
                  ? '0 20px 60px -10px rgba(0,0,0,0.25), 0 0 40px 8px rgba(16,185,129,0.12)'
                  : '0 10px 30px -5px rgba(0,0,0,0.12), 0 0 0px 0px rgba(16,185,129,0)',
                scale: isFlipped ? 1.02 : 1,
              }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            />

            {/* Glow effect during flip */}
            <motion.div
              className="absolute -inset-4 rounded-3xl pointer-events-none"
              animate={{
                boxShadow: isFlipped
                  ? '0 0 50px 12px rgba(16, 185, 129, 0.2), 0 0 100px 20px rgba(6, 182, 212, 0.1), 0 0 20px 4px rgba(139, 92, 246, 0.1)'
                  : '0 0 0px 0px rgba(16, 185, 129, 0), 0 0 0px 0px rgba(6, 182, 212, 0)',
              }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            />

            {/* FRONT FACE */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ backfaceVisibility: 'hidden' }}
            >
              {/* Gradient border wrapper */}
              <div className={`absolute -inset-[2px] rounded-2xl bg-gradient-to-br ${
                cardStatus === 'known'
                  ? 'from-emerald-400 via-emerald-500 to-teal-500'
                  : cardStatus === 'unknown'
                  ? 'from-red-400 via-red-500 to-rose-500'
                  : 'from-primary/60 via-violet-500/60 to-cyan-500/60'
              } opacity-70`} />

              {/* Gradient background for front */}
              <div className={`relative rounded-2xl p-6 sm:p-8 min-h-[240px] flex flex-col items-center justify-center text-center ${
                cardStatus === 'known'
                  ? 'bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-950/40 dark:via-card dark:to-teal-950/40'
                  : cardStatus === 'unknown'
                  ? 'bg-gradient-to-br from-red-50 via-white to-rose-50 dark:from-red-950/40 dark:via-card dark:to-rose-950/40'
                  : 'bg-gradient-to-br from-violet-50/30 via-card to-cyan-50/30 dark:from-violet-950/20 dark:via-card dark:to-cyan-950/20'
              }`}>
                {/* Decorative corner dots */}
                <div className="absolute top-3 right-3 opacity-10">
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <circle cx="4" cy="4" r="2" fill="currentColor" />
                    <circle cx="12" cy="4" r="2" fill="currentColor" />
                    <circle cx="20" cy="4" r="2" fill="currentColor" />
                    <circle cx="4" cy="12" r="2" fill="currentColor" />
                    <circle cx="12" cy="12" r="2" fill="currentColor" />
                    <circle cx="20" cy="12" r="2" fill="currentColor" />
                  </svg>
                </div>

                {/* Status indicator */}
                <div className="absolute top-3 right-10">
                  {cardStatus === 'known' && (
                    <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 text-[10px]">
                      <CheckCircle2 className="h-3 w-3 mr-1" /> Known
                    </Badge>
                  )}
                  {cardStatus === 'unknown' && (
                    <Badge className="bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20 text-[10px]">
                      <XCircle className="h-3 w-3 mr-1" /> Unknown
                    </Badge>
                  )}
                </div>

                {/* Card number with pill-shaped background */}
                <div className="absolute top-3 left-3">
                  <div className="inline-flex items-center gap-0.5 bg-gradient-to-r from-primary/15 to-primary/5 rounded-full px-2.5 py-1 border border-primary/10">
                    <motion.span
                      key={displayIndex}
                      initial={{ y: -8, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      className="text-[11px] font-bold text-primary font-mono"
                    >
                      {displayIndex}
                    </motion.span>
                    <span className="text-[10px] text-primary/50 font-mono">/</span>
                    <span className="text-[10px] text-primary/50 font-mono">{totalCards}</span>
                  </div>
                </div>

                {/* Flip hint pulse for unflipped cards */}
                {!isFlipped && cardStatus === 'unmarked' && (
                  <motion.div
                    className="absolute bottom-3 right-3 text-[9px] text-muted-foreground/50 flex items-center gap-1"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <motion.span
                      animate={{ rotateY: [0, 180, 360] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-block"
                    >
                      ↻
                    </motion.span>
                    tap to flip
                  </motion.div>
                )}

                {/* Question side content */}
                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                    Term
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold leading-tight">
                    {currentCard.term}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2">
                    Click or press Space to reveal definition
                  </p>
                </div>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              {/* Gradient border wrapper */}
              <div className={`absolute -inset-[2px] rounded-2xl bg-gradient-to-br ${
                cardStatus === 'known'
                  ? 'from-emerald-400 via-teal-500 to-cyan-500'
                  : cardStatus === 'unknown'
                  ? 'from-red-400 via-rose-500 to-orange-500'
                  : 'from-teal-400 via-cyan-500 to-violet-500'
              } opacity-70`} />

              {/* Gradient background for back */}
              <div className={`relative rounded-2xl p-6 sm:p-8 min-h-[240px] flex flex-col items-center justify-center text-center ${
                cardStatus === 'known'
                  ? 'bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50 dark:from-teal-950/40 dark:via-emerald-950/30 dark:to-cyan-950/40'
                  : cardStatus === 'unknown'
                  ? 'bg-gradient-to-br from-rose-50 via-red-50 to-orange-50 dark:from-rose-950/40 dark:via-red-950/30 dark:to-orange-950/40'
                  : 'bg-gradient-to-br from-cyan-50/30 via-card to-violet-50/30 dark:from-cyan-950/20 dark:via-card dark:to-violet-950/20'
              }`}>
                {/* Card number on back */}
                <div className="absolute top-3 left-3">
                  <div className="inline-flex items-center gap-0.5 bg-gradient-to-r from-primary/15 to-primary/5 rounded-full px-2.5 py-1 border border-primary/10">
                    <motion.span
                      key={displayIndex}
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      className="text-[11px] font-bold text-primary font-mono"
                    >
                      {displayIndex}
                    </motion.span>
                    <span className="text-[10px] text-primary/50 font-mono">/</span>
                    <span className="text-[10px] text-primary/50 font-mono">{totalCards}</span>
                  </div>
                </div>

                {/* Answer side content */}
                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-wider text-primary font-medium">
                    Definition
                  </div>
                  <h4 className="text-sm font-semibold text-foreground/80 mb-1">
                    {currentCard.term}
                  </h4>
                  <p className="text-base sm:text-lg leading-relaxed">
                    {currentCard.definition}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col items-center gap-4">
        {/* Known / Unknown buttons with enhanced gradient backgrounds */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); markUnknown() }}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              cardStatus === 'unknown'
                ? 'bg-gradient-to-r from-red-500 via-rose-500 to-red-600 text-white shadow-lg shadow-red-500/30 ring-2 ring-red-400/50'
                : 'bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-950/60 dark:to-rose-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 hover:from-red-100 hover:to-rose-100 dark:hover:from-red-900/60 dark:hover:to-rose-900/60 hover:shadow-md hover:shadow-red-500/10'
            }`}
          >
            <XCircle className="h-4 w-4" />
            Don&apos;t Know
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); markKnown() }}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              cardStatus === 'known'
                ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30 ring-2 ring-emerald-400/50'
                : 'bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/60 dark:to-teal-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:from-emerald-100 hover:to-teal-100 dark:hover:from-emerald-900/60 dark:hover:to-teal-900/60 hover:shadow-md hover:shadow-emerald-500/10'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            Know It
          </motion.button>
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => { e.stopPropagation(); goPrev() }}
            disabled={currentIndex === 0}
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => { e.stopPropagation(); shuffle() }}
            className="gap-1"
          >
            <Shuffle className="h-4 w-4" /> Shuffle
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => { e.stopPropagation(); resetDeck() }}
            className="gap-1"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => { e.stopPropagation(); goNext() }}
            disabled={currentIndex === totalCards - 1}
            className="gap-1"
          >
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Keyboard hints + swipe hint */}
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground flex-wrap justify-center">
          <span className="flex items-center gap-1">
            <kbd className="inline-flex h-5 items-center rounded border bg-muted px-1.5 font-mono text-[9px] font-medium">←</kbd>
            <kbd className="inline-flex h-5 items-center rounded border bg-muted px-1.5 font-mono text-[9px] font-medium">→</kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="inline-flex h-5 items-center rounded border bg-muted px-1.5 font-mono text-[9px] font-medium">Space</kbd>
            Flip
          </span>
          {/* Mobile swipe hint */}
          <span className="flex items-center gap-1 md:hidden">
            <motion.span
              animate={{ x: [0, 6, -6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            >
              <Hand className="h-3.5 w-3.5" />
            </motion.span>
            Swipe to navigate
          </span>
        </div>
      </div>

      {/* Card overview dots */}
      <div className="flex items-center justify-center gap-1.5 flex-wrap">
        {shuffledIndices.map((cardIdx, displayIdx) => {
          const isKnown = knownCards.has(cardIdx)
          const isUnknown = unknownCards.has(cardIdx)
          const isCurrent = displayIdx === currentIndex

          return (
            <motion.button
              key={displayIdx}
              onClick={(e) => {
                e.stopPropagation()
                setCurrentIndex(displayIdx)
                setIsFlipped(false)
              }}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                isCurrent ? 'ring-2 ring-primary ring-offset-1 ring-offset-background scale-125' : ''
              } ${
                isKnown
                  ? 'bg-emerald-500'
                  : isUnknown
                  ? 'bg-red-500'
                  : isCurrent
                  ? 'bg-primary'
                  : 'bg-muted-foreground/30'
              }`}
              aria-label={`Go to card ${displayIdx + 1}: ${keyTerms[cardIdx].term}`}
            />
          )
        })}
      </div>

      {/* Session complete celebration */}
      <AnimatePresence>
        {showCelebration && reviewedCount === totalCards && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950/30 dark:via-teal-950/30 dark:to-cyan-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 text-center overflow-hidden"
          >
            {/* Animated confetti dots */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{
                  left: `${8 + i * 8}%`,
                  backgroundColor: ['#10b981', '#06b6d4', '#8b5cf6', '#f59e0b', '#ef4444'][i % 5],
                }}
                initial={{ y: -10, opacity: 0 }}
                animate={{
                  y: [0, 40, 80],
                  opacity: [0, 1, 0],
                  x: [0, (i % 2 === 0 ? 10 : -10)],
                }}
                transition={{
                  duration: 2.5,
                  delay: i * 0.1,
                  repeat: Infinity,
                  repeatDelay: 1,
                  ease: 'easeOut',
                }}
              />
            ))}
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                className="inline-block mb-2"
              >
                <PartyPopper className="h-6 w-6 text-emerald-500 mx-auto" />
              </motion.div>
              <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                All Cards Reviewed!
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                {knownCount} known · {unknownCount} to review · {Math.round((knownCount / totalCards) * 100)}% mastery
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={resetDeck}
                className="mt-3 gap-1.5 text-xs border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
              >
                <RotateCcw className="h-3 w-3" /> Start Over
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
