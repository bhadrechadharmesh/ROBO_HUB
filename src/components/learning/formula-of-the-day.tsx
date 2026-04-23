'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Brain, Sparkles, ArrowRight, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import { useMemo, useCallback } from 'react'

interface Formula {
  name: string
  notation: string
  explanation: string
}

const formulas: Formula[] = [
  {
    name: 'Rotation Matrix (2D)',
    notation: 'R(θ) = [ cos θ  −sin θ ]\n         [ sin θ   cos θ ]',
    explanation: 'Rotates a 2D vector by angle θ about the origin. Fundamental to describing joint rotations in planar manipulators and coordinate frame transformations.',
  },
  {
    name: 'Homogeneous Transformation',
    notation: 'T = [ R  d ]\n      [ 0  1 ]\n\nwhere R is 3×3 rotation,\nd is 3×1 translation vector',
    explanation: 'Combines rotation and translation into a single 4×4 matrix. Essential for computing end-effector pose from base frame in robot kinematics.',
  },
  {
    name: 'D-H Parameters',
    notation: 'Aᵢ = Rot(z,θᵢ)·Trans(z,dᵢ)\n     ·Trans(x,aᵢ)·Rot(x,αᵢ)\n\n4 params: θ, d, a, α',
    explanation: 'Denavit-Hartenberg convention assigns 4 parameters per joint to systematically describe the spatial relationship between consecutive link frames.',
  },
  {
    name: 'Jacobian Matrix',
    notation: 'ẋ = J(q) · q̇\n\nJ = ∂f/∂q  (6×n matrix)',
    explanation: 'Maps joint velocities to end-effector velocities. Critical for resolved-rate motion control, singularity analysis, and force/torque transformation.',
  },
  {
    name: 'Cubic Trajectory Planning',
    notation: 'q(t) = a₀ + a₁t + a₂t² + a₃t³\n\na₀ = q₀\na₁ = 0\na₂ = 3(qf−q₀)/tf²\na₃ = −2(qf−q₀)/tf³',
    explanation: 'Generates a smooth position trajectory between start and end points with zero initial and final velocities, commonly used in point-to-point robot motion.',
  },
  {
    name: 'PWM Duty Cycle',
    notation: 'D = Ton / (Ton + Toff) × 100%\n\nVavg = D × Vsupply',
    explanation: 'Pulse-Width Modulation controls the average voltage delivered to motors and actuators. The duty cycle D determines the effective power output percentage.',
  },
  {
    name: 'Forward Kinematics (2-Link)',
    notation: 'x = l₁cos(θ₁) + l₂cos(θ₁+θ₂)\ny = l₁sin(θ₁) + l₂sin(θ₁+θ₂)\n\nEnd-effector position\nfrom joint angles θ₁, θ₂',
    explanation: 'Computes the end-effector position of a 2-link planar arm given link lengths l₁, l₂ and joint angles θ₁, θ₂. The foundation of manipulator kinematics.',
  },
]

const accentGradients = [
  'from-emerald-500 to-teal-500',
  'from-teal-500 to-cyan-500',
  'from-cyan-500 to-sky-500',
  'from-sky-500 to-blue-500',
  'from-amber-500 to-orange-500',
  'from-orange-500 to-red-500',
  'from-violet-500 to-purple-500',
]

const borderGradients = [
  'from-emerald-500 via-teal-500 to-cyan-500',
  'from-teal-500 via-cyan-500 to-sky-500',
  'from-cyan-500 via-sky-500 to-blue-500',
  'from-sky-500 via-blue-500 to-indigo-500',
  'from-amber-500 via-orange-500 to-red-500',
  'from-orange-500 via-red-500 to-rose-500',
  'from-violet-500 via-purple-500 to-fuchsia-500',
]

function getDayOfYear(): number {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now.getTime() - start.getTime()
  return Math.floor(diff / 86400000)
}

export function FormulaOfTheDay() {
  const dayOfYear = getDayOfYear()
  const formulaIndex = dayOfYear % formulas.length
  const formula = formulas[formulaIndex]

  const accent = accentGradients[formulaIndex]
  const border = borderGradients[formulaIndex]

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const today = useMemo(() => {
    const d = new Date()
    return dayNames[d.getDay()]
  }, [])

  const handleViewAllFormulas = useCallback(() => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: true }))
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
      >
        {/* Gradient border wrapper */}
        <div className={`relative rounded-2xl p-[2px] bg-gradient-to-r ${border}`}>
          <Card className="rounded-2xl border-0 overflow-hidden">
            <CardContent className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <motion.div
                    className={`h-11 w-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-white shadow-lg`}
                    animate={{ scale: [1, 1.08, 1], rotate: [0, 3, -3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Brain className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h2 className="text-lg font-bold">Formula of the Day</h2>
                    <p className="text-xs text-muted-foreground">
                      {today}&apos;s featured formula
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-3 py-1">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs font-bold">
                      {formulaIndex + 1}/{formulas.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Formula Name */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-4"
              >
                <h3 className="text-base font-bold mb-1">
                  {formula.name}
                </h3>
              </motion.div>

              {/* Formula Notation in styled monospace block */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="relative mb-4"
              >
                <div className={`rounded-xl bg-gradient-to-br from-muted/80 to-muted/40 border border-border/50 p-5 relative overflow-hidden`}>
                  {/* Decorative gradient accent in top-right */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${accent} opacity-5 rounded-bl-full`} />
                  <pre className="font-mono text-sm leading-relaxed text-foreground whitespace-pre-wrap relative z-10">
                    {formula.notation}
                  </pre>
                </div>
              </motion.div>

              {/* Explanation */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mb-5"
              >
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {formula.explanation}
                </p>
              </motion.div>

              {/* Footer with View All Formulas button */}
              <div className="flex items-center justify-between pt-3 border-t border-border/30">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <BookOpen className="h-3.5 w-3.5 text-primary/60" />
                  <span>A new formula every day</span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleViewAllFormulas}
                  className="gap-1.5 text-xs rounded-lg"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  View All Formulas
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </section>
  )
}
