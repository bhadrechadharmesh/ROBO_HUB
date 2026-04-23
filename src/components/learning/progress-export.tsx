'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Share2, Download, Copy, Check, Trophy, Flame, BookOpen,
  Target, Star, Award, TrendingUp, Zap, Printer, FileText,
  Clock, BarChart3, Edit3, GraduationCap
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useCallback, useMemo } from 'react'
import { useToast } from '@/hooks/use-toast'

// Reading time estimates for topics (same as page.tsx)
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

function getModuleColor(color: string): string {
  const map: Record<string, string> = {
    'emerald': '#10b981',
    'teal': '#14b8a6',
    'cyan': '#06b6d4',
    'sky': '#0ea5e9',
    'amber': '#f59e0b',
    'orange': '#f97316',
    'rose': '#f43f5e',
    'violet': '#8b5cf6',
  }
  return map[color] || '#10b981'
}

function getModuleColorClass(color: string): string {
  const map: Record<string, string> = {
    'emerald': 'text-emerald-600 dark:text-emerald-400',
    'teal': 'text-teal-600 dark:text-teal-400',
    'cyan': 'text-cyan-600 dark:text-cyan-400',
    'sky': 'text-sky-600 dark:text-sky-400',
    'amber': 'text-amber-600 dark:text-amber-400',
    'orange': 'text-orange-600 dark:text-orange-400',
    'rose': 'text-rose-600 dark:text-rose-400',
    'violet': 'text-violet-600 dark:text-violet-400',
  }
  return map[color] || 'text-emerald-600 dark:text-emerald-400'
}

function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

// Circular progress ring SVG component
function CircularProgressRing({ percentage, size = 140, strokeWidth = 10, color = '#10b981' }: {
  percentage: number
  size?: number
  strokeWidth?: number
  color?: string
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference
  const center = size / 2

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-3xl font-extrabold text-white"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          {percentage}%
        </motion.span>
        <span className="text-[10px] text-white/60 uppercase tracking-wider">Complete</span>
      </div>
    </div>
  )
}

export function ProgressExport() {
  const {
    completedTopics, quizScores, currentStreak, longestStreak,
    bookmarks, dailyChallengeStreak, recentTopicTimestamps
  } = useAppStore()
  const { toast } = useToast()
  const [showCard, setShowCard] = useState(false)
  const [studentName, setStudentName] = useState('RoboLearn Scholar')
  const [isEditingName, setIsEditingName] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // Compute all statistics
  const totalTopics = Object.keys(topics).length
  const completedCount = completedTopics.size
  const completionPct = Math.round((completedCount / totalTopics) * 100)
  const quizScoresArr = Object.values(quizScores)
  const avgScore = quizScoresArr.length > 0
    ? Math.round(quizScoresArr.reduce((a, b) => a + b, 0) / quizScoresArr.length)
    : 0
  const bestScore = quizScoresArr.length > 0 ? Math.max(...quizScoresArr) : 0
  const quizzesPassed = quizScoresArr.filter(s => s >= 60).length
  const perfectScores = quizScoresArr.filter(s => s === 100).length

  // Time invested estimate
  const timeInvested = useMemo(() => {
    let total = 0
    completedTopics.forEach((id) => {
      const key = id as string
      if (TOPIC_READING_TIMES[key]) {
        total += TOPIC_READING_TIMES[key]
      }
    })
    return total
  }, [completedTopics])

  // Learning pace calculation
  const learningPace = useMemo(() => {
    const timestamps = Object.values(recentTopicTimestamps)
    if (timestamps.length < 2) return { pace: 0, label: 'Just Started', icon: '🌱' }
    const sorted = timestamps.sort((a, b) => a - b)
    const firstDate = new Date(sorted[0])
    const lastDate = new Date(sorted[sorted.length - 1])
    const daysDiff = Math.max(1, Math.ceil((lastDate.getTime() - firstDate.getTime()) / 86400000))
    const pace = completedCount / (daysDiff / 7)
    let label = 'Gentle'
    let icon = '🐢'
    if (pace >= 5) { label = 'Fast'; icon = '🚀' }
    else if (pace >= 3) { label = 'Good'; icon = '⚡' }
    else if (pace >= 1.5) { label = 'Steady'; icon = '🎯' }
    return { pace: Math.round(pace * 10) / 10, label, icon }
  }, [completedCount, recentTopicTimestamps])

  // Module progress data
  const moduleProgress = useMemo(() => {
    return modules.map(m => {
      const mCompleted = m.topics.filter(id => completedTopics.has(id as TopicId)).length
      const pct = Math.round((mCompleted / m.topics.length) * 100)
      const mQuizScores = m.topics
        .filter(id => quizScores[id as string] !== undefined)
        .map(id => quizScores[id as string])
      const mAvgScore = mQuizScores.length > 0
        ? Math.round(mQuizScores.reduce((a, b) => a + b, 0) / mQuizScores.length)
        : 0
      return { ...m, completed: mCompleted, pct, avgScore: mAvgScore }
    })
  }, [completedTopics, quizScores])

  // Achievements computation
  const achievements: { name: string; icon: React.ReactNode; earned: boolean }[] = useMemo(() => [
    { name: 'First Step', icon: <FootprintsIcon />, earned: completedCount >= 1 },
    { name: 'Quick Learner', icon: <Zap className="h-3.5 w-3.5" />, earned: completedCount >= 5 },
    { name: 'Halfway There', icon: <TrendingUp className="h-3.5 w-3.5" />, earned: completedCount >= 13 },
    { name: 'Scholar', icon: <GraduationCap className="h-3.5 w-3.5" />, earned: completedCount >= 25 },
    { name: 'Quiz Master', icon: <BrainIcon />, earned: quizzesPassed >= 10 },
    { name: 'Perfectionist', icon: <Star className="h-3.5 w-3.5" />, earned: perfectScores >= 5 },
    { name: 'Bookworm', icon: <BookOpen className="h-3.5 w-3.5" />, earned: bookmarks.length >= 10 },
    { name: 'Streak Champion', icon: <Flame className="h-3.5 w-3.5" />, earned: currentStreak >= 7 },
  ], [completedCount, quizzesPassed, perfectScores, bookmarks.length, currentStreak])

  const earnedAchievements = achievements.filter(a => a.earned)

  // Generate full text report for download
  const generateFullReport = useCallback(() => {
    const now = new Date()
    const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    const lines = [
      '╔══════════════════════════════════════════════════════════╗',
      '║          ROBOLEARN PROGRESS REPORT                      ║',
      '╚══════════════════════════════════════════════════════════╝',
      '',
      `Student: ${studentName}`,
      `Date: ${dateStr}`,
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'OVERALL PROGRESS',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
      `  Completion: ${completionPct}% (${completedCount}/${totalTopics} topics)`,
      `  Time Invested: ~${formatTime(timeInvested)}`,
      `  Learning Pace: ${learningPace.pace} topics/week (${learningPace.label})`,
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'QUIZ SCORE SUMMARY',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
      `  Average Score: ${avgScore}%`,
      `  Best Score: ${bestScore}%`,
      `  Quizzes Passed (≥60%): ${quizzesPassed}/${quizScoresArr.length}`,
      `  Perfect Scores: ${perfectScores}`,
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'LEARNING STREAKS',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
      `  Current Streak: ${currentStreak} day${currentStreak !== 1 ? 's' : ''}`,
      `  Longest Streak: ${longestStreak} day${longestStreak !== 1 ? 's' : ''}`,
      `  Daily Challenge Streak: ${dailyChallengeStreak}`,
      '',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'MODULE BREAKDOWN',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '',
    ]

    moduleProgress.forEach(m => {
      const bar = '█'.repeat(Math.round(m.pct / 10)) + '░'.repeat(10 - Math.round(m.pct / 10))
      lines.push(`  [${bar}] ${m.pct}%  ${m.title}`)
      lines.push(`     ${m.completed}/${m.topics.length} topics${m.avgScore > 0 ? ` • Avg quiz: ${m.avgScore}%` : ''}`)
      lines.push('')
    })

    if (earnedAchievements.length > 0) {
      lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
      lines.push('ACHIEVEMENTS EARNED')
      lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
      lines.push('')
      earnedAchievements.forEach(a => lines.push(`  🏅 ${a.name}`))
      lines.push('')
    }

    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    lines.push('STUDY STATISTICS')
    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    lines.push('')
    lines.push(`  Topics Completed: ${completedCount}`)
    lines.push(`  Time Invested: ~${formatTime(timeInvested)}`)
    lines.push(`  Learning Pace: ${learningPace.pace} topics/week`)
    lines.push(`  Bookmarks: ${bookmarks.length}`)
    lines.push('')
    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    lines.push(`Generated by RoboLearn — Learn Robotics Interactively 🚀`)
    lines.push('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')

    return lines.join('\n')
  }, [studentName, completionPct, completedCount, totalTopics, timeInvested, learningPace, avgScore, bestScore, quizzesPassed, quizScoresArr.length, perfectScores, currentStreak, longestStreak, dailyChallengeStreak, moduleProgress, earnedAchievements, bookmarks.length])

  // Generate shareable text summary
  const generateShareText = useCallback(() => {
    const lines = [
      '🤖 RoboLearn Progress Report',
      '═══════════════════════════════',
      '',
      `👤 ${studentName}`,
      `📅 ${new Date().toLocaleDateString()}`,
      '',
      `📚 Topics Completed: ${completedCount}/${totalTopics} (${completionPct}%)`,
      `📝 Quizzes Passed: ${quizzesPassed}/${quizScoresArr.length}`,
      `📊 Average Quiz Score: ${avgScore}% | Best: ${bestScore}%`,
      `🔥 Current Streak: ${currentStreak} day${currentStreak !== 1 ? 's' : ''}`,
      `⭐ Longest Streak: ${longestStreak} day${longestStreak !== 1 ? 's' : ''}`,
      `⏱️ Time Invested: ~${formatTime(timeInvested)}`,
      `📈 Pace: ${learningPace.pace} topics/week (${learningPace.label} ${learningPace.icon})`,
    ]

    if (earnedAchievements.length > 0) {
      lines.push('')
      lines.push('🏅 Achievements:')
      earnedAchievements.forEach(a => lines.push(`   • ${a.name}`))
    }

    lines.push('')
    lines.push('📖 Module Progress:')
    moduleProgress.forEach(m => {
      const bar = '█'.repeat(Math.round(m.pct / 10)) + '░'.repeat(10 - Math.round(m.pct / 10))
      lines.push(`   ${bar} ${m.pct}% ${m.title}`)
    })

    lines.push('')
    lines.push('Learn robotics at RoboLearn! 🚀')

    return lines.join('\n')
  }, [studentName, completedCount, totalTopics, completionPct, quizzesPassed, quizScoresArr.length, avgScore, bestScore, currentStreak, longestStreak, timeInvested, learningPace, earnedAchievements, moduleProgress])

  // Copy to clipboard handler
  const handleCopyText = useCallback(async () => {
    const text = generateShareText()
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: 'Progress Copied!',
        description: 'Your progress summary has been copied to clipboard.',
      })
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      toast({
        title: 'Progress Copied!',
        description: 'Your progress summary has been copied to clipboard.',
      })
    }
  }, [generateShareText, toast])

  // Export as PDF (print) handler
  const handleExportPDF = useCallback(() => {
    setShowCard(true)
    // Give time for the card to render
    setTimeout(() => {
      window.print()
    }, 300)
  }, [])

  // Download text report handler
  const handleDownloadReport = useCallback(() => {
    const report = generateFullReport()
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = `robolearn-progress-report-${new Date().toISOString().split('T')[0]}.txt`
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
    toast({
      title: 'Report Downloaded!',
      description: 'Your full progress report has been saved.',
    })
  }, [generateFullReport, toast])

  // Toggle name editing
  const handleToggleEditName = useCallback(() => {
    setIsEditingName(prev => !prev)
  }, [])

  const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setStudentName(e.target.value)
  }, [])

  const handleNameBlur = useCallback(() => {
    setIsEditingName(false)
    if (!studentName.trim()) setStudentName('RoboLearn Scholar')
  }, [studentName])

  const handleNameKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setIsEditingName(false)
      if (!studentName.trim()) setStudentName('RoboLearn Scholar')
    }
  }, [studentName])

  const handleToggleCard = useCallback(() => {
    setShowCard(prev => !prev)
  }, [])

  const hasProgress = completedCount > 0 || quizScoresArr.length > 0

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
          <Share2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h2 className="text-lg font-semibold">Progress Report</h2>
      </div>

      {/* Export/Share Buttons - hidden in print */}
      <div className="flex flex-wrap gap-3 mb-6 print:hidden">
        <Button
          onClick={handleToggleCard}
          variant="outline"
          className="gap-2 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 border-emerald-500/20 hover:from-emerald-500/10 hover:to-cyan-500/10"
        >
          <Share2 className="h-4 w-4" />
          {showCard ? 'Hide Report Card' : 'Show Report Card'}
        </Button>
        <Button
          onClick={handleExportPDF}
          variant="outline"
          className="gap-2"
          disabled={!hasProgress}
        >
          <Printer className="h-4 w-4" />
          Export as PDF
        </Button>
        <Button
          onClick={handleCopyText}
          variant="outline"
          className="gap-2"
          disabled={!hasProgress}
        >
          <Copy className="h-4 w-4" />
          Share Progress
        </Button>
        <Button
          onClick={handleDownloadReport}
          variant="outline"
          className="gap-2"
          disabled={!hasProgress}
        >
          <FileText className="h-4 w-4" />
          Download Report
        </Button>
      </div>

      {/* Progress Report Card */}
      <AnimatePresence>
        {showCard && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div ref={cardRef} className="rounded-2xl overflow-hidden print:rounded-none print:overflow-visible">
              {/* Gradient background card */}
              <div className="bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-500 p-6 sm:p-8 text-white relative overflow-hidden">
                {/* Subtle decorative pattern */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                  backgroundSize: '24px 24px'
                }} />

                {/* Header with student name */}
                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <BookOpen className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">RoboLearn Progress Report</h3>
                      <p className="text-xs text-white/60">Automation & Robotics Learning Platform</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right text-xs text-white/60">
                      <p>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                  </div>
                </div>

                {/* Student name (editable) - hidden in print */}
                <div className="relative flex items-center gap-2 mb-6 print:hidden">
                  <span className="text-sm text-white/70">Student:</span>
                  {isEditingName ? (
                    <Input
                      value={studentName}
                      onChange={handleNameChange}
                      onBlur={handleNameBlur}
                      onKeyDown={handleNameKeyDown}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-8 text-sm max-w-[220px]"
                      placeholder="Enter your name"
                      autoFocus
                    />
                  ) : (
                    <button
                      onClick={handleToggleEditName}
                      className="flex items-center gap-1.5 text-sm font-semibold hover:bg-white/10 rounded-md px-2 py-1 transition-colors"
                    >
                      {studentName}
                      <Edit3 className="h-3 w-3 text-white/50" />
                    </button>
                  )}
                </div>
                {/* Static name for print */}
                <div className="hidden print:flex items-center gap-2 mb-6">
                  <span className="text-sm text-white/70">Student:</span>
                  <span className="text-sm font-semibold">{studentName}</span>
                </div>

                {/* Main content: Progress Ring + Stats */}
                <div className="relative flex flex-col md:flex-row gap-6 mb-6">
                  {/* Circular Progress Ring */}
                  <div className="flex flex-col items-center justify-center shrink-0">
                    <CircularProgressRing
                      percentage={completionPct}
                      size={140}
                      strokeWidth={10}
                      color="white"
                    />
                  </div>

                  {/* Stats Grid */}
                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { icon: <BookOpen className="h-4 w-4" />, label: 'Topics Done', value: `${completedCount}/${totalTopics}` },
                      { icon: <Target className="h-4 w-4" />, label: 'Avg Score', value: `${avgScore}%` },
                      { icon: <Trophy className="h-4 w-4" />, label: 'Best Score', value: `${bestScore}%` },
                      { icon: <BarChart3 className="h-4 w-4" />, label: 'Quizzes Passed', value: `${quizzesPassed}/${quizScoresArr.length}` },
                      { icon: <Flame className="h-4 w-4" />, label: 'Current Streak', value: `${currentStreak}d` },
                      { icon: <Star className="h-4 w-4" />, label: 'Longest Streak', value: `${longestStreak}d` },
                    ].map((stat, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center"
                      >
                        <div className="flex justify-center mb-1 text-white/70">{stat.icon}</div>
                        <p className="text-lg font-bold">{stat.value}</p>
                        <p className="text-[9px] text-white/50 uppercase tracking-wider">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Quiz Score Summary */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="h-4 w-4 text-white/70" />
                    <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">Quiz Score Summary</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <p className="text-2xl font-extrabold">{avgScore}%</p>
                      <p className="text-[9px] text-white/50 uppercase">Average</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-extrabold">{bestScore}%</p>
                      <p className="text-[9px] text-white/50 uppercase">Best</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-extrabold">{quizzesPassed}</p>
                      <p className="text-[9px] text-white/50 uppercase">Passed</p>
                    </div>
                  </div>
                </div>

                {/* Learning Streak Info */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Flame className="h-4 w-4 text-white/70" />
                    <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">Learning Streaks</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <p className="text-2xl font-extrabold">{currentStreak}</p>
                      <p className="text-[9px] text-white/50 uppercase">Current (days)</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-extrabold">{longestStreak}</p>
                      <p className="text-[9px] text-white/50 uppercase">Longest (days)</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-extrabold">{dailyChallengeStreak}</p>
                      <p className="text-[9px] text-white/50 uppercase">Daily Challenge</p>
                    </div>
                  </div>
                </div>

                {/* Module Progress Bars */}
                <div className="space-y-2.5 mb-5">
                  <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">Module Progress</p>
                  {moduleProgress.map((m, idx) => (
                    <div key={m.id} className="flex items-center gap-3">
                      <div
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: getModuleColor(m.color) }}
                      />
                      <span className="text-xs text-white/80 w-28 sm:w-44 truncate">{m.title}</span>
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${m.pct}%` }}
                          transition={{ delay: idx * 0.08, duration: 0.6 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: `${getModuleColor(m.color)}cc` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-white/60 w-10 text-right">{m.pct}%</span>
                      {m.avgScore > 0 && (
                        <span className="text-[10px] text-white/40 w-10 text-right">{m.avgScore}%✓</span>
                      )}
                      {m.avgScore === 0 && (
                        <span className="text-[10px] text-white/20 w-10 text-right">—</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Study Statistics */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="h-4 w-4 text-white/70" />
                    <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">Study Statistics</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <p className="text-xl font-extrabold">{completedCount}</p>
                      <p className="text-[9px] text-white/50 uppercase">Topics Done</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-extrabold">~{formatTime(timeInvested)}</p>
                      <p className="text-[9px] text-white/50 uppercase">Time Invested</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-extrabold">{learningPace.icon} {learningPace.label}</p>
                      <p className="text-[9px] text-white/50 uppercase">{learningPace.pace}/wk pace</p>
                    </div>
                  </div>
                </div>

                {/* Achievement Badges */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-3">
                    Achievement Badges ({earnedAchievements.length}/{achievements.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {achievements.map((a, idx) => (
                      <motion.div
                        key={a.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.06 }}
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 ${
                          a.earned
                            ? 'bg-white/20 backdrop-blur-sm text-white'
                            : 'bg-white/5 text-white/30'
                        }`}
                      >
                        {a.icon}
                        <span className="text-xs font-medium">{a.name}</span>
                        {a.earned && <Check className="h-3 w-3 text-white/70" />}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/40 text-xs">
                    <Zap className="h-3 w-3" />
                    <span>RoboLearn — Learn Robotics Interactively</span>
                  </div>
                  <div className="flex items-center gap-1 text-white/40 text-xs">
                    <Star className="h-3 w-3" />
                    <span>Generated {new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state */}
      {!hasProgress && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8 print:hidden"
        >
          <div className="h-12 w-12 rounded-xl bg-muted/50 flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">Start learning to unlock your progress report!</p>
          <p className="text-xs text-muted-foreground/60 mt-1">Complete topics and quizzes to see your report card</p>
        </motion.div>
      )}

      {/* Print-specific styles */}
      <style jsx global>{`
        @media print {
          /* Hide everything except the report card */
          body > *:not(#__next) { display: none !important; }
          header, footer, nav, aside { display: none !important; }
          .print\\:hidden { display: none !important; }
          .print\\:flex { display: flex !important; }

          /* Remove backgrounds, margins for clean print */
          body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          /* Make the card full-width and clean */
          section {
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  )
}

// Small helper icon components
function FootprintsIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16v-2.38C4 11.5 2.97 9.5 3 8c.03-1.5 1.03-3 2.5-3S8 6.5 8 8c0 1.5-1 3.5-1 5.62V16" />
      <path d="M12 16v-2.38c0-2.12-1.03-4.12-1-5.62.03-1.5 1.03-3 2.5-3s2.5 1.5 2.5 3c0 1.5-1 3.5-1 5.62V16" />
    </svg>
  )
}

function BrainIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
      <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
      <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
      <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
      <path d="M6 18a4 4 0 0 1-1.967-.516" />
      <path d="M19.967 17.484A4 4 0 0 1 18 18" />
    </svg>
  )
}
