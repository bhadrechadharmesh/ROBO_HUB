'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  BookOpen, Calculator, Lightbulb, ChevronDown, ChevronRight, Copy, Check
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface FormulaGroup {
  title: string
  module: string
  color: string
  formulas: Array<{
    name: string
    formula: string
    description: string
  }>
}

const FORMULA_GROUPS: FormulaGroup[] = [
  {
    title: 'Rotation Matrices',
    module: 'Motion Analysis',
    color: 'cyan',
    formulas: [
      { name: 'Rotation about X', formula: 'Rx(θ) = [[1,0,0],[0,cosθ,-sinθ],[0,sinθ,cosθ]]', description: 'Rotate angle θ around the X-axis' },
      { name: 'Rotation about Y', formula: 'Ry(θ) = [[cosθ,0,sinθ],[0,1,0],[-sinθ,0,cosθ]]', description: 'Rotate angle θ around the Y-axis' },
      { name: 'Rotation about Z', formula: 'Rz(θ) = [[cosθ,-sinθ,0],[sinθ,cosθ,0],[0,0,1]]', description: 'Rotate angle θ around the Z-axis' },
      { name: 'Determinant', formula: 'det(R) = 1', description: 'Rotation matrices are orthogonal with determinant 1' },
    ]
  },
  {
    title: 'Homogeneous Transformations',
    module: 'Motion Analysis',
    color: 'cyan',
    formulas: [
      { name: 'Transform Matrix', formula: 'T = [[R, p],[0, 1]]', description: '4x4 homogeneous transformation combining rotation R and translation p' },
      { name: 'Translation', formula: 'Trans(a,b,c) = [[I, [a,b,c]ᵀ],[0, 1]]', description: 'Pure translation by vector [a,b,c]' },
      { name: 'Composition', formula: 'T_total = T₁ · T₂', description: 'Multiply transformation matrices to combine' },
      { name: 'Inverse', formula: 'T⁻¹ = [[Rᵀ, -Rᵀp],[0, 1]]', description: 'Inverse of homogeneous transform' },
    ]
  },
  {
    title: 'D-H Parameters',
    module: 'Manipulator Kinematics',
    color: 'sky',
    formulas: [
      { name: 'D-H Transform', formula: 'Aᵢ = Rot(z,θᵢ)·Trans(0,0,dᵢ)·Trans(aᵢ,0,0)·Rot(x,αᵢ)', description: 'Standard D-H transformation for link i' },
      { name: 'Parameters', formula: 'θᵢ, dᵢ, aᵢ, αᵢ', description: 'Joint angle, link offset, link length, link twist' },
      { name: 'A Matrix', formula: 'Aᵢ = [[cθᵢ,-sθᵢcαᵢ,sθᵢsαᵢ,aᵢcθᵢ],[sθᵢ,cθᵢcαᵢ,-cθᵢsαᵢ,aᵢsθᵢ],[0,sαᵢ,cαᵢ,dᵢ],[0,0,0,1]]', description: 'Full 4x4 D-H transformation matrix' },
    ]
  },
  {
    title: 'Forward Kinematics',
    module: 'Manipulator Kinematics',
    color: 'sky',
    formulas: [
      { name: 'FK Equation', formula: 'T₀ₙ = A₁·A₂·...·Aₙ', description: 'End-effector position from joint parameters' },
      { name: '2-Link Planar', formula: 'x = l₁cosθ₁ + l₂cos(θ₁+θ₂), y = l₁sinθ₁ + l₂sin(θ₁+θ₂)', description: 'Position of 2-link planar arm end-effector' },
      { name: 'Workspace', formula: 'l₂ ≤ r ≤ l₁+l₂', description: 'Reachable workspace radius for 2-link arm' },
    ]
  },
  {
    title: 'Inverse Kinematics',
    module: 'Manipulator Kinematics',
    color: 'sky',
    formulas: [
      { name: '2-Link IK', formula: 'θ₂ = atan2(±√(1-c₂²), c₂), c₂ = (x²+y²-l₁²-l₂²)/(2l₁l₂)', description: 'Analytical IK for 2-link planar arm' },
      { name: 'Elbow Up/Down', formula: 'θ₂ = ±atan2(√(1-c₂²), c₂)', description: 'Two solutions: elbow up (+) and elbow down (-)' },
      { name: 'θ₁ Solution', formula: 'θ₁ = atan2(y,x) - atan2(l₂s₂, l₁+l₂c₂)', description: 'First joint angle for 2-link arm' },
    ]
  },
  {
    title: 'Trajectory Planning',
    module: 'Trajectory Planning',
    color: 'amber',
    formulas: [
      { name: 'Cubic Polynomial', formula: 'q(t) = a₀ + a₁t + a₂t² + a₃t³', description: 'Smooth trajectory with position and velocity constraints' },
      { name: 'Coefficients', formula: 'a₀=q₀, a₁=v₀, a₂=3(qf-q₀)/tf²-2v₀/tf-vf/tf, a₃=-2(qf-q₀)/tf³+(v₀+vf)/tf²', description: 'Solving for boundary conditions' },
      { name: 'Linear Segment', formula: 'q(t) = q₀ + (qf-q₀)/tf · t', description: 'Simple linear interpolation between points' },
    ]
  },
  {
    title: 'PWM & Embedded',
    module: 'Embedded Systems',
    color: 'rose',
    formulas: [
      { name: 'Duty Cycle', formula: 'D = Ton / (Ton + Toff) × 100%', description: 'Percentage of time signal is HIGH' },
      { name: 'PWM Frequency', formula: 'f = 1 / T = 1 / (Ton + Toff)', description: 'Frequency of PWM signal' },
      { name: 'Average Voltage', formula: 'Vavg = D × Vmax', description: 'Average output voltage of PWM signal' },
      { name: 'ADC Resolution', formula: 'Step = Vref / 2ⁿ', description: 'Resolution for n-bit ADC with reference voltage Vref' },
      { name: 'Baud Rate', formula: 'UBRR = fosc/(16·BAUD) - 1', description: 'USART baud rate register value for AVR' },
    ]
  },
]

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  'cyan': { bg: 'bg-cyan-500/10', text: 'text-cyan-600 dark:text-cyan-400', border: 'border-cyan-500/20' },
  'sky': { bg: 'bg-sky-500/10', text: 'text-sky-600 dark:text-sky-400', border: 'border-sky-500/20' },
  'amber': { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-500/20' },
  'rose': { bg: 'bg-rose-500/10', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-500/20' },
}

export function QuickReference() {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set())
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null)

  const toggleGroup = (title: string) => {
    setExpandedGroups(prev => {
      const next = new Set(prev)
      if (next.has(title)) {
        next.delete(title)
      } else {
        next.add(title)
      }
      return next
    })
  }

  const copyFormula = (formula: string, idx: string) => {
    navigator.clipboard.writeText(formula).catch(() => {})
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 1500)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 rounded-full px-3 py-1 mb-3 border border-amber-500/10">
          <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
          <span className="text-xs font-medium text-amber-600 dark:text-amber-400">Quick Reference</span>
        </div>
        <h2 className="text-2xl font-bold">Formula Cheat Sheet</h2>
        <p className="text-sm text-muted-foreground mt-1">Essential formulas for exams and problem-solving</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FORMULA_GROUPS.map((group, gIdx) => {
          const colors = colorMap[group.color]
          const isExpanded = expandedGroups.has(group.title)

          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gIdx * 0.05, duration: 0.3 }}
            >
              <Card className={`overflow-hidden ${colors.border}`}>
                <CardHeader
                  className="cursor-pointer p-4 hover:bg-muted/30 transition-colors"
                  onClick={() => toggleGroup(group.title)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`h-8 w-8 rounded-lg ${colors.bg} flex items-center justify-center ${colors.text}`}>
                        <Calculator className="h-4 w-4" />
                      </div>
                      <div>
                        <CardTitle className="text-sm">{group.title}</CardTitle>
                        <p className="text-[10px] text-muted-foreground">{group.module} · {group.formulas.length} formulas</p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </motion.div>
                  </div>
                </CardHeader>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <CardContent className="px-4 pb-4 pt-0 space-y-2">
                        {group.formulas.map((f, fIdx) => {
                          const copyIdx = `${gIdx}-${fIdx}`
                          return (
                            <div
                              key={fIdx}
                              className="rounded-lg border bg-muted/20 p-3 group"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-semibold mb-1">{f.name}</p>
                                  <div className="font-mono text-[11px] text-foreground/90 bg-background/50 rounded px-2 py-1.5 border break-all">
                                    {f.formula}
                                  </div>
                                  <p className="text-[10px] text-muted-foreground mt-1.5">{f.description}</p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 w-7 p-0 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => copyFormula(f.formula, copyIdx)}
                                >
                                  {copiedIdx === copyIdx ? (
                                    <Check className="h-3 w-3 text-emerald-500" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </CardContent>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
