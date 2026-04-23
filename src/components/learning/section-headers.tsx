'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

// Animated section header with draw-in underline
export function SectionHeader({
  title,
  subtitle,
  icon,
  className = '',
}: {
  title: string
  subtitle?: string
  icon?: React.ReactNode
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className={`text-center mb-8 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center gap-2.5 mb-2"
      >
        {icon && (
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            {icon}
          </div>
        )}
        <h2 className="text-2xl font-bold">{title}</h2>
      </motion.div>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-sm text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
      {/* Animated underline that draws in from left to right */}
      <motion.div
        className="mx-auto mt-3 h-[2px] rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        style={{ transformOrigin: 'left', maxWidth: 120 }}
      />
    </div>
  )
}

// Left-aligned section header with underline (for non-centered sections)
export function SectionHeaderLeft({
  title,
  subtitle,
  icon,
  className = '',
}: {
  title: string
  subtitle?: string
  icon?: React.ReactNode
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className={`mb-5 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2"
      >
        {icon && (
          <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            {icon}
          </div>
        )}
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xs text-muted-foreground"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </motion.div>
      {/* Animated underline */}
      <motion.div
        className="mt-2 h-[2px] rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        style={{ transformOrigin: 'left', maxWidth: 80 }}
      />
    </div>
  )
}
