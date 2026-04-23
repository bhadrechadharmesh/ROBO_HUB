'use client'

import { useState, useEffect, useCallback } from 'react'
import { Lightbulb, X, RefreshCw, BookOpen } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/lib/store'

interface Tip {
  text: string
  topic: string
  moduleColor: string
}

const moduleColors: Record<string, string> = {
  'intro': 'emerald',
  'intro-classification': 'emerald',
  'components-arms': 'teal',
  'components-locomotion': 'teal',
  'components-end-effectors': 'teal',
  'motion-analysis': 'cyan',
  'motion-transformations': 'cyan',
  'kinematics-dh-notation': 'sky',
  'kinematics-forward': 'sky',
  'kinematics-inverse': 'sky',
  'trajectory-planning': 'amber',
  'trajectory-obstacle': 'amber',
  'actuators-motors': 'orange',
  'actuators-sensors': 'orange',
  'actuators-position-sensors': 'orange',
  'embedded-avr': 'rose',
  'embedded-interfacing': 'rose',
  'embedded-communication': 'rose',
  'embedded-pwm': 'rose',
}

const colorMap: Record<string, { bg: string; border: string; text: string; glow: string; dot: string; gradient: string; light: string; ring: string }> = {
  'emerald': {
    bg: 'from-emerald-50 via-white to-teal-50 dark:from-emerald-950/30 dark:via-card dark:to-teal-950/30',
    border: 'border-l-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
    glow: 'shadow-emerald-500/20',
    dot: 'bg-emerald-500',
    gradient: 'from-emerald-400 via-emerald-500 to-teal-500',
    light: '#10b981',
    ring: 'ring-emerald-500/20',
  },
  'teal': {
    bg: 'from-teal-50 via-white to-cyan-50 dark:from-teal-950/30 dark:via-card dark:to-cyan-950/30',
    border: 'border-l-teal-500',
    text: 'text-teal-700 dark:text-teal-300',
    glow: 'shadow-teal-500/20',
    dot: 'bg-teal-500',
    gradient: 'from-teal-400 via-teal-500 to-cyan-500',
    light: '#14b8a6',
    ring: 'ring-teal-500/20',
  },
  'cyan': {
    bg: 'from-cyan-50 via-white to-sky-50 dark:from-cyan-950/30 dark:via-card dark:to-sky-950/30',
    border: 'border-l-cyan-500',
    text: 'text-cyan-700 dark:text-cyan-300',
    glow: 'shadow-cyan-500/20',
    dot: 'bg-cyan-500',
    gradient: 'from-cyan-400 via-cyan-500 to-sky-500',
    light: '#06b6d4',
    ring: 'ring-cyan-500/20',
  },
  'sky': {
    bg: 'from-sky-50 via-white to-blue-50 dark:from-sky-950/30 dark:via-card dark:to-blue-950/30',
    border: 'border-l-sky-500',
    text: 'text-sky-700 dark:text-sky-300',
    glow: 'shadow-sky-500/20',
    dot: 'bg-sky-500',
    gradient: 'from-sky-400 via-sky-500 to-blue-500',
    light: '#0ea5e9',
    ring: 'ring-sky-500/20',
  },
  'amber': {
    bg: 'from-amber-50 via-white to-yellow-50 dark:from-amber-950/30 dark:via-card dark:to-yellow-950/30',
    border: 'border-l-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
    glow: 'shadow-amber-500/20',
    dot: 'bg-amber-500',
    gradient: 'from-amber-400 via-amber-500 to-yellow-500',
    light: '#f59e0b',
    ring: 'ring-amber-500/20',
  },
  'orange': {
    bg: 'from-orange-50 via-white to-amber-50 dark:from-orange-950/30 dark:via-card dark:to-amber-950/30',
    border: 'border-l-orange-500',
    text: 'text-orange-700 dark:text-orange-300',
    glow: 'shadow-orange-500/20',
    dot: 'bg-orange-500',
    gradient: 'from-orange-400 via-orange-500 to-amber-500',
    light: '#f97316',
    ring: 'ring-orange-500/20',
  },
  'rose': {
    bg: 'from-rose-50 via-white to-pink-50 dark:from-rose-950/30 dark:via-card dark:to-pink-950/30',
    border: 'border-l-rose-500',
    text: 'text-rose-700 dark:text-rose-300',
    glow: 'shadow-rose-500/20',
    dot: 'bg-rose-500',
    gradient: 'from-rose-400 via-rose-500 to-pink-500',
    light: '#f43f5e',
    ring: 'ring-rose-500/20',
  },
}

const rawTips = [
  { text: 'The D-H convention uses 4 parameters (θ, d, a, α) to describe the relationship between adjacent link frames.', topic: 'kinematics-dh-notation' },
  { text: 'A 2-link planar arm has 2 DOF. To reach any point in its workspace, you need at least 2 joints.', topic: 'kinematics-forward' },
  { text: 'PWM (Pulse Width Modulation) controls motor speed by varying the duty cycle of a square wave signal.', topic: 'embedded-pwm' },
  { text: 'The homogeneous transformation matrix combines rotation (3×3) and translation (3×1) into a single 4×4 matrix.', topic: 'motion-transformations' },
  { text: 'SCARA robots are optimized for pick-and-place operations due to their high speed and rigidity in the vertical axis.', topic: 'intro-classification' },
  { text: 'Incremental encoders measure relative position changes, while absolute encoders give the actual position directly.', topic: 'actuators-position-sensors' },
  { text: 'The A* algorithm finds the shortest path using a heuristic function h(n) that estimates the cost to the goal.', topic: 'trajectory-obstacle' },
  { text: 'AVR microcontrollers use Harvard architecture with separate memory spaces for program and data.', topic: 'embedded-avr' },
  { text: 'Forward kinematics maps joint space → task space. Inverse kinematics maps task space → joint space.', topic: 'kinematics-inverse' },
  { text: 'Electric actuators offer high precision, hydraulic actuators provide high force, and pneumatic actuators are simple and fast.', topic: 'components-locomotion' },
  { text: 'In robotics, a manipulator workspace is the set of all points reachable by the end-effector.', topic: 'components-arms' },
  { text: 'I2C is a 2-wire serial protocol (SDA + SCL) that supports multiple devices on the same bus with unique addresses.', topic: 'embedded-communication' },
  { text: 'The three laws of robotics were formulated by Isaac Asimov in 1942 in his short story "Runaround".', topic: 'intro' },
  { text: 'Cubic trajectory planning ensures continuous velocity at waypoints, while quintic planning also ensures continuous acceleration.', topic: 'trajectory-planning' },
  { text: 'End effectors are the "hands" of a robot — they can be grippers, welders, spray guns, or sensors.', topic: 'components-end-effectors' },
]

const tips: Tip[] = rawTips.map(t => ({
  ...t,
  moduleColor: moduleColors[t.topic] || 'amber',
}))

// Lightbulb glow rays component
function LightbulbRays({ color }: { color: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 36 36">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <motion.line
          key={angle}
          x1="18"
          y1="18"
          x2={18 + Math.cos((angle * Math.PI) / 180) * 18}
          y2={18 + Math.sin((angle * Math.PI) / 180) * 18}
          stroke={color}
          strokeWidth="0.5"
          strokeLinecap="round"
          initial={{ opacity: 0, pathLength: 0 }}
          animate={{
            opacity: [0, 0.4, 0],
            pathLength: [0, 0.6, 0],
          }}
          transition={{
            duration: 2.5,
            delay: i * 0.15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  )
}

export function TipOfTheDay() {
  const [isVisible, setIsVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [tipIndex, setTipIndex] = useState(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    )
    return dayOfYear % tips.length
  })
  const [isRotating, setIsRotating] = useState(false)
  const [tipDirection, setTipDirection] = useState<'left' | 'right'>('right')
  const { setCurrentTopic } = useAppStore()

  useEffect(() => {
    // Show tip after 2 seconds
    const timer = setTimeout(() => setIsVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const nextTip = useCallback(() => {
    setTipDirection('right')
    setIsRotating(true)
    setTimeout(() => {
      setTipIndex(prev => (prev + 1) % tips.length)
      setIsRotating(false)
    }, 200)
  }, [])

  const prevTip = useCallback(() => {
    setTipDirection('left')
    setIsRotating(true)
    setTimeout(() => {
      setTipIndex(prev => (prev - 1 + tips.length) % tips.length)
      setIsRotating(false)
    }, 200)
  }, [])

  const goToTipTopic = useCallback(() => {
    setCurrentTopic(tips[tipIndex].topic as Parameters<typeof setCurrentTopic>[0])
  }, [tipIndex, setCurrentTopic])

  if (dismissed) return null

  const currentTip = tips[tipIndex]
  const colors = colorMap[currentTip.moduleColor] || colorMap['amber']

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 py-4"
        >
          {/* Floating animation wrapper */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className={`relative bg-gradient-to-r ${colors.bg} border border-border/60 rounded-xl overflow-hidden shadow-sm ${colors.glow}`}>
              {/* Gradient left border matching module color */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${colors.gradient}`} />

              {/* Subtle glow on left border */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-6 pointer-events-none"
                style={{ background: `linear-gradient(to right, ${colors.light}15, transparent)` }}
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Background decorative dots */}
              <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                backgroundSize: '16px 16px',
              }} />

              <div className="flex items-start gap-3 relative p-4 pl-5">
                {/* Lightbulb with animated glow and rays */}
                <div className="relative shrink-0">
                  {/* Glow pulse behind the icon */}
                  <motion.div
                    className="absolute -inset-2 rounded-xl"
                    style={{ backgroundColor: colors.light }}
                    animate={{
                      opacity: [0.08, 0.2, 0.08],
                      scale: [1, 1.15, 1],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  {/* Light rays */}
                  <LightbulbRays color={colors.light} />
                  <div className={`relative h-10 w-10 rounded-lg bg-gradient-to-br ${colors.bg} flex items-center justify-center ring-1 ${colors.ring}`}>
                    <motion.div
                      animate={{ opacity: [1, 0.6, 1], scale: [1, 0.95, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Lightbulb className={`h-5 w-5 ${colors.text}`} />
                    </motion.div>
                  </div>
                </div>

                {/* Tip content with crossfade */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className={`text-xs font-semibold ${colors.text}`}>Tip of the Day</p>
                    {/* Tip number indicator */}
                    <span className="text-[10px] text-muted-foreground font-mono bg-muted/50 px-1.5 py-0.5 rounded">
                      #{tipIndex + 1} of {tips.length}
                    </span>
                  </div>
                  <AnimatePresence mode="wait" custom={tipDirection}>
                    <motion.p
                      key={tipIndex}
                      custom={tipDirection}
                      initial={{ opacity: 0, x: tipDirection === 'right' ? 20 : -20, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: tipDirection === 'right' ? -20 : 20, filter: 'blur(4px)' }}
                      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="text-sm text-foreground/80 leading-relaxed"
                    >
                      {currentTip.text}
                    </motion.p>
                  </AnimatePresence>
                  {/* Go to topic link */}
                  <button
                    onClick={goToTipTopic}
                    className={`mt-1.5 inline-flex items-center gap-1 text-[10px] font-medium ${colors.text} opacity-70 hover:opacity-100 transition-all duration-200 hover:translate-x-0.5`}
                  >
                    <BookOpen className="h-3 w-3" />
                    Explore this topic
                  </button>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-1 shrink-0">
                  {/* Previous Tip button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prevTip}
                    className="h-7 w-7 rounded-md hover:bg-muted/50 flex items-center justify-center transition-colors"
                    aria-label="Previous tip"
                  >
                    <motion.div
                      animate={{ rotate: isRotating && tipDirection === 'left' ? -360 : 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-muted-foreground" style={{ transform: 'scaleX(-1)' }} />
                    </motion.div>
                  </motion.button>
                  {/* Next Tip button with rotation animation */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={nextTip}
                    className="h-7 w-7 rounded-md hover:bg-muted/50 flex items-center justify-center transition-colors"
                    aria-label="Next tip"
                  >
                    <motion.div
                      animate={{ rotate: isRotating && tipDirection === 'right' ? 360 : 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-muted-foreground" />
                    </motion.div>
                  </motion.button>
                  {/* Dismiss button */}
                  <button
                    onClick={() => setDismissed(true)}
                    className="h-7 w-7 rounded-md hover:bg-muted/50 flex items-center justify-center transition-colors"
                    aria-label="Dismiss tip"
                  >
                    <X className="h-3.5 w-3.5 text-muted-foreground/60" />
                  </button>
                </div>
              </div>

              {/* Tip progress dots at bottom */}
              <div className="flex items-center justify-center gap-1 pb-2">
                {tips.map((_, i) => (
                  <motion.button
                    key={i}
                    onClick={() => {
                      setTipDirection(i > tipIndex ? 'right' : 'left')
                      setIsRotating(true)
                      setTimeout(() => {
                        setTipIndex(i)
                        setIsRotating(false)
                      }, 200)
                    }}
                    whileHover={{ scale: 1.4 }}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === tipIndex
                        ? `w-4 bg-gradient-to-r ${colors.gradient}`
                        : 'w-1 bg-muted-foreground/20 hover:bg-muted-foreground/40'
                    }`}
                    aria-label={`Go to tip ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
