'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Sidebar } from '@/components/learning/sidebar'
import { TopicViewer } from '@/components/learning/topic-viewer'
import { AIChatAssistant } from '@/components/learning/ai-chat'
import { CommandPalette } from '@/components/learning/command-palette'
import { StreakIcon, StreakCard } from '@/components/learning/streak-tracker'
import { AchievementBadge } from '@/components/learning/achievement-badge'
import { RecentTopics } from '@/components/learning/recent-topics'
import { CompletionCertificate } from '@/components/learning/completion-certificate'
import { TipOfTheDay } from '@/components/learning/tip-of-the-day'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, Bot, Cpu, Move3d, Calculator, Route, Gauge, CircuitBoard, Rocket,
  Menu, X, ChevronRight, Eye, Brain, Zap, Sparkles, ArrowRight, CheckCircle2,
  GraduationCap, BarChart3, Target, Bookmark, ChevronDown,
  Code, Play, Award, TrendingUp, Search, ArrowUp, Clock, Star, Flame,
  Github, Twitter, Linkedin, Mail, ExternalLink, RotateCcw, Heart
} from 'lucide-react'
import { ProgressRing } from '@/components/learning/progress-ring'
import { ModuleOverview } from '@/components/learning/module-overview'
import { ThemeToggle } from '@/components/learning/theme-toggle'
import { KeyboardShortcutsHelp } from '@/components/learning/keyboard-shortcuts'
import { StudyRoadmap } from '@/components/learning/study-roadmap'
import { QuickReference } from '@/components/learning/quick-reference'
import { StudyTimerCard, StudyTimerWidget } from '@/components/learning/study-timer'
import { TopicCompare } from '@/components/learning/topic-compare'
import { RoboticsGlossary } from '@/components/learning/glossary'
import { PracticeProblems } from '@/components/learning/practice-problems'
import { LearningStatsDashboard, LearningStatsCard } from '@/components/learning/learning-stats'
import { DailyChallenge } from '@/components/learning/daily-challenge'
import { SpacedRepetition } from '@/components/learning/spaced-repetition'
import { RoboticsNewsFeed } from '@/components/learning/robotics-news'
import { FormulaOfTheDay } from '@/components/learning/formula-of-the-day'
import { LearningPathProgress } from '@/components/learning/learning-path-progress'
import { TopicDependencyGraph } from '@/components/learning/topic-dependency-graph'
import { KnowledgeMap } from '@/components/learning/knowledge-map'
import { RobotArmSimulator } from '@/components/learning/robot-arm-simulator'
import { StudyPlanner } from '@/components/learning/study-planner'
import { ProgressExport } from '@/components/learning/progress-export'
import { LearningTimeline } from '@/components/learning/learning-timeline'
import { Leaderboard } from '@/components/learning/leaderboard'
import { TopicRatingSummary } from '@/components/learning/topic-rating'
import { BookmarkManager } from '@/components/learning/bookmark-manager'
import { StudyHistory } from '@/components/learning/study-history'
import { LearningGoals } from '@/components/learning/learning-goals'
import { TopicExplorer } from '@/components/learning/topic-explorer'
import { StudyRooms } from '@/components/learning/study-rooms'
import { StreakCalendar } from '@/components/learning/streak-calendar'
import { DifficultyRadar } from '@/components/learning/difficulty-radar'
import { QuickQuizWidget } from '@/components/learning/quick-quiz-widget'
import { WeeklyStudyGoalCard } from '@/components/learning/weekly-study-goal'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { WelcomeBack } from '@/components/learning/welcome-back'
import { WaveDivider, ParticleDivider, CircuitDivider, LayeredDivider } from '@/components/learning/decorative-dividers'
import { SectionHeader, SectionHeaderLeft } from '@/components/learning/section-headers'

// Topic reading times in minutes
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

const moduleIcons: Record<string, React.ReactNode> = {
  'Bot': <Bot className="h-8 w-8" />,
  'Cpu': <Cpu className="h-8 w-8" />,
  'Move3d': <Move3d className="h-8 w-8" />,
  'Calculator': <Calculator className="h-8 w-8" />,
  'Route': <Route className="h-8 w-8" />,
  'Gauge': <Gauge className="h-8 w-8" />,
  'CircuitBoard': <CircuitBoard className="h-8 w-8" />,
  'Rocket': <Rocket className="h-8 w-8" />,
}

const moduleBgColors: Record<string, string> = {
  'emerald': 'from-emerald-500/10 to-emerald-500/5 hover:from-emerald-500/20 hover:to-emerald-500/10 border-emerald-500/20',
  'teal': 'from-teal-500/10 to-teal-500/5 hover:from-teal-500/20 hover:to-teal-500/10 border-teal-500/20',
  'cyan': 'from-cyan-500/10 to-cyan-500/5 hover:from-cyan-500/20 hover:to-cyan-500/10 border-cyan-500/20',
  'sky': 'from-sky-500/10 to-sky-500/5 hover:from-sky-500/20 hover:to-sky-500/10 border-sky-500/20',
  'amber': 'from-amber-500/10 to-amber-500/5 hover:from-amber-500/20 hover:to-amber-500/10 border-amber-500/20',
  'orange': 'from-orange-500/10 to-orange-500/5 hover:from-orange-500/20 hover:to-orange-500/10 border-orange-500/20',
  'rose': 'from-rose-500/10 to-rose-500/5 hover:from-rose-500/20 hover:to-rose-500/10 border-rose-500/20',
  'violet': 'from-violet-500/10 to-violet-500/5 hover:from-violet-500/20 hover:to-violet-500/10 border-violet-500/20',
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

const moduleGlowColors: Record<string, string> = {
  'emerald': 'hover:shadow-emerald-500/20',
  'teal': 'hover:shadow-teal-500/20',
  'cyan': 'hover:shadow-cyan-500/20',
  'sky': 'hover:shadow-sky-500/20',
  'amber': 'hover:shadow-amber-500/20',
  'orange': 'hover:shadow-orange-500/20',
  'rose': 'hover:shadow-rose-500/20',
  'violet': 'hover:shadow-violet-500/20',
}

// Reveal wrapper component for sections using Framer Motion whileInView
function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Typing effect subtitle that cycles through key phrases
function TypingSubtitle() {
  const phrases = ['Coordinate Systems', 'Robot Kinematics', 'Trajectory Planning', 'Embedded Systems', 'PWM & Actuators']
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stateRef = useRef({ phraseIndex: 0, charIndex: 0, isDeleting: false })

  useEffect(() => {
    const tick = () => {
      const { isDeleting, charIndex } = stateRef.current
      const currentPhrase = phrases[stateRef.current.phraseIndex]

      if (!isDeleting && charIndex < currentPhrase.length) {
        stateRef.current.charIndex++
        setDisplayText(currentPhrase.slice(0, stateRef.current.charIndex))
        timeoutRef.current = setTimeout(tick, 60)
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        stateRef.current.isDeleting = true
        timeoutRef.current = setTimeout(tick, 2000)
      } else if (isDeleting && charIndex > 0) {
        stateRef.current.charIndex--
        setDisplayText(currentPhrase.slice(0, stateRef.current.charIndex))
        timeoutRef.current = setTimeout(tick, 35)
      } else if (isDeleting && charIndex === 0) {
        stateRef.current.isDeleting = false
        stateRef.current.phraseIndex = (stateRef.current.phraseIndex + 1) % phrases.length
        setPhraseIndex(stateRef.current.phraseIndex)
        timeoutRef.current = setTimeout(tick, 50)
      }
    }

    tick()
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current) }
  }, [])

  return (
    <span className="inline-flex items-center bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500 bg-clip-text text-transparent font-semibold">
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        className="inline-block w-[2px] h-[1.1em] bg-gradient-to-b from-emerald-500 to-cyan-500 ml-0.5 align-middle"
      />
    </span>
  )
}

// Floating particles component with deterministic positions to avoid hydration mismatch
function FloatingParticles() {
  // Pre-computed particle positions (deterministic to avoid SSR/client mismatch)
  const particles = [
    { x: 12, y: 8, s: 4, d: 3.2, dl: 0.5 },
    { x: 28, y: 45, s: 6, d: 4.5, dl: 1.2 },
    { x: 55, y: 15, s: 3, d: 3.8, dl: 0.8 },
    { x: 72, y: 62, s: 5, d: 5.0, dl: 2.1 },
    { x: 88, y: 33, s: 4, d: 3.5, dl: 1.5 },
    { x: 35, y: 78, s: 7, d: 4.2, dl: 0.3 },
    { x: 60, y: 90, s: 3, d: 5.5, dl: 2.8 },
    { x: 15, y: 55, s: 5, d: 3.9, dl: 1.8 },
    { x: 80, y: 70, s: 6, d: 4.8, dl: 0.9 },
    { x: 45, y: 25, s: 4, d: 3.3, dl: 2.4 },
    { x: 92, y: 85, s: 3, d: 5.2, dl: 1.1 },
    { x: 8, y: 92, s: 5, d: 4.0, dl: 0.6 },
    { x: 38, y: 50, s: 6, d: 3.7, dl: 1.9 },
    { x: 68, y: 12, s: 4, d: 4.6, dl: 2.6 },
    { x: 22, y: 68, s: 3, d: 5.1, dl: 0.4 },
    { x: 52, y: 38, s: 7, d: 3.4, dl: 1.6 },
    { x: 78, y: 48, s: 4, d: 4.3, dl: 2.2 },
    { x: 42, y: 82, s: 5, d: 5.3, dl: 0.7 },
    { x: 85, y: 18, s: 3, d: 3.6, dl: 1.3 },
    { x: 18, y: 30, s: 6, d: 4.9, dl: 2.0 },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/20"
          style={{
            width: p.s,
            height: p.s,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            delay: p.dl,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

// Scroll to top button with enhanced styling and pulse
function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 h-11 w-11 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 transition-shadow flex items-center justify-center"
          style={{ animation: 'backToTopPulse 2s ease-in-out infinite' }}
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// Animated number counter that counts up from 0 when in view
function AnimatedCounter({ target, suffix = '', prefix = '', duration = 1.5 }: { target: number; suffix?: string; prefix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return
    const startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [hasStarted, target, duration])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

function HomePage() {
  const { setCurrentTopic, completedTopics, quizScores, bookmarks } = useAppStore()
  const [hoveredModule, setHoveredModule] = useState<string | null>(null)
  const [dialogModule, setDialogModule] = useState<typeof modules[0] | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleStartLearning = () => {
    setCurrentTopic('intro')
  }

  const totalTopics = Object.keys(topics).length
  const completedCount = completedTopics.size
  const quizPassed = Object.values(quizScores).filter(s => s >= 60).length
  const bookmarkCount = bookmarks.length
  const avgScore = Object.values(quizScores).length > 0 
    ? Math.round(Object.values(quizScores).reduce((a, b) => a + b, 0) / Object.values(quizScores).length) 
    : 0

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-sm shadow-primary/25">
              <BookOpen className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-tight">RoboLearn</h1>
              <p className="text-[10px] text-muted-foreground leading-tight">Interactive Robotics Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StreakIcon />
            <button
              onClick={() => {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: true }))
              }}
              className="flex sm:hidden h-8 w-8 items-center justify-center rounded-md border bg-muted/50 text-muted-foreground hover:bg-muted transition-colors"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            <ThemeToggle />
            <button
              onClick={() => {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: true }))
              }}
              className="hidden sm:flex items-center gap-2 h-8 px-3 rounded-md border bg-muted/50 text-xs text-muted-foreground hover:bg-muted transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search...</span>
              <kbd className="ml-2 inline-flex h-4 items-center gap-0.5 rounded border bg-background px-1 font-mono text-[9px] font-medium text-muted-foreground">
                ⌘K
              </kbd>
            </button>
            <Badge variant="outline" className="text-[10px] gap-1">
              <GraduationCap className="h-3 w-3" />
              {totalTopics} Topics
            </Badge>
            <Button size="sm" onClick={handleStartLearning} className="gap-1.5 shadow-sm shadow-primary/20 rounded-lg transition-all duration-300 hover:shadow-md hover:shadow-primary/30 relative">
              Start Learning <ArrowRight className="h-3.5 w-3.5" />
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-500 pulse-dot" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with animated gradient background */}
      <section className="relative overflow-hidden">
        {/* Animated gradient background - more vibrant */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 via-40% to-cyan-500/10" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.10) 0%, rgba(6,182,212,0.12) 25%, rgba(14,165,233,0.10) 50%, rgba(245,158,11,0.08) 75%, rgba(16,185,129,0.10) 100%)',
            backgroundSize: '400% 400%',
            animation: 'gradientShift 12s ease infinite',
          }}
        />
        {/* Subtle dot grid pattern */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />

        {/* Animated circuit board SVG pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04] dark:opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuitGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M0 30h20m20 0h20M30 0v20m0 20v20" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4,6" style={{ animation: 'circuitFlow 8s linear infinite' }} />
              <circle cx="30" cy="30" r="2" fill="currentColor" opacity="0.5" />
              <circle cx="0" cy="0" r="1.5" fill="currentColor" opacity="0.3" />
              <circle cx="60" cy="60" r="1.5" fill="currentColor" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuitGrid)" />
        </svg>

        {/* Floating particles */}
        <FloatingParticles />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 relative">
          <div className="flex flex-col lg:flex-row items-center gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left max-w-2xl"
            >
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center gap-1.5 bg-primary/10 rounded-full px-3.5 py-1.5 mb-5 border border-primary/10"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium">Interactive Learning Platform</span>
              </motion.div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-[1.1]" style={{ animation: 'textGlowPulse 4s ease-in-out infinite' }}>
                Master <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(16,185,129,0.25)]">Automation</span> &{' '}
                <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(6,182,212,0.25)]">Robotics</span>
              </h1>
              {/* Floating pill badges below heading with stagger animation */}
              <div className="flex flex-wrap items-center gap-2 mb-5 justify-center lg:justify-start">
                {[
                  { label: '25 Topics', color: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/20' },
                  { label: '8 Modules', color: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/20' },
                  { label: 'AI-Powered', color: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/20' },
                  { label: 'Interactive', color: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/20' },
                  { label: 'Free', color: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/20' },
                ].map((pill, i) => (
                  <motion.span
                    key={pill.label}
                    initial={{ opacity: 0, y: 12, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.12, duration: 0.5, type: 'spring', stiffness: 200, damping: 15 }}
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold rounded-full px-3 py-1 border backdrop-blur-sm ${pill.color}`}
                    style={{ animation: `subtleFloat ${3.5 + i * 0.4}s ease-in-out infinite`, animationDelay: `${1.2 + i * 0.2}s` }}
                  >
                    {pill.label}
                  </motion.span>
                ))}
              </div>
              <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Learn through interactive visualizations, hands-on calculators, and AI-powered quizzes. 
                From <TypingSubtitle /> — master every concept with confidence.
              </p>
              <div className="relative z-10 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Button size="lg" onClick={handleStartLearning} className="gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 rounded-lg relative">
                  <BookOpen className="h-4 w-4" /> Start Learning
                  <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 pulse-dot" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => setCurrentTopic('intro-classification')} className="gap-2 rounded-lg transition-all duration-300 hover:shadow-md">
                  <Eye className="h-4 w-4" /> Try Visualization
                </Button>
              </div>
              {/* Quick stats under CTA - glassmorphism badges */}
              <div className="flex items-center gap-3 mt-6 justify-center lg:justify-start">
                {[
                  { icon: <BookOpen className="h-3.5 w-3.5" />, label: '25 Topics', color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/20', iconColor: 'text-emerald-500' },
                  { icon: <Eye className="h-3.5 w-3.5" />, label: '12+ Visualizations', color: 'from-cyan-500/20 to-sky-500/20 border-cyan-500/20', iconColor: 'text-cyan-500' },
                  { icon: <Brain className="h-3.5 w-3.5" />, label: 'AI-Powered', color: 'from-violet-500/20 to-purple-500/20 border-violet-500/20', iconColor: 'text-violet-500' },
                  { icon: <Flame className="h-3.5 w-3.5" />, label: 'Streaks', color: 'from-amber-500/20 to-orange-500/20 border-amber-500/20', iconColor: 'text-amber-500' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
                    className={`flex items-center gap-1.5 text-xs bg-gradient-to-r ${stat.color} backdrop-blur-md border rounded-full px-3 py-1.5`}
                    style={{ animation: `subtleFloat ${3 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
                  >
                    <span className={stat.iconColor}>{stat.icon}</span>
                    <span className="text-muted-foreground font-medium">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="w-64 h-64 sm:w-80 sm:h-80 relative shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <svg viewBox="0 0 300 300" className="w-full h-full">
                {/* Grid background */}
                <defs>
                  <pattern id="heroGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1"/>
                  </pattern>
                  <linearGradient id="traceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
                <rect width="300" height="300" fill="url(#heroGrid)" />
                
                {/* Workspace circle with trace animation */}
                <circle cx="150" cy="250" r="120" fill="none" stroke="url(#traceGradient)" strokeWidth="1" opacity="0.25" strokeDasharray="6,4">
                  <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="3s" repeatCount="indefinite" />
                </circle>
                
                {/* Inner workspace boundary (min reach) */}
                <circle cx="150" cy="250" r="30" fill="none" stroke="url(#traceGradient)" strokeWidth="0.5" opacity="0.15" strokeDasharray="3,3">
                  <animate attributeName="stroke-dashoffset" from="0" to="12" dur="2s" repeatCount="indefinite" />
                </circle>
                
                {/* Traced path - arc that the end effector traces */}
                <path d="M 150 130 A 120 120 0 0 1 270 250" fill="none" stroke="url(#traceGradient)" strokeWidth="2" opacity="0.4" strokeDasharray="8,4">
                  <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="4s" repeatCount="indefinite" />
                </path>
                
                {/* Base */}
                <rect x="130" y="245" width="40" height="12" rx="4" fill="currentColor" opacity="0.2" />
                <circle cx="150" cy="250" r="8" fill="hsl(var(--primary))" opacity="0.3" />
                
                {/* Link 1 - slow rotation tracing workspace */}
                <g>
                  <animateTransform attributeName="transform" type="rotate" from="0 150 250" to="360 150 250" dur="20s" repeatCount="indefinite" />
                  <line x1="150" y1="250" x2="220" y2="150" stroke="hsl(var(--primary))" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
                  {/* Joint 2 */}
                  <circle cx="220" cy="150" r="5" fill="hsl(var(--chart-2))" />
                  {/* Link 2 */}
                  <line x1="220" y1="150" x2="170" y2="80" stroke="hsl(var(--chart-2))" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
                  {/* End effector with glow */}
                  <circle cx="170" cy="80" r="6" fill="none" stroke="url(#traceGradient)" strokeWidth="1.5" opacity="0.6">
                    <animate attributeName="r" values="6;9;6" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0.3;0.6" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="170" cy="80" r="4" fill="hsl(var(--chart-4))" />
                  {/* End effector trail dots */}
                  <circle cx="170" cy="80" r="2" fill="url(#traceGradient)" opacity="0.5">
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="1s" repeatCount="indefinite" />
                  </circle>
                </g>
                
                <circle cx="150" cy="250" r="6" fill="hsl(var(--primary))" />
                
                {/* Coordinate axes */}
                <line x1="50" y1="280" x2="120" y2="280" stroke="hsl(0 80% 60%)" strokeWidth="1.5" />
                <line x1="50" y1="280" x2="50" y2="220" stroke="hsl(140 70% 40%)" strokeWidth="1.5" />
                <text x="125" y="285" fill="hsl(0 80% 60%)" fontSize="10" fontWeight="bold">X</text>
                <text x="45" y="215" fill="hsl(140 70% 40%)" fontSize="10" fontWeight="bold">Y</text>
              </svg>
            </motion.div>
          </div>

          {/* Feature highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12 max-w-2xl mx-auto"
          >
            {[
              { icon: <Eye className="h-5 w-5" />, label: 'Interactive Visualizations', desc: 'See concepts in action' },
              { icon: <Brain className="h-5 w-5" />, label: 'Quiz System', desc: 'Test your knowledge' },
              { icon: <Calculator className="h-5 w-5" />, label: 'Calculators', desc: 'Solve numerical problems' },
              { icon: <Target className="h-5 w-5" />, label: 'Progress Tracking', desc: 'Track completion' },
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-3 rounded-xl bg-card/80 backdrop-blur-sm border hover:shadow-md transition-all duration-300">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-2">
                  {feature.icon}
                </div>
                <p className="text-xs font-semibold">{feature.label}</p>
                <p className="text-[10px] text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Learning Path Progress - mini winding path with 8 module dots */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-2 mb-2 justify-center">
              <Route className="h-3.5 w-3.5 text-primary/60" />
              <span className="text-[10px] text-muted-foreground/70 font-medium tracking-wide uppercase">Your Learning Path</span>
            </div>
            <svg viewBox="0 0 600 60" className="w-full h-auto" aria-label="Learning path progress showing 8 modules">
              {/* Winding path background */}
              <path
                d="M 20 40 C 60 10, 100 10, 140 40 C 180 70, 220 70, 260 40 C 300 10, 340 10, 380 40 C 420 70, 460 70, 500 40 C 540 10, 560 10, 580 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.1"
              />
              {/* Winding path active gradient - animate dash */}
              <path
                d="M 20 40 C 60 10, 100 10, 140 40 C 180 70, 220 70, 260 40 C 300 10, 340 10, 380 40 C 420 70, 460 70, 500 40 C 540 10, 560 10, 580 30"
                fill="none"
                stroke="url(#pathGradient)"
                strokeWidth="2.5"
                strokeDasharray="8,6"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="3s" repeatCount="indefinite" />
              </path>
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
              {/* Module dots - positioned along the winding path */}
              {[
                { x: 20, y: 40, color: '#10b981' },   // Module 1 - emerald
                { x: 95, y: 18, color: '#14b8a6' },    // Module 2 - teal
                { x: 175, y: 55, color: '#06b6d4' },   // Module 3 - cyan
                { x: 255, y: 38, color: '#0ea5e9' },   // Module 4 - sky
                { x: 335, y: 18, color: '#f59e0b' },   // Module 5 - amber
                { x: 415, y: 55, color: '#f97316' },   // Module 6 - orange
                { x: 495, y: 38, color: '#f43f5e' },   // Module 7 - rose
                { x: 575, y: 22, color: '#8b5cf6' },   // Module 8 - violet
              ].map((dot, i) => {
                const moduleTopics = modules[i]?.topics || []
                const completedInModule = moduleTopics.filter(t => completedTopics.has(t)).length
                const isComplete = completedInModule === moduleTopics.length && moduleTopics.length > 0
                const hasStarted = completedInModule > 0
                return (
                  <g key={i}>
                    {/* Outer ring for completed modules */}
                    {isComplete && (
                      <circle cx={dot.x} cy={dot.y} r="10" fill="none" stroke={dot.color} strokeWidth="1.5" opacity="0.4">
                        <animate attributeName="r" values="10;13;10" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                        <animate attributeName="opacity" values="0.4;0.15;0.4" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                      </circle>
                    )}
                    {/* Main dot */}
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r={isComplete ? 6 : hasStarted ? 5 : 4}
                      fill={isComplete ? dot.color : hasStarted ? dot.color : 'currentColor'}
                      opacity={isComplete ? 1 : hasStarted ? 0.8 : 0.25}
                      stroke={hasStarted ? dot.color : 'none'}
                      strokeWidth={hasStarted && !isComplete ? 2 : 0}
                    />
                    {/* Check mark for completed */}
                    {isComplete && (
                      <path
                        d={`M ${dot.x - 3} ${dot.y} L ${dot.x - 1} ${dot.y + 2.5} L ${dot.x + 3} ${dot.y - 2}`}
                        fill="none"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {/* Module number label */}
                    <text
                      x={dot.x}
                      y={dot.y - (isComplete ? 14 : 11)}
                      textAnchor="middle"
                      fill={isComplete ? dot.color : 'currentColor'}
                      fontSize="7"
                      fontWeight="600"
                      opacity={isComplete ? 0.8 : 0.35}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </text>
                  </g>
                )
              })}
            </svg>
          </motion.div>

          {/* Scroll indicator - enhanced with bounce + glow */}
          <div className="flex flex-col items-center gap-1 mt-6">
            <span className="text-[10px] text-muted-foreground/50 font-medium tracking-wider uppercase">Scroll to explore</span>
            <div className="scroll-indicator-bounce">
              <ChevronDown className="h-7 w-7 scroll-glow text-primary/50" />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Back Banner */}
      <WelcomeBack />

      {/* Learning Path Progress */}
      <RevealSection>
      <LearningPathProgress />
      </RevealSection>

      {/* Continue Learning Banner */}
      <AnimatePresence>
        {completedTopics.size > 0 && completedTopics.size < totalTopics && (() => {
          const recentTopicsList = useAppStore.getState().recentTopics
          const lastTopicId = recentTopicsList.length > 0 ? recentTopicsList[0] : null
          const lastTopic = lastTopicId ? topics[lastTopicId] : null
          if (!lastTopic || !lastTopicId) return null
          const parentModule = modules.find(m => m.id === lastTopic.moduleId)
          return (
            <motion.div
              key="continue-learning"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 py-0"
            >
              <div className="bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-3 my-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white shrink-0">
                  <Play className="h-5 w-5" />
                </div>
                <div className="flex-1 text-center sm:text-left min-w-0">
                  <p className="text-sm font-semibold">Continue Learning</p>
                  <p className="text-xs text-muted-foreground truncate">{lastTopic.title} {parentModule ? `• ${parentModule.title}` : ''}</p>
                </div>
                <Button
                  size="sm"
                  onClick={() => setCurrentTopic(lastTopicId)}
                  className="gap-1.5 shrink-0 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 shadow-md shadow-emerald-500/20"
                >
                  Resume <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </motion.div>
          )
        })()}
      </AnimatePresence>

      {/* Stats Banner with animated number counters */}
      <RevealSection delay={0.1}>
      <div className="relative py-5 bg-muted/30 border-y topo-lines-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              { value: 25, label: 'Topics', icon: <BookOpen className="h-4 w-4" /> },
              { value: 8, label: 'Modules', icon: <GraduationCap className="h-4 w-4" /> },
              { value: 12, label: 'Visualizations', icon: <Eye className="h-4 w-4" />, suffix: '+' },
              { value: 5, label: 'Calculators', icon: <Calculator className="h-4 w-4" /> },
              { value: 1, label: 'Chatbot', icon: <Bot className="h-4 w-4" />, prefix: 'AI' },
              { value: 8, label: 'Code Examples', icon: <Code className="h-4 w-4" /> },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-primary">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm font-bold bg-gradient-to-r from-emerald-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix || ''} prefix={stat.prefix || ''} duration={1.2 + i * 0.15} />
                  </p>
                  <p className="text-[9px] text-muted-foreground leading-none">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </RevealSection>

      {/* Tip of the Day */}
      <TipOfTheDay />

      {/* Features Section with gradient borders */}
      <RevealSection>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <SectionHeader
          title="Why RoboLearn?"
          subtitle="Everything you need to master robotics"
          icon={<Sparkles className="h-4 w-4" />}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <Play className="h-6 w-6" />,
              title: 'Interactive Learning',
              description: 'Hands-on visualizations that bring robotics concepts to life with real-time feedback',
              gradient: 'from-emerald-500 to-teal-500',
            },
            {
              icon: <Code className="h-6 w-6" />,
              title: 'Code Examples',
              description: 'Real AVR C code snippets for embedded systems with syntax highlighting',
              gradient: 'from-cyan-500 to-sky-500',
            },
            {
              icon: <Award className="h-6 w-6" />,
              title: 'Achievement System',
              description: 'Earn badges and track your learning streak to stay motivated',
              gradient: 'from-amber-500 to-orange-500',
            },
            {
              icon: <TrendingUp className="h-6 w-6" />,
              title: 'Progress Analytics',
              description: 'Detailed progress tracking with quiz scores, completion rates, and streaks',
              gradient: 'from-rose-500 to-pink-500',
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative group card-tilt-hover glow-ring-hover rounded-xl"
            >
              {/* Gradient border wrapper */}
              <div className={`absolute -inset-px rounded-xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
              <Card className="relative bg-card hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden">
                {/* Shine sweep */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none z-10" />
                <CardContent className="p-6 relative">
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
      </RevealSection>

      {/* Wave divider after Features */}
      <WaveDivider color="emerald" />

      {/* Progress Dashboard */}
      <RevealSection>
      <section id="progress-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 hex-grid-bg">
        <SectionHeaderLeft
          title="Your Progress"
          subtitle="Track your learning journey"
          icon={<TrendingUp className="h-3.5 w-3.5" />}
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            { label: 'Topics Completed', value: `${completedCount}/${totalTopics}`, icon: CheckCircle2, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' },
            { label: 'Quizzes Passed', value: `${quizPassed}`, icon: Brain, color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-500/10' },
            { label: 'Bookmarked', value: `${bookmarkCount}`, icon: Bookmark, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10' },
            { label: 'Avg Score', value: `${avgScore}%`, icon: BarChart3, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-500/10' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.3 }}
            >
              <Card className="bg-card/50 backdrop-blur-sm border-white/10 dark:border-white/5 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden group/card card-tilt-hover glow-ring-hover">
                {/* Shine sweep on hover */}
                <div className="absolute inset-0 -translate-x-full group-hover/card:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
                <CardContent className="p-4 flex items-center gap-3 relative">
                  <div className={`h-10 w-10 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-lg font-bold">{stat.value}</p>
                    <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          {/* Streak Card */}
          <div className="col-span-2 sm:col-span-1">
            <StreakCard />
          </div>
          {/* Study Timer Card */}
          <StudyTimerCard />
          {/* Learning Stats Card */}
          <LearningStatsCard />
          {/* Weekly Study Goal Card */}
          <WeeklyStudyGoalCard />
        </div>
      </section>
      </RevealSection>

      {/* Learning Goals & Milestones */}
      <ParticleDivider count={7} />
      <RevealSection>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <LearningGoals />
      </section>
      </RevealSection>

      {/* Topic Confidence */}
      <CircuitDivider />
      <RevealSection>
      <TopicRatingSummary />
      </RevealSection>

      {/* Topic Explorer */}
      <WaveDivider color="cyan" />
      <RevealSection>
      <TopicExplorer />
      </RevealSection>

      {/* Daily Challenge */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <DailyChallenge />
      </RevealSection>

      {/* Formula of the Day */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <FormulaOfTheDay />
      </RevealSection>

      {/* Spaced Repetition Quiz */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <SpacedRepetition />
      </RevealSection>

      {/* Quick Quiz Widget */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <RevealSection>
      <QuickQuizWidget />
      </RevealSection>

      {/* Leaderboard */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <Leaderboard />
      </RevealSection>

      {/* Collaborative Study Rooms */}
      <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <RevealSection>
      <StudyRooms />
      </RevealSection>

      {/* Learning Statistics Dashboard */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <LearningStatsDashboard />
      </RevealSection>

      {/* Progress Export */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <ProgressExport />
      </RevealSection>

      {/* Study Roadmap */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <StudyRoadmap />
      </RevealSection>

      {/* Study Planner */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <StudyPlanner />
      </RevealSection>

      {/* Bookmark Manager */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <BookmarkManager />
      </RevealSection>

      {/* Recently Visited Topics */}
      <RevealSection>
      <RecentTopics />
      </RevealSection>

      {/* Learning Timeline */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <LearningTimeline />
      </RevealSection>

      {/* Quick Reference / Cheat Sheet */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <QuickReference />
      </RevealSection>

      {/* Study Session History */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <StudyHistory />
      </RevealSection>

      {/* Daily Streak Calendar */}
      <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      <RevealSection>
      <StreakCalendar />
      </RevealSection>

      {/* Achievement Badges */}
      <RevealSection>
      <AchievementBadge />
      </RevealSection>

      {/* Layered divider before Modules */}
      <LayeredDivider />

      {/* Modules Grid */}
      <RevealSection>
      <section id="modules-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 relative overflow-hidden">
        {/* Background pattern - hexagonal grid */}
        <div className="absolute inset-0 hex-grid-bg" />
        
        <SectionHeader
          title="8 Comprehensive Modules"
          subtitle="Click any module to start exploring its topics"
          icon={<GraduationCap className="h-4 w-4" />}
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {modules.map((module, idx) => {
            const moduleCompletion = module.topics.length > 0 ? Math.round((module.topics.filter(id => completedTopics.has(id)).length / module.topics.length) * 100) : 0
            const isModuleHovered = hoveredModule === module.id
            // Module color progress bar gradient
            const moduleProgressBarColors: Record<string, string> = {
              'emerald': 'from-emerald-400 to-teal-400',
              'teal': 'from-teal-400 to-cyan-400',
              'cyan': 'from-cyan-400 to-sky-400',
              'sky': 'from-sky-400 to-blue-400',
              'amber': 'from-amber-400 to-orange-400',
              'orange': 'from-orange-400 to-red-400',
              'rose': 'from-rose-400 to-pink-400',
              'violet': 'from-violet-400 to-purple-400',
            }
            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                onMouseEnter={() => setHoveredModule(module.id)}
                onMouseLeave={() => setHoveredModule(null)}
                whileHover={{ rotateY: 5, rotateX: -3, scale: 1.04, z: 15, y: -4 }}
                style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
              >
                {/* Animated gradient border wrapper - visible on hover with rotation effect */}
                <div className="relative rounded-xl p-[2px]">
                  <div
                    className={`absolute inset-0 rounded-xl transition-opacity duration-500 ${isModuleHovered ? 'opacity-100' : 'opacity-0'}`}
                    style={{
                      background: `conic-gradient(from 0deg, ${
                        module.color === 'emerald' ? '#10b981, #14b8a6, #06b6d4, #10b981' :
                        module.color === 'teal' ? '#14b8a6, #06b6d4, #0ea5e9, #14b8a6' :
                        module.color === 'cyan' ? '#06b6d4, #0ea5e9, #3b82f6, #06b6d4' :
                        module.color === 'sky' ? '#0ea5e9, #3b82f6, #6366f1, #0ea5e9' :
                        module.color === 'amber' ? '#f59e0b, #f97316, #ef4444, #f59e0b' :
                        module.color === 'orange' ? '#f97316, #ef4444, #ec4899, #f97316' :
                        module.color === 'rose' ? '#f43f5e, #ec4899, #a855f7, #f43f5e' :
                        '#8b5cf6, #a855f7, #6366f1, #8b5cf6'
                      })`,
                      backgroundSize: '100% 100%',
                      animation: isModuleHovered ? 'gradientBorderRotate 2s linear infinite' : undefined,
                    }}
                  />
                <Card
                  className={`cursor-pointer bg-gradient-to-br ${moduleBgColors[module.color]} transition-all duration-300 ${moduleGlowColors[module.color]} hover:shadow-xl relative overflow-hidden group/card rounded-xl`}
                  onClick={() => { setDialogModule(module); setDialogOpen(true) }}
                  style={{
                    boxShadow: isModuleHovered
                      ? `inset 0 0 30px rgba(${
                          module.color === 'emerald' ? '16,185,129' :
                          module.color === 'teal' ? '20,184,166' :
                          module.color === 'cyan' ? '6,182,212' :
                          module.color === 'sky' ? '14,165,233' :
                          module.color === 'amber' ? '245,158,11' :
                          module.color === 'orange' ? '249,115,22' :
                          module.color === 'rose' ? '244,63,94' :
                          '139,92,246'
                        }, 0.06)`
                      : undefined,
                  }}
                >
                  {/* Ribbon-style module number badge - top-left corner, rotated, with fold */}
                  <div className="absolute -left-1 -top-1 z-10 overflow-hidden" style={{ width: 56, height: 56 }}>
                    <div
                      className={`absolute flex items-center justify-center text-[9px] font-extrabold text-white shadow-lg ${
                        module.color === 'emerald' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' :
                        module.color === 'teal' ? 'bg-gradient-to-br from-teal-500 to-teal-600' :
                        module.color === 'cyan' ? 'bg-gradient-to-br from-cyan-500 to-cyan-600' :
                        module.color === 'sky' ? 'bg-gradient-to-br from-sky-500 to-sky-600' :
                        module.color === 'amber' ? 'bg-gradient-to-br from-amber-500 to-amber-600' :
                        module.color === 'orange' ? 'bg-gradient-to-br from-orange-500 to-orange-600' :
                        module.color === 'rose' ? 'bg-gradient-to-br from-rose-500 to-rose-600' :
                        'bg-gradient-to-br from-violet-500 to-violet-600'
                      }`}
                      style={{
                        top: 6,
                        left: -28,
                        width: 80,
                        padding: '3px 0',
                        transform: 'rotate(-45deg)',
                        textAlign: 'center',
                        letterSpacing: '0.05em',
                        animation: 'ribbonSlideIn 0.5s ease-out backwards',
                        animationDelay: `${idx * 0.05 + 0.3}s`,
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    {/* Ribbon fold shadow */}
                    <div
                      className="absolute bg-black/20"
                      style={{
                        bottom: 4,
                        left: -2,
                        width: 8,
                        height: 8,
                        clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                      }}
                    />
                  </div>
                  {/* Gradient top border */}
                  <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${
                    module.color === 'emerald' ? 'from-emerald-400 to-teal-400' :
                    module.color === 'teal' ? 'from-teal-400 to-cyan-400' :
                    module.color === 'cyan' ? 'from-cyan-400 to-sky-400' :
                    module.color === 'sky' ? 'from-sky-400 to-blue-400' :
                    module.color === 'amber' ? 'from-amber-400 to-orange-400' :
                    module.color === 'orange' ? 'from-orange-400 to-red-400' :
                    module.color === 'rose' ? 'from-rose-400 to-pink-400' :
                    'from-violet-400 to-purple-400'
                  }`} />
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-${module.color}-500/5 to-transparent transition-opacity duration-300 ${isModuleHovered ? 'opacity-100' : 'opacity-0'}`} />
                  {/* Shimmer/shine sweep animation on hover */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-700 ease-in-out" />
                  </div>
                  <CardHeader className="pb-2 relative">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {/* Module icon with gradient background */}
                        <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${
                          module.color === 'emerald' ? 'from-emerald-500/20 to-teal-500/20' :
                          module.color === 'teal' ? 'from-teal-500/20 to-cyan-500/20' :
                          module.color === 'cyan' ? 'from-cyan-500/20 to-sky-500/20' :
                          module.color === 'sky' ? 'from-sky-500/20 to-blue-500/20' :
                          module.color === 'amber' ? 'from-amber-500/20 to-orange-500/20' :
                          module.color === 'orange' ? 'from-orange-500/20 to-red-500/20' :
                          module.color === 'rose' ? 'from-rose-500/20 to-pink-500/20' :
                          'from-violet-500/20 to-purple-500/20'
                        } flex items-center justify-center ${moduleTextColors[module.color]} border border-white/10 dark:border-white/5`}>
                          {moduleIcons[module.icon]}
                        </div>
                        <span className={`text-xs font-bold opacity-40 ${moduleTextColors[module.color]}`}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <ProgressRing
                        progress={moduleCompletion}
                        size={40}
                        strokeWidth={3}
                        color={module.color}
                        showPercentage={true}
                      />
                    </div>
                    <CardTitle className="text-sm leading-snug mt-2">{module.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="relative">
                    {/* X/Y topics completed indicator with progress bar */}
                    <div className="flex items-center gap-2 mb-2">
                      {(() => {
                        const completedInModule = module.topics.filter(t => completedTopics.has(t)).length
                        return (
                          <>
                            <div className="flex items-center gap-1.5">
                              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                              <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">{completedInModule}/{module.topics.length}</span>
                              <span className="text-[10px] text-muted-foreground">topics completed</span>
                            </div>
                          </>
                        )
                      })()}
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <p className="text-[11px] text-muted-foreground">
                        {module.topics.length} topic{module.topics.length > 1 ? 's' : ''}
                      </p>
                      <span className="text-[10px] text-muted-foreground/60">•</span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                        <Clock className="h-2.5 w-2.5" />
                        {module.topics.reduce((sum, tid) => sum + (TOPIC_READING_TIMES[tid] || 10), 0)}m
                      </span>
                    </div>
                    <div className="space-y-1">
                      {module.topics.slice(0, 3).map((topicId, topicIdx) => (
                        <motion.div
                          key={topicId}
                          className="flex items-center gap-1.5 text-[10px] text-muted-foreground"
                          initial={false}
                          animate={isModuleHovered ? { x: 0, opacity: 1 } : { x: 0, opacity: 1 }}
                          transition={{ delay: isModuleHovered ? topicIdx * 0.05 : 0 }}
                        >
                          <motion.div
                            initial={false}
                            animate={isModuleHovered ? { x: 4, opacity: 1 } : { x: 0, opacity: 0.7 }}
                            transition={{ delay: isModuleHovered ? topicIdx * 0.06 : 0, duration: 0.2 }}
                          >
                            <ChevronRight className="h-3 w-3 shrink-0" />
                          </motion.div>
                          <motion.span
                            className="truncate"
                            initial={false}
                            animate={isModuleHovered ? { x: 4 } : { x: 0 }}
                            transition={{ delay: isModuleHovered ? topicIdx * 0.06 : 0, duration: 0.2 }}
                          >
                            {topics[topicId]?.title}
                          </motion.span>
                        </motion.div>
                      ))}
                      {module.topics.length > 3 && (
                        <motion.p
                          className="text-[10px] text-muted-foreground pl-4"
                          initial={false}
                          animate={isModuleHovered ? { x: 4 } : { x: 0 }}
                          transition={{ delay: isModuleHovered ? 0.18 : 0, duration: 0.2 }}
                        >
                          +{module.topics.length - 3} more
                        </motion.p>
                      )}
                    </div>
                    {/* Progress bar at bottom of module card */}
                    <div className="mt-3 pt-2 border-t border-border/30">
                      <div className="flex items-center justify-between mb-1.5">
                        {(() => {
                          const completedInModule = module.topics.filter(t => completedTopics.has(t)).length
                          const isComplete = completedInModule === module.topics.length && module.topics.length > 0
                          const hasStarted = completedInModule > 0
                          return (
                            <span className={`text-[9px] font-medium flex items-center gap-1 ${
                              isComplete ? 'text-emerald-600 dark:text-emerald-400' :
                              hasStarted ? 'text-amber-600 dark:text-amber-400' :
                              'text-muted-foreground'
                            }`}>
                              {isComplete ? <><CheckCircle2 className="h-3 w-3" /> Review Module</> :
                               hasStarted ? <><Zap className="h-3 w-3" /> Continue ({completedInModule}/{module.topics.length})</> :
                               <><ArrowRight className="h-3 w-3" /> Start Module</>}
                            </span>
                          )
                        })()}
                        <span className="text-[9px] font-medium text-muted-foreground">{moduleCompletion}%</span>
                      </div>
                      <div className="h-1.5 bg-muted/50 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${moduleProgressBarColors[module.color] || 'from-emerald-400 to-teal-400'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${moduleCompletion}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.05 }}
                        />
                      </div>
                      {/* Start/Continue button */}
                      <Button
                        size="sm"
                        className={`w-full mt-2.5 text-[10px] h-7 gap-1 border-0 shadow-sm ${
                          module.color === 'emerald' ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-emerald-500/20' :
                          module.color === 'teal' ? 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 shadow-teal-500/20' :
                          module.color === 'cyan' ? 'bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 shadow-cyan-500/20' :
                          module.color === 'sky' ? 'bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 shadow-sky-500/20' :
                          module.color === 'amber' ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-amber-500/20' :
                          module.color === 'orange' ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-orange-500/20' :
                          module.color === 'rose' ? 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 shadow-rose-500/20' :
                          'bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 shadow-violet-500/20'
                        } text-white`}
                        onClick={(e) => {
                          e.stopPropagation()
                          const firstIncomplete = module.topics.find(t => !completedTopics.has(t))
                          setCurrentTopic(firstIncomplete || module.topics[0])
                        }}
                      >
                        {moduleCompletion === 100 ? 'Review Module' : moduleCompletion > 0 ? 'Continue Learning' : 'Start Module'}
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>
      </RevealSection>

      {/* Topic Dependency Graph */}
      <CircuitDivider />
      <RevealSection>
      <TopicDependencyGraph />
      </RevealSection>

      {/* Topic Difficulty Radar */}
      <div className="h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />
      <RevealSection>
      <DifficultyRadar />
      </RevealSection>

      {/* Knowledge Map */}
      <ParticleDivider count={5} />
      <RevealSection>
      <KnowledgeMap />
      </RevealSection>

      {/* Robot Arm Simulator */}
      <WaveDivider color="teal" />
      <RevealSection>
      <RobotArmSimulator />
      </RevealSection>

      {/* Gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Quick Topics */}
      <RevealSection>
      <section id="topics-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 bg-muted/30 topo-lines-bg">
        <SectionHeader
          title={`All ${totalTopics} Topics at a Glance`}
          subtitle="Jump directly to any topic you want to learn"
          icon={<BookOpen className="h-4 w-4" />}
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(Object.values(topics) as Array<{ id: TopicId; title: string; description: string; hasVisualization: boolean; hasQuiz: boolean; hasCalculator: boolean; moduleId: string }>).map((topic, topicIdx) => {
            const parentModule = modules.find(m => m.id === topic.moduleId)
            const isCompleted = completedTopics.has(topic.id)
            const quizScore = quizScores[topic.id]
            const moduleColor = parentModule?.color || 'emerald'
            const readingTime = TOPIC_READING_TIMES[topic.id] || 10
            const difficulty = TOPIC_DIFFICULTY[topic.id] || { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' }
            // Module color border accent map (3px left border)
            const moduleBorderLeft: Record<string, string> = {
              'emerald': 'border-l-emerald-500',
              'teal': 'border-l-teal-500',
              'cyan': 'border-l-cyan-500',
              'sky': 'border-l-sky-500',
              'amber': 'border-l-amber-500',
              'orange': 'border-l-orange-500',
              'rose': 'border-l-rose-500',
              'violet': 'border-l-violet-500',
            }
            // Module color hover shadow map
            const moduleHoverShadow: Record<string, string> = {
              'emerald': 'hover:shadow-emerald-500/15',
              'teal': 'hover:shadow-teal-500/15',
              'cyan': 'hover:shadow-cyan-500/15',
              'sky': 'hover:shadow-sky-500/15',
              'amber': 'hover:shadow-amber-500/15',
              'orange': 'hover:shadow-orange-500/15',
              'rose': 'hover:shadow-rose-500/15',
              'violet': 'hover:shadow-violet-500/15',
            }
            return (
              <motion.button
                key={topic.id}
                onClick={() => setCurrentTopic(topic.id)}
                className={`text-left p-3.5 rounded-xl border border-l-[3px] ${moduleBorderLeft[moduleColor] || 'border-l-emerald-500'} bg-card to-card hover:shadow-lg ${moduleHoverShadow[moduleColor] || ''} transition-all duration-300 relative overflow-hidden group ${isCompleted ? 'border-emerald-200 dark:border-emerald-800/40' : ''} backdrop-blur-sm`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: Math.min(topicIdx * 0.04, 0.8), duration: 0.35, ease: 'easeOut' }}
                whileHover={{ y: -2, scale: 1.01 }}
              >
                {/* Completed green gradient overlay */}
                {isCompleted && (
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 pointer-events-none" />
                )}
                {/* Completion accent bar */}
                {isCompleted && <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400" />}
                <div className="flex items-start gap-2.5 relative">
                  <div className="mt-1 shrink-0">
                    {isCompleted ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                      >
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      </motion.div>
                    ) : (
                      <div className={`h-3 w-3 rounded-full ${moduleColor === 'emerald' ? 'bg-emerald-500/60 group-hover:bg-emerald-500' : moduleColor === 'teal' ? 'bg-teal-500/60 group-hover:bg-teal-500' : moduleColor === 'cyan' ? 'bg-cyan-500/60 group-hover:bg-cyan-500' : moduleColor === 'sky' ? 'bg-sky-500/60 group-hover:bg-sky-500' : moduleColor === 'amber' ? 'bg-amber-500/60 group-hover:bg-amber-500' : moduleColor === 'orange' ? 'bg-orange-500/60 group-hover:bg-orange-500' : moduleColor === 'rose' ? 'bg-rose-500/60 group-hover:bg-rose-500' : 'bg-violet-500/60 group-hover:bg-violet-500'} transition-colors animate-pulse`} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="text-xs font-semibold truncate">{topic.title}</h4>
                      {quizScore !== undefined && (
                        <span className={`text-[9px] font-bold shrink-0 px-1.5 py-0.5 rounded-full ${quizScore >= 80 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : quizScore >= 60 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}`}>
                          {quizScore}%
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-muted-foreground line-clamp-1 mt-0.5">{topic.description}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-medium ${difficulty.color}`}>{difficulty.level}</span>
                      <span className={`text-[9px] flex items-center gap-0.5 ${moduleColor === 'emerald' ? 'text-emerald-600 dark:text-emerald-400' : moduleColor === 'teal' ? 'text-teal-600 dark:text-teal-400' : moduleColor === 'cyan' ? 'text-cyan-600 dark:text-cyan-400' : moduleColor === 'sky' ? 'text-sky-600 dark:text-sky-400' : moduleColor === 'amber' ? 'text-amber-600 dark:text-amber-400' : moduleColor === 'orange' ? 'text-orange-600 dark:text-orange-400' : moduleColor === 'rose' ? 'text-rose-600 dark:text-rose-400' : 'text-violet-600 dark:text-violet-400'}`}><Clock className="h-2.5 w-2.5" />{readingTime}m</span>
                    </div>
                    <div className="flex gap-1 mt-1.5">
                      {topic.hasVisualization && <Badge variant="outline" className="text-[8px] h-4 px-1"><Eye className="h-2.5 w-2.5 mr-0.5" />Viz</Badge>}
                      {topic.hasQuiz && <Badge variant="outline" className="text-[8px] h-4 px-1"><Brain className="h-2.5 w-2.5 mr-0.5" />Quiz</Badge>}
                      {topic.hasCalculator && <Badge variant="outline" className="text-[8px] h-4 px-1"><Calculator className="h-2.5 w-2.5 mr-0.5" />Calc</Badge>}
                      {bookmarks.includes(topic.id) && <Badge variant="outline" className="text-[8px] h-4 px-1"><Bookmark className="h-2.5 w-2.5 mr-0.5 text-amber-500" /></Badge>}
                    </div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </section>
      </RevealSection>

      {/* Gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Topic Comparison Tool */}
      <RevealSection>
      <TopicCompare />
      </RevealSection>

      {/* Gradient divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Robotics Glossary */}
      <RevealSection>
      <RoboticsGlossary />
      </RevealSection>

      {/* Practice Problems */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <RevealSection>
      <PracticeProblems />
      </RevealSection>

      {/* Completion Certificate */}
      <RevealSection>
      <CompletionCertificate />
      </RevealSection>

      {/* Robotics News Feed */}
      <div className="h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />
      <RevealSection>
      <RoboticsNewsFeed />
      </RevealSection>

      {/* Wave SVG divider above footer with animated gradient */}
      <div className="relative overflow-hidden">
        <svg viewBox="0 0 1440 80" className="w-full h-[50px] fill-muted/30" preserveAspectRatio="none">
          <path d="M0,40 C180,70 360,10 540,40 C720,70 900,10 1080,40 C1260,70 1380,20 1440,40 L1440,80 L0,80 Z" opacity="0.3">
            <animateTransform attributeName="transform" type="translate" values="0,0;-72,0;0,0" dur="12s" repeatCount="indefinite" />
          </path>
          <path d="M0,50 C240,20 480,70 720,40 C960,10 1200,60 1440,30 L1440,80 L0,80 Z" opacity="0.5">
            <animateTransform attributeName="transform" type="translate" values="0,0;72,0;0,0" dur="8s" repeatCount="indefinite" />
          </path>
          <path d="M0,55 C360,35 720,65 1080,45 C1260,35 1380,55 1440,50 L1440,80 L0,80 Z" opacity="0.4">
            <animateTransform attributeName="transform" type="translate" values="0,0;-36,0;0,0" dur="15s" repeatCount="indefinite" />
          </path>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/80 pointer-events-none" />
      </div>

      {/* Enhanced Footer with animated gradient border and circuit board pattern */}
      <footer className="border-t bg-card/80 backdrop-blur-md mt-auto relative overflow-hidden">
        {/* Animated gradient border at top */}
        <div className="h-[3px] footer-gradient-border" />
        {/* Circuit board decorative pattern */}
        <div className="absolute inset-0 circuit-board-bg" />
        {/* Subtle top border gradient accent - moved below animated border */}
        <div className="absolute top-[3px] left-0 right-0 h-px bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-sky-500/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Column 1: Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-sm shadow-primary/25">
                  <BookOpen className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <span className="text-sm font-bold">RoboLearn</span>
                  <p className="text-[10px] text-muted-foreground leading-tight">Interactive Robotics Platform</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                A comprehensive learning platform for Automation &amp; Robotics students. Master concepts through interactive visualizations and AI-powered quizzes.
              </p>
              {/* Made with love tagline */}
              <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                Made with <Heart className="h-3 w-3 text-red-500 fill-red-500 inline" /> for Robotics Students
              </p>
            </div>

            {/* Column 2: Platform */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Platform</h3>
              <div className="space-y-2">
                <button onClick={() => document.getElementById('modules-section')?.scrollIntoView({ behavior: 'smooth' })} className="block text-xs text-muted-foreground hover:text-foreground transition-colors relative group/nav">
                  Modules
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300 group-hover/nav:w-full" />
                </button>
                <button onClick={() => document.getElementById('topics-section')?.scrollIntoView({ behavior: 'smooth' })} className="block text-xs text-muted-foreground hover:text-foreground transition-colors relative group/nav">
                  Topics
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300 group-hover/nav:w-full" />
                </button>
                <button onClick={() => document.getElementById('progress-section')?.scrollIntoView({ behavior: 'smooth' })} className="block text-xs text-muted-foreground hover:text-foreground transition-colors relative group/nav">
                  Progress
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300 group-hover/nav:w-full" />
                </button>
                <button onClick={handleStartLearning} className="block text-xs text-muted-foreground hover:text-foreground transition-colors relative group/nav">
                  Start Learning
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300 group-hover/nav:w-full" />
                </button>
              </div>
            </div>

            {/* Column 3: Stats with animated icons */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Features</h3>
              <div className="space-y-2">
                {[
                  { icon: <BookOpen className="h-3 w-3" />, label: `${totalTopics} Topics`, color: 'text-emerald-500' },
                  { icon: <GraduationCap className="h-3 w-3" />, label: '8 Modules', color: 'text-teal-500' },
                  { icon: <Eye className="h-3 w-3" />, label: '12+ Visualizations', color: 'text-cyan-500' },
                  { icon: <Code className="h-3 w-3" />, label: 'Code Examples', color: 'text-amber-500' },
                  { icon: <Brain className="h-3 w-3" />, label: 'AI Chatbot', color: 'text-violet-500' },
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-2 text-xs text-muted-foreground group/feat"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.15 }}
                  >
                    <span className={`${feature.color} transition-transform group-hover/feat:scale-110`}>{feature.icon}</span>
                    {feature.label}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Column 4: Connect */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">Connect</h3>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: <Github className="h-4 w-4" />, label: 'GitHub', gradient: 'hover:from-gray-500/10 hover:to-gray-600/10 hover:border-gray-500/20' },
                  { icon: <Twitter className="h-4 w-4" />, label: 'Twitter', gradient: 'hover:from-sky-500/10 hover:to-cyan-500/10 hover:border-sky-500/20' },
                  { icon: <Linkedin className="h-4 w-4" />, label: 'LinkedIn', gradient: 'hover:from-sky-600/10 hover:to-blue-500/10 hover:border-sky-600/20' },
                  { icon: <Mail className="h-4 w-4" />, label: 'Email', gradient: 'hover:from-emerald-500/10 hover:to-teal-500/10 hover:border-emerald-500/20' },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className={`h-9 w-9 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-all border border-transparent bg-gradient-to-br ${social.gradient}`}
                    title={social.label}
                    whileHover={{ scale: 1.15, y: -3, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
              <div className="pt-1">
                <p className="text-[10px] text-muted-foreground">
                  Press <kbd className="inline-flex h-4 items-center rounded border bg-muted px-1 font-mono text-[8px]">⌘K</kbd> to search topics
                </p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[10px] text-muted-foreground">
              © {new Date().getFullYear()} RoboLearn. Built for engineering students.
            </p>
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group/btt"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="h-6 w-6 rounded-full bg-emerald-500/10 flex items-center justify-center group-hover/btt:bg-emerald-500/20 transition-colors"
                whileHover={{ rotate: -360 }}
                transition={{ duration: 0.5 }}
              >
                <ArrowUp className="h-3 w-3" />
              </motion.div>
              Back to Top
            </motion.button>
          </div>
        </div>
      </footer>

      {/* Module Overview Dialog */}
      <ModuleOverview
        module={dialogModule}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />

      {/* Keyframes for animated gradient */}
      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}

export default function Home() {
  const { currentTopic, sidebarOpen, toggleSidebar, completedTopics } = useAppStore()
  const isLearning = currentTopic !== null

  return (
    <div className={isLearning ? "h-screen flex flex-col" : "min-h-screen flex flex-col"} suppressHydrationWarning>
      <AnimatePresence mode="wait">
        {isLearning ? (
          <motion.div
            key="learning-view"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-1 flex flex-col min-w-0 overflow-hidden min-h-0"
          >
          {/* Top bar - enhanced glassmorphism effect */}
          <div className="border-b bg-card/60 backdrop-blur-xl supports-[backdrop-filter]:bg-card/40 flex items-center px-3 gap-2 shrink-0 z-30">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 md:hidden" onClick={toggleSidebar}>
              <Menu className="h-4 w-4" />
            </Button>
            <div className="h-5 w-px bg-border md:hidden" />
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <div className="h-5 w-5 rounded bg-primary/10 flex items-center justify-center shrink-0">
                <BookOpen className="h-3 w-3 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground truncate">
                {topics[currentTopic!]?.moduleTitle} / <span className="font-medium text-foreground">{topics[currentTopic!]?.title}</span>
              </span>
              {/* Mini progress bar under breadcrumb */}
              <div className="hidden sm:flex items-center gap-1.5 ml-2">
                <div className="w-20 h-1.5 bg-muted/50 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((Object.keys(topics) as TopicId[]).indexOf(currentTopic!) + 1) / Object.keys(topics).length * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-[9px] text-muted-foreground font-medium">
                  {(Object.keys(topics) as TopicId[]).indexOf(currentTopic!) + 1}/{Object.keys(topics).length}
                </span>
              </div>
              {/* Topic completion badge */}
              <AnimatePresence>
                {completedTopics.has(currentTopic!) && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                    className="hidden sm:inline-flex items-center gap-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded-full"
                  >
                    <CheckCircle2 className="h-2.5 w-2.5" /> Done
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="ml-auto flex items-center gap-1">
              <StreakIcon />
              <KeyboardShortcutsHelp />
              <ThemeToggle />
              <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={() => useAppStore.getState().setCurrentTopic(null)}>
                <X className="h-3.5 w-3.5 mr-1" /> Exit
              </Button>
            </div>
          </div>

          {/* Animated gradient border at top of content */}
          <div className="h-0.5 bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500 opacity-40" />

          <div className="flex-1 flex overflow-hidden min-h-0">
            {/* Mobile overlay */}
            {sidebarOpen && (
              <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => useAppStore.getState().setSidebarOpen(false)} />
            )}

            {/* Sidebar - always visible on desktop, slide-in overlay on mobile */}
            <div className={`fixed md:relative z-50 md:z-0 h-[calc(100%-50px)] md:h-full top-[50px] md:top-0 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
              <Sidebar />
            </div>

            {/* Main content */}
            <div className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
              <TopicViewer />
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="landing-view"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="flex flex-col min-w-0"
        >
          <HomePage />
        </motion.div>
      )}
      </AnimatePresence>
      <AIChatAssistant />
      <CommandPalette />
      {isLearning && <StudyTimerWidget />}
      <ScrollToTop />
    </div>
  )
}
