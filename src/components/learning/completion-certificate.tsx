'use client'

import { useAppStore, topics } from '@/lib/store'
import { Award, CheckCircle2, Flame, BarChart3, Calendar, Sparkles, Printer } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

// Confetti particle component with varied shapes
function ConfettiParticle({ delay, color, x, dur, xDrift, shape }: { delay: number; color: string; x: number; dur: number; xDrift: number; shape: 'circle' | 'rect' | 'star' }) {
  return (
    <motion.div
      className={`absolute ${shape === 'circle' ? 'w-2 h-2 rounded-full' : shape === 'rect' ? 'w-2 h-3 rounded-sm' : 'w-3 h-3'}`}
      style={{
        backgroundColor: shape !== 'star' ? color : 'transparent',
        left: `${x}%`,
        top: -10,
        ...(shape === 'star' ? {
          clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
          backgroundColor: color,
        } : {}),
      }}
      initial={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
      animate={{
        y: [0, 300, 600],
        opacity: [1, 0.9, 0],
        rotate: [0, 180, 360],
        x: [0, xDrift * 60, xDrift * 40],
        scale: [1, 0.8, 0.3],
      }}
      transition={{
        duration: dur,
        delay,
        ease: 'easeOut',
      }}
    />
  )
}

// Congratulations banner with enhanced confetti
function CongratulationsBanner() {
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  const confettiColors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316']
  const shapes: Array<'circle' | 'rect' | 'star'> = ['circle', 'rect', 'star']
  const particles = [
    { id: 0, delay: 0.1, x: 5, dur: 4.2, xDrift: 0.8 },
    { id: 1, delay: 0.5, x: 12, dur: 3.8, xDrift: -0.6 },
    { id: 2, delay: 0.3, x: 22, dur: 4.5, xDrift: 0.4 },
    { id: 3, delay: 0.8, x: 30, dur: 3.5, xDrift: -0.9 },
    { id: 4, delay: 0.2, x: 38, dur: 4.0, xDrift: 0.7 },
    { id: 5, delay: 0.6, x: 45, dur: 3.3, xDrift: -0.3 },
    { id: 6, delay: 0.4, x: 52, dur: 4.8, xDrift: 0.5 },
    { id: 7, delay: 1.0, x: 60, dur: 3.6, xDrift: -0.7 },
    { id: 8, delay: 0.7, x: 68, dur: 4.1, xDrift: 0.9 },
    { id: 9, delay: 0.9, x: 75, dur: 3.9, xDrift: -0.4 },
    { id: 10, delay: 0.15, x: 82, dur: 4.4, xDrift: 0.6 },
    { id: 11, delay: 0.55, x: 90, dur: 3.7, xDrift: -0.8 },
    { id: 12, delay: 0.35, x: 8, dur: 4.6, xDrift: 0.3 },
    { id: 13, delay: 0.75, x: 18, dur: 3.4, xDrift: -0.5 },
    { id: 14, delay: 0.25, x: 28, dur: 4.3, xDrift: 0.7 },
    { id: 15, delay: 0.65, x: 35, dur: 3.2, xDrift: -0.6 },
    { id: 16, delay: 0.45, x: 42, dur: 4.7, xDrift: 0.4 },
    { id: 17, delay: 0.85, x: 55, dur: 3.8, xDrift: -0.9 },
    { id: 18, delay: 0.12, x: 63, dur: 4.0, xDrift: 0.8 },
    { id: 19, delay: 0.52, x: 72, dur: 3.5, xDrift: -0.3 },
    { id: 20, delay: 0.32, x: 78, dur: 4.2, xDrift: 0.5 },
    { id: 21, delay: 0.72, x: 85, dur: 3.6, xDrift: -0.7 },
    { id: 22, delay: 0.22, x: 92, dur: 4.5, xDrift: 0.6 },
    { id: 23, delay: 0.62, x: 3, dur: 3.9, xDrift: -0.4 },
    { id: 24, delay: 0.42, x: 15, dur: 4.1, xDrift: 0.9 },
    { id: 25, delay: 0.82, x: 25, dur: 3.3, xDrift: -0.5 },
    { id: 26, delay: 0.18, x: 33, dur: 4.8, xDrift: 0.3 },
    { id: 27, delay: 0.58, x: 48, dur: 3.7, xDrift: -0.8 },
    { id: 28, delay: 0.38, x: 57, dur: 4.4, xDrift: 0.7 },
    { id: 29, delay: 0.78, x: 65, dur: 3.5, xDrift: -0.6 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-white py-4 px-6 rounded-xl mb-6"
    >
      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
              <ConfettiParticle
                key={p.id}
                delay={p.delay}
                color={confettiColors[p.id % confettiColors.length]}
                x={p.x}
                dur={p.dur}
                xDrift={p.xDrift}
                shape={shapes[p.id % 3]}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center justify-center gap-3">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        >
          <Sparkles className="h-6 w-6" />
        </motion.div>
        <div className="text-center">
          <h3 className="text-lg font-bold">Congratulations!</h3>
          <p className="text-sm opacity-90">You have completed the Automation & Robotics Learning Program</p>
        </div>
        <motion.div
          animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        >
          <Sparkles className="h-6 w-6" />
        </motion.div>
      </div>
    </motion.div>
  )
}

// Gold seal with enhanced animated shine and sparkle
function GoldSeal() {
  return (
    <div className="relative">
      {/* Animated sparkle ring around seal */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <motion.div
          key={angle}
          className="absolute w-1.5 h-1.5 rounded-full bg-amber-400"
          style={{
            left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * 52}px - 3px)`,
            top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * 52}px - 3px)`,
          }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 2,
            delay: i * 0.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <svg width="90" height="90" viewBox="0 0 90 90" className="drop-shadow-lg">
        <defs>
          <linearGradient id="sealGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="60%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="shineGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0" />
            <stop offset="40%" stopColor="#fef3c7" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#fef3c7" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="sealRadial" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>
          {/* Animated sparkle filter */}
          <filter id="sealGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer scalloped edge - more pronounced */}
        <circle cx="45" cy="45" r="42" fill="url(#sealGradient)" />
        {/* Decorative scalloped edge pattern */}
        <circle cx="45" cy="45" r="40" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.7" />
        <circle cx="45" cy="45" r="37" fill="none" stroke="#b45309" strokeWidth="0.5" strokeDasharray="2,2" />

        {/* Animated dual shine sweep */}
        <motion.circle
          cx="45"
          cy="45"
          r="39"
          fill="none"
          stroke="url(#shineGradient)"
          strokeWidth="12"
          style={{ transformOrigin: '45px 45px' }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
        {/* Second shine at offset for more shimmer */}
        <motion.circle
          cx="45"
          cy="45"
          r="35"
          fill="none"
          stroke="url(#shineGradient)"
          strokeWidth="6"
          style={{ transformOrigin: '45px 45px' }}
          animate={{ rotate: [180, 540] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />

        {/* Inner circle with radial gradient */}
        <circle cx="45" cy="45" r="28" fill="url(#sealRadial)" />
        <circle cx="45" cy="45" r="28" className="fill-amber-100/80 dark:fill-amber-900/50" />

        {/* Star pattern - larger, with glow filter */}
        <path
          d="M45 18 L48.5 33 L63 33 L51.5 41 L55.5 56 L45 47 L34.5 56 L38.5 41 L27 33 L41.5 33 Z"
          className="fill-amber-500/60 dark:fill-amber-400/50"
          filter="url(#sealGlow)"
        />
        {/* Smaller inner star */}
        <path
          d="M45 28 L46.5 35 L53 35 L48 39 L49.5 46 L45 42 L40.5 46 L42 39 L37 35 L43.5 35 Z"
          className="fill-amber-600/40 dark:fill-amber-300/30"
        />

        {/* Center circle with text */}
        <circle cx="45" cy="45" r="10" className="fill-amber-600/90 dark:fill-amber-400/80" />
        <text x="45" y="48" textAnchor="middle" className="fill-white text-[9px] font-bold" style={{ fontFamily: 'Arial' }}>RL</text>
      </svg>

      {/* Decorative ribbon tails */}
      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex gap-0.5">
        <div className="w-7 h-10 bg-gradient-to-b from-amber-400 to-amber-600 dark:from-amber-500 dark:to-amber-700 rounded-b-sm shadow-sm" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 70%, 0 100%)' }} />
        <div className="w-7 h-10 bg-gradient-to-b from-amber-500 to-amber-700 dark:from-amber-400 dark:to-amber-600 rounded-b-sm shadow-sm" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 70%, 0 100%)' }} />
      </div>
    </div>
  )
}

// Ornate corner ornament SVG component - enhanced with more decorative details
function CornerOrnament({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const transforms: Record<string, string> = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1,-1)',
  }

  return (
    <svg
      className="absolute w-32 h-32 text-amber-400/20 dark:text-amber-500/15 print:text-amber-600/25"
      viewBox="0 0 128 128"
      style={{ transform: transforms[position] }}
    >
      {/* Outer L-shape frame */}
      <path d="M0 0 L52 0 L52 3 L3 3 L3 52 L0 52 Z" fill="currentColor" />
      {/* Inner L-shape */}
      <path d="M0 0 L36 0 L36 2 L2 2 L2 36 L0 36 Z" fill="currentColor" opacity="0.6" transform="translate(8,8)" />
      {/* Decorative diamond */}
      <path d="M28 14 L34 28 L28 42 L22 28 Z" fill="currentColor" opacity="0.25" />
      {/* Small dot accents */}
      <circle cx="44" cy="8" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="8" cy="44" r="2" fill="currentColor" opacity="0.3" />
      {/* Decorative curve */}
      <path d="M0 0 Q22 0 22 22" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.2" transform="translate(2,2)" />
      {/* Corner flourish - arrow tip */}
      <path d="M48 0 L52 4 L48 4 Z" fill="currentColor" opacity="0.35" />
      <path d="M0 48 L4 52 L4 48 Z" fill="currentColor" opacity="0.35" />
      {/* Additional ornate details */}
      <path d="M18 4 L22 4 L22 6 L18 6 Z" fill="currentColor" opacity="0.15" />
      <path d="M4 18 L4 22 L6 22 L6 18 Z" fill="currentColor" opacity="0.15" />
      {/* Scrolled flourish */}
      <path d="M10 10 Q16 10 16 16 Q16 22 10 22" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.15" />
      {/* Tiny decorative circles */}
      <circle cx="14" cy="14" r="1" fill="currentColor" opacity="0.2" />
      <circle cx="20" cy="8" r="0.8" fill="currentColor" opacity="0.15" />
      <circle cx="8" cy="20" r="0.8" fill="currentColor" opacity="0.15" />
      {/* Animated sparkle dot at corner */}
      <motion.circle
        cx="4"
        cy="4"
        r="1.5"
        fill="currentColor"
        opacity={0.3}
        animate={{ opacity: [0.1, 0.4, 0.1], r: [1, 2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export function CompletionCertificate() {
  const { completedTopics, quizScores, longestStreak } = useAppStore()
  const [isVisible, setIsVisible] = useState(false)

  const totalTopics = Object.keys(topics).length
  const completedCount = completedTopics.size
  const quizzesPassed = Object.values(quizScores).filter(s => s >= 60).length
  const avgScore = Object.values(quizScores).length > 0
    ? Math.round(Object.values(quizScores).reduce((a, b) => a + b, 0) / Object.values(quizScores).length)
    : 0

  useEffect(() => {
    setIsVisible(completedCount >= 20)
  }, [completedCount])

  const handlePrint = () => {
    window.print()
  }

  if (!isVisible) return null

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 print:p-0">
      <CongratulationsBanner />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative print:shadow-none"
      >
        {/* Decorative outer border - triple line with enhanced glow */}
        <div className="absolute -inset-4 rounded-xl border-[3px] border-amber-400/40 dark:border-amber-500/30 print:border-amber-600" />
        <div className="absolute -inset-[8px] rounded-xl border border-amber-300/20 dark:border-amber-400/15 print:border-amber-500" />
        <div className="absolute -inset-[12px] rounded-xl border border-amber-200/10 dark:border-amber-300/10 print:border-amber-400" />
        {/* Subtle glow on outer border */}
        <motion.div
          className="absolute -inset-4 rounded-xl pointer-events-none"
          style={{ boxShadow: '0 0 30px 5px rgba(245,158,11,0.08)' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Certificate card */}
        <div className="relative bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-50 dark:from-amber-950/30 dark:via-yellow-950/20 dark:to-amber-950/30 rounded-xl border-2 border-amber-300/60 dark:border-amber-500/40 overflow-hidden print:border-amber-600 print:dark:border-amber-600 print:bg-white print:from-white print:via-white print:to-white">

          {/* Paper texture background effect */}
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] print:opacity-[0.02]"
            style={{
              backgroundImage: `
                radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0),
                linear-gradient(90deg, transparent 49.5%, currentColor 49.5%, currentColor 50.5%, transparent 50.5%),
                linear-gradient(0deg, transparent 49.5%, currentColor 49.5%, currentColor 50.5%, transparent 50.5%)
              `,
              backgroundSize: '24px 24px, 60px 60px, 60px 60px',
            }}
          />

          {/* Decorative corner ornaments */}
          <div className="absolute top-3 left-3"><CornerOrnament position="tl" /></div>
          <div className="absolute top-3 right-3"><CornerOrnament position="tr" /></div>
          <div className="absolute bottom-3 left-3"><CornerOrnament position="bl" /></div>
          <div className="absolute bottom-3 right-3"><CornerOrnament position="br" /></div>

          {/* Decorative inner border */}
          <div className="absolute inset-8 rounded-lg border border-amber-300/25 dark:border-amber-500/15 print:border-amber-500/40" />

          {/* Decorative top/bottom pattern bands - enhanced */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent print:via-amber-600/40" />
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent print:via-amber-600/40" />
          {/* Side accent lines */}
          <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-amber-400/15 to-transparent print:via-amber-600/20" />
          <div className="absolute top-0 right-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-amber-400/15 to-transparent print:via-amber-600/20" />

          {/* Content */}
          <div className="relative p-6 sm:p-10 print:p-8">
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 mb-4"
              >
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400 print:bg-amber-600" />
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Award className="h-10 w-10 text-amber-500 print:text-amber-700" />
                </motion.div>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-400 print:bg-amber-600" />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-700 dark:from-amber-400 dark:via-yellow-300 dark:to-amber-400 bg-clip-text text-transparent print:bg-none print:text-amber-800"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Certificate of Completion
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="h-0.5 w-48 mx-auto mt-3 bg-gradient-to-r from-transparent via-amber-400 to-transparent print:bg-amber-600"
              />
              {/* Decorative sub-line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="h-px w-32 mx-auto mt-1.5 bg-gradient-to-r from-transparent via-amber-300/50 to-transparent print:bg-amber-500/50"
              />
            </div>

            {/* Body text with gradient student name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center mb-8"
            >
              <p className="text-sm sm:text-base text-amber-800/70 dark:text-amber-200/70 print:text-amber-700 italic" style={{ fontFamily: 'Georgia, serif' }}>
                This certifies that
              </p>
              {/* Gradient student name area with decorative underline */}
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
                className="text-2xl sm:text-3xl font-bold mt-3 mb-1 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 dark:from-amber-300 dark:via-yellow-200 dark:to-amber-300 bg-clip-text text-transparent print:bg-none print:text-amber-900"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                RoboLearn Scholar
              </motion.p>
              {/* Decorative underline flourish */}
              <svg className="w-48 h-3 mx-auto text-amber-400/50 dark:text-amber-300/40 print:text-amber-500" viewBox="0 0 200 12">
                <path d="M0 6 Q50 0, 100 6 Q150 12, 200 6" fill="none" stroke="currentColor" strokeWidth="1" />
                <motion.path
                  d="M0 6 Q50 0, 100 6 Q150 12, 200 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity={0.3}
                  strokeDasharray="4,4"
                  animate={{ strokeDashoffset: [0, 8] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              </svg>
              <p className="text-sm text-amber-800/60 dark:text-amber-200/60 print:text-amber-600 mt-3 italic" style={{ fontFamily: 'Georgia, serif' }}>
                has successfully completed the
              </p>
              <p className="text-lg sm:text-xl font-bold text-amber-900 dark:text-amber-100 print:text-amber-900 mt-2" style={{ fontFamily: 'Georgia, serif' }}>
                Automation &amp; Robotics Learning Program
              </p>
              <p className="text-sm text-amber-800/60 dark:text-amber-200/60 print:text-amber-600 mt-2 italic" style={{ fontFamily: 'Georgia, serif' }}>
                on the RoboLearn Interactive Platform
              </p>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 max-w-2xl mx-auto"
            >
              {[
                { icon: <CheckCircle2 className="h-5 w-5 text-amber-600 dark:text-amber-400 print:text-amber-700 mx-auto mb-1" />, value: `${completedCount}/${totalTopics}`, label: 'Topics Completed' },
                { icon: <BarChart3 className="h-5 w-5 text-amber-600 dark:text-amber-400 print:text-amber-700 mx-auto mb-1" />, value: `${quizzesPassed}`, label: 'Quizzes Passed' },
                { icon: <Award className="h-5 w-5 text-amber-600 dark:text-amber-400 print:text-amber-700 mx-auto mb-1" />, value: `${avgScore}%`, label: 'Avg Score' },
                { icon: <Flame className="h-5 w-5 text-amber-600 dark:text-amber-400 print:text-amber-700 mx-auto mb-1" />, value: `${longestStreak}`, label: 'Longest Streak' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + i * 0.1 }}
                  className="text-center p-3 rounded-lg bg-white/50 dark:bg-white/5 border border-amber-200/40 dark:border-amber-500/20 print:bg-amber-50/50 print:border-amber-300"
                >
                  {stat.icon}
                  <p className="text-lg font-bold text-amber-800 dark:text-amber-200 print:text-amber-900">{stat.value}</p>
                  <p className="text-[10px] text-amber-700/60 dark:text-amber-300/60 print:text-amber-600">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Date and seal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-lg mx-auto"
            >
              {/* Date */}
              <div className="flex items-center gap-2 text-amber-700/60 dark:text-amber-300/60 print:text-amber-600">
                <Calendar className="h-4 w-4" />
                <span className="text-sm italic" style={{ fontFamily: 'Georgia, serif' }}>{today}</span>
              </div>

              {/* Gold seal with animated shine */}
              <GoldSeal />
            </motion.div>

            {/* Print button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="flex justify-center mt-10 print:hidden"
            >
              <Button
                onClick={handlePrint}
                className="gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300"
              >
                <Printer className="h-4 w-4" />
                Print Certificate
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Print-specific styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          section.print\\:p-0,
          section.print\\:p-0 * {
            visibility: visible;
          }
          section.print\\:p-0 {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </section>
  )
}
