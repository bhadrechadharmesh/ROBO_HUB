'use client'

import { motion } from 'framer-motion'
import { useEffect, useState, useId } from 'react'

interface ProgressRingProps {
  progress: number // 0 to 100
  size?: number
  strokeWidth?: number
  color?: string // tailwind color name like 'emerald', 'teal', etc.
  className?: string
  showPercentage?: boolean
}

const colorMap: Record<string, string> = {
  emerald: '#10b981',
  teal: '#14b8a6',
  cyan: '#06b6d4',
  sky: '#0ea5e9',
  amber: '#f59e0b',
  orange: '#f97316',
  rose: '#f43f5e',
  violet: '#8b5cf6',
}

const gradientEndMap: Record<string, string> = {
  emerald: '#06b6d4',
  teal: '#06b6d4',
  cyan: '#0ea5e9',
  sky: '#8b5cf6',
  amber: '#f97316',
  orange: '#f43f5e',
  rose: '#8b5cf6',
  violet: '#ec4899',
}

const bgColorMap: Record<string, string> = {
  emerald: 'rgba(16,185,129,0.15)',
  teal: 'rgba(20,184,166,0.15)',
  cyan: 'rgba(6,182,212,0.15)',
  sky: 'rgba(14,165,233,0.15)',
  amber: 'rgba(245,158,11,0.15)',
  orange: 'rgba(249,115,22,0.15)',
  rose: 'rgba(244,63,94,0.15)',
  violet: 'rgba(139,92,246,0.15)',
}

// Animated percentage counter that counts up from 0
function AnimatedCounter({ target, duration = 1200 }: { target: number; duration?: number }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease out cubic
      setCurrent(Math.round(eased * target))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    // Delay to sync with ring animation
    const timeout = setTimeout(() => {
      requestAnimationFrame(animate)
    }, 200)
    return () => clearTimeout(timeout)
  }, [target, duration])

  return <>{current}</>
}

// Completion particle
function CompletionParticle({ index, total, color, size }: { index: number; total: number; color: string; size: number }) {
  const angle = (index / total) * 360
  const distance = size * 0.35 + (index % 3) * 4
  const rad = (angle * Math.PI) / 180
  const endX = Math.cos(rad) * distance
  const endY = Math.sin(rad) * distance
  const particleSize = 2 + (index % 3)

  return (
    <motion.circle
      cx={0} cy={0} r={particleSize}
      fill={color}
      initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
      animate={{
        x: endX,
        y: endY,
        opacity: [0, 1, 1, 0],
        scale: [0, 1.2, 1, 0.5],
      }}
      transition={{
        duration: 1,
        delay: index * 0.04,
        ease: 'easeOut',
      }}
    />
  )
}

export function ProgressRing({
  progress,
  size = 48,
  strokeWidth = 4,
  color = 'emerald',
  className = '',
  showPercentage = true,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const clampedProgress = Math.min(100, Math.max(0, progress))
  const strokeColor = colorMap[color] || colorMap.emerald
  const gradientEnd = gradientEndMap[color] || gradientEndMap.emerald
  const bgColor = bgColorMap[color] || bgColorMap.emerald
  const isComplete = clampedProgress >= 100

  // Generate unique gradient ID using React's useId for SSR consistency
  const uniqueId = useId()
  const gradientId = `grad-${color}-${uniqueId.replace(/:/g, '')}`
  const glowId = `glow-${color}-${uniqueId.replace(/:/g, '')}g`

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        <defs>
          {/* Animated gradient */}
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeColor}>
              <animate
                attributeName="stopColor"
                values={`${strokeColor}; ${gradientEnd}; ${strokeColor}`}
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor={gradientEnd}>
              <animate
                attributeName="stopColor"
                values={`${gradientEnd}; ${strokeColor}; ${gradientEnd}`}
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>

          {/* Glow filter */}
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={strokeWidth * 0.8} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />

        {/* Glow layer behind progress */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth + 4}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference, opacity: 0.15 }}
          animate={{
            strokeDashoffset: circumference * (1 - clampedProgress / 100),
            opacity: 0.15,
          }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          filter={`url(#${glowId})`}
        />

        {/* Progress circle with animated gradient */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - clampedProgress / 100) }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
        />

        {/* Completion particles */}
        {isComplete && (
          <g transform={`translate(${size / 2}, ${size / 2})`}>
            {Array.from({ length: 8 }).map((_, i) => (
              <CompletionParticle key={i} index={i} total={8} color={strokeColor} size={size} />
            ))}
          </g>
        )}
      </svg>

      {showPercentage && (
        <motion.span
          className="absolute inset-0 flex items-center justify-center font-semibold text-muted-foreground"
          style={{ fontSize: size * 0.22 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <AnimatedCounter target={Math.round(clampedProgress)} />%
        </motion.span>
      )}
    </div>
  )
}
