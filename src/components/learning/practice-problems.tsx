'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Collapsible, CollapsibleTrigger, CollapsibleContent,
} from '@/components/ui/collapsible'
import {
  Calculator, ChevronDown, CheckCircle2, Circle, Eye, EyeOff,
  ArrowRight, Lightbulb, Trophy, Target,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import { useAppStore, topics, TopicId } from '@/lib/store'

interface PracticeProblem {
  id: string
  title: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  topic: string
  topicId: TopicId
  statement: string
  given: string[]
  solution: string[]
  finalAnswer: string
}

const PROBLEMS: PracticeProblem[] = [
  {
    id: 'pp-1',
    title: 'Rotation Matrix about Z-axis',
    difficulty: 'Beginner',
    topic: 'Homogeneous Transformations',
    topicId: 'motion-transformations',
    statement: 'Find the rotation matrix for a rotation of 30° about the Z-axis.',
    given: ['θ = 30°', 'Rotation axis = Z', 'Rz(θ) = [[cosθ, -sinθ, 0], [sinθ, cosθ, 0], [0, 0, 1]]'],
    solution: [
      'Step 1: Write the rotation matrix about Z formula.',
      'Rz(θ) = [[cosθ, -sinθ, 0], [sinθ, cosθ, 0], [0, 0, 1]]',
      'Step 2: Substitute θ = 30°.',
      'cos(30°) = √3/2 ≈ 0.866, sin(30°) = 0.5',
      'Step 3: Construct the matrix.',
      'Rz(30°) = [[0.866, -0.5, 0], [0.5, 0.866, 0], [0, 0, 1]]',
    ],
    finalAnswer: 'Rz(30°) = [[0.866, -0.5, 0], [0.5, 0.866, 0], [0, 0, 1]]',
  },
  {
    id: 'pp-2',
    title: 'Rotation Matrix about X-axis',
    difficulty: 'Beginner',
    topic: 'Homogeneous Transformations',
    topicId: 'motion-transformations',
    statement: 'Find the rotation matrix for a rotation of 60° about the X-axis.',
    given: ['θ = 60°', 'Rotation axis = X', 'Rx(θ) = [[1, 0, 0], [0, cosθ, -sinθ], [0, sinθ, cosθ]]'],
    solution: [
      'Step 1: Write the rotation matrix about X formula.',
      'Rx(θ) = [[1, 0, 0], [0, cosθ, -sinθ], [0, sinθ, cosθ]]',
      'Step 2: Substitute θ = 60°.',
      'cos(60°) = 0.5, sin(60°) = √3/2 ≈ 0.866',
      'Step 3: Construct the matrix.',
      'Rx(60°) = [[1, 0, 0], [0, 0.5, -0.866], [0, 0.866, 0.5]]',
    ],
    finalAnswer: 'Rx(60°) = [[1, 0, 0], [0, 0.5, -0.866], [0, 0.866, 0.5]]',
  },
  {
    id: 'pp-3',
    title: 'Combined Rotation (Z then X)',
    difficulty: 'Intermediate',
    topic: 'Homogeneous Transformations',
    topicId: 'motion-transformations',
    statement: 'A frame is first rotated 90° about Z, then 90° about X. Find the total rotation matrix.',
    given: ['θz = 90° (first rotation about Z)', 'θx = 90° (second rotation about X)', 'R_total = Rx(θx) · Rz(θz)'],
    solution: [
      'Step 1: Compute Rz(90°).',
      'cos(90°) = 0, sin(90°) = 1',
      'Rz(90°) = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]',
      'Step 2: Compute Rx(90°).',
      'Rx(90°) = [[1, 0, 0], [0, 0, -1], [0, 1, 0]]',
      'Step 3: Multiply R_total = Rx(90°) · Rz(90°).',
      'Row 1: [1·0+0·1+0·0, 1·(-1)+0·0+0·0, 1·0+0·0+0·1] = [0, -1, 0]',
      'Row 2: [0·0+0·1+(-1)·0, 0·(-1)+0·0+(-1)·0, 0·0+0·0+(-1)·1] = [0, 0, -1]',
      'Row 3: [0·0+1·1+0·0, 0·(-1)+1·0+0·0, 0·0+1·0+0·1] = [1, 0, 0]',
    ],
    finalAnswer: 'R_total = [[0, -1, 0], [0, 0, -1], [1, 0, 0]]',
  },
  {
    id: 'pp-4',
    title: 'Forward Kinematics 2-Link Planar Arm',
    difficulty: 'Intermediate',
    topic: 'Forward Kinematics',
    topicId: 'kinematics-forward',
    statement: 'A 2-link planar arm has link lengths l₁ = 4 and l₂ = 3. Find the end-effector position for joint angles θ₁ = 30° and θ₂ = 45°.',
    given: ['l₁ = 4 units', 'l₂ = 3 units', 'θ₁ = 30°', 'θ₂ = 45°', 'x = l₁cosθ₁ + l₂cos(θ₁+θ₂)', 'y = l₁sinθ₁ + l₂sin(θ₁+θ₂)'],
    solution: [
      'Step 1: Write the FK equations for 2-link planar arm.',
      'x = l₁cosθ₁ + l₂cos(θ₁+θ₂)',
      'y = l₁sinθ₁ + l₂sin(θ₁+θ₂)',
      'Step 2: Compute (θ₁+θ₂) = 30° + 45° = 75°.',
      'Step 3: Calculate x-coordinate.',
      'x = 4·cos(30°) + 3·cos(75°)',
      'x = 4(0.866) + 3(0.259) = 3.464 + 0.777 = 4.241',
      'Step 4: Calculate y-coordinate.',
      'y = 4·sin(30°) + 3·sin(75°)',
      'y = 4(0.5) + 3(0.966) = 2.0 + 2.898 = 4.898',
    ],
    finalAnswer: 'End-effector position: x ≈ 4.24, y ≈ 4.90',
  },
  {
    id: 'pp-5',
    title: 'Inverse Kinematics 2-Link Arm',
    difficulty: 'Advanced',
    topic: 'Inverse Kinematics',
    topicId: 'kinematics-inverse',
    statement: 'A 2-link planar arm has l₁ = 5 and l₂ = 4. Find the joint angles to reach point (x, y) = (6, 3).',
    given: ['l₁ = 5 units', 'l₂ = 4 units', 'Target: (x, y) = (6, 3)', 'c₂ = (x²+y²-l₁²-l₂²)/(2l₁l₂)', 'θ₂ = atan2(±√(1-c₂²), c₂)', 'θ₁ = atan2(y,x) - atan2(l₂s₂, l₁+l₂c₂)'],
    solution: [
      'Step 1: Compute c₂.',
      'c₂ = (6²+3²-5²-4²)/(2·5·4)',
      'c₂ = (36+9-25-16)/40 = 4/40 = 0.1',
      'Step 2: Compute θ₂ (elbow down solution).',
      's₂ = √(1-0.01) = √0.99 ≈ 0.995',
      'θ₂ = atan2(0.995, 0.1) ≈ 84.3°',
      'Step 3: Compute θ₁.',
      'θ₁ = atan2(3,6) - atan2(4·0.995, 5+4·0.1)',
      'θ₁ = atan2(3,6) - atan2(3.98, 5.4)',
      'θ₁ = 26.57° - 36.38° = -9.81°',
      'Step 4: Verify by forward kinematics.',
      'x = 5cos(-9.81°) + 4cos(74.49°) ≈ 4.93 + 1.07 ≈ 6.0 ✓',
    ],
    finalAnswer: 'θ₁ ≈ -9.81°, θ₂ ≈ 84.3° (elbow down solution)',
  },
  {
    id: 'pp-6',
    title: 'D-H Parameter Table Construction',
    difficulty: 'Intermediate',
    topic: 'D-H Notation',
    topicId: 'kinematics-dh-notation',
    statement: 'A 2-link planar arm has link lengths a₁ = 3 and a₂ = 2. Construct the D-H parameter table and find the A₁ matrix.',
    given: ['2 revolute joints (θ₁, θ₂ variable)', 'a₁ = 3, a₂ = 2', 'd₁ = d₂ = 0 (planar)', 'α₁ = α₂ = 0 (all joints parallel to Z)', 'Aᵢ = [[cθᵢ, -sθᵢcαᵢ, sθᵢsαᵢ, aᵢcθᵢ], [sθᵢ, cθᵢcαᵢ, -cθᵢsαᵢ, aᵢsθᵢ], [0, sαᵢ, cαᵢ, dᵢ], [0, 0, 0, 1]]'],
    solution: [
      'Step 1: Assign coordinate frames using D-H convention.',
      'Frame 0 at base, Frame 1 at joint 2, Frame 2 at end-effector.',
      'Step 2: Build D-H parameter table.',
      'Link 1: θ₁, d₁=0, a₁=3, α₁=0',
      'Link 2: θ₂, d₂=0, a₂=2, α₂=0',
      'Step 3: Substitute into A matrix for link 1.',
      'Since α₁ = 0: cα₁ = 1, sα₁ = 0',
      'A₁ = [[cθ₁, -sθ₁, 0, 3cθ₁], [sθ₁, cθ₁, 0, 3sθ₁], [0, 0, 1, 0], [0, 0, 0, 1]]',
    ],
    finalAnswer: 'D-H: [θ₁, 0, 3, 0] and [θ₂, 0, 2, 0]; A₁ = [[cθ₁,-sθ₁,0,3cθ₁],[sθ₁,cθ₁,0,3sθ₁],[0,0,1,0],[0,0,0,1]]',
  },
  {
    id: 'pp-7',
    title: 'PWM Duty Cycle & Average Voltage',
    difficulty: 'Beginner',
    topic: 'PWM & Cross Compilers',
    topicId: 'embedded-pwm',
    statement: 'A PWM signal has a period of 20ms with an ON time of 8ms. If Vmax = 5V, find the duty cycle and average output voltage.',
    given: ['Period T = 20ms', 'ON time Ton = 8ms', 'Vmax = 5V', 'Duty cycle D = Ton/T × 100%', 'Vavg = D × Vmax'],
    solution: [
      'Step 1: Calculate duty cycle.',
      'D = Ton / T = 8ms / 20ms = 0.4 = 40%',
      'Step 2: Calculate average output voltage.',
      'Vavg = D × Vmax = 0.4 × 5V = 2.0V',
      'Step 3: Calculate OFF time for completeness.',
      'Toff = T - Ton = 20 - 8 = 12ms',
    ],
    finalAnswer: 'Duty Cycle = 40%, Average Voltage = 2.0V',
  },
  {
    id: 'pp-8',
    title: 'ADC Resolution Calculation',
    difficulty: 'Intermediate',
    topic: 'PWM & Cross Compilers',
    topicId: 'embedded-pwm',
    statement: 'A 10-bit ADC has a reference voltage of 5V. Find the resolution (step size) and the digital output for an analog input of 3.2V.',
    given: ['n = 10 bits', 'Vref = 5V', 'Vin = 3.2V', 'Step size = Vref / 2ⁿ', 'Digital output = Vin / Step size'],
    solution: [
      'Step 1: Calculate the total number of levels.',
      '2ⁿ = 2¹⁰ = 1024 levels',
      'Step 2: Calculate step size (resolution).',
      'Step = Vref / 2ⁿ = 5 / 1024 = 0.004883V ≈ 4.883mV',
      'Step 3: Calculate digital output for 3.2V.',
      'Digital = Vin / Step = 3.2 / 0.004883 = 655.36',
      'Step 4: Round to nearest integer.',
      'Digital output = 655 (decimal) = 1010001111 (binary)',
    ],
    finalAnswer: 'Resolution ≈ 4.883mV, Digital output = 655 (0b1010001111)',
  },
  {
    id: 'pp-9',
    title: 'Homogeneous Transformation Matrix',
    difficulty: 'Advanced',
    topic: 'Homogeneous Transformations',
    topicId: 'motion-transformations',
    statement: 'A frame B is obtained by rotating 90° about Z and then translating by [2, 3, 0]ᵀ relative to frame A. Find the homogeneous transformation Tᴬ_B.',
    given: ['Rotation: 90° about Z', 'Translation: p = [2, 3, 0]ᵀ', 'T = [[R, p], [0, 1]]'],
    solution: [
      'Step 1: Compute Rz(90°).',
      'cos(90°) = 0, sin(90°) = 1',
      'Rz(90°) = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]',
      'Step 2: Construct the homogeneous transformation.',
      'T = [[R, p], [0, 1]] where p = [2, 3, 0]ᵀ',
      'Step 3: Write the full 4×4 matrix.',
      'T = [[0, -1, 0, 2], [1, 0, 0, 3], [0, 0, 1, 0], [0, 0, 0, 1]]',
      'Step 4: Interpretation: A point [0,0,0,1]ᵀ in frame B maps to [2,3,0,1]ᵀ in frame A.',
    ],
    finalAnswer: 'Tᴬ_B = [[0,-1,0,2],[1,0,0,3],[0,0,1,0],[0,0,0,1]]',
  },
  {
    id: 'pp-10',
    title: 'UART Baud Rate Register Value',
    difficulty: 'Beginner',
    topic: 'Communication Protocols',
    topicId: 'embedded-communication',
    statement: 'An AVR microcontroller runs at 16 MHz. Calculate the UBRR value needed for a baud rate of 9600.',
    given: ['fosc = 16 MHz = 16,000,000 Hz', 'BAUD = 9600', 'UBRR = fosc / (16 × BAUD) - 1'],
    solution: [
      'Step 1: Write the UBRR formula for normal mode.',
      'UBRR = fosc / (16 × BAUD) - 1',
      'Step 2: Substitute the values.',
      'UBRR = 16,000,000 / (16 × 9600) - 1',
      'UBRR = 16,000,000 / 153,600 - 1',
      'UBRR = 104.1667 - 1 = 103.1667',
      'Step 3: Round to nearest integer.',
      'UBRR = 103',
      'Step 4: Calculate actual baud rate.',
      'Actual BAUD = 16,000,000 / (16 × (103 + 1)) = 16,000,000 / 1664 = 9615.38',
      'Error = (9615.38 - 9600) / 9600 × 100% ≈ 0.16%',
    ],
    finalAnswer: 'UBRR = 103, Actual baud rate ≈ 9615 bps (0.16% error)',
  },
]

const difficultyConfig: Record<string, { color: string; bg: string; border: string }> = {
  'Beginner': { color: 'text-emerald-700 dark:text-emerald-300', bg: 'bg-emerald-100 dark:bg-emerald-900/30', border: 'border-emerald-200 dark:border-emerald-800' },
  'Intermediate': { color: 'text-amber-700 dark:text-amber-300', bg: 'bg-amber-100 dark:bg-amber-900/30', border: 'border-amber-200 dark:border-amber-800' },
  'Advanced': { color: 'text-red-700 dark:text-red-300', bg: 'bg-red-100 dark:bg-red-900/30', border: 'border-red-200 dark:border-red-800' },
}

export function PracticeProblems() {
  const { practiceProgress, markPracticeCompleted, setCurrentTopic } = useAppStore()
  const [openProblems, setOpenProblems] = useState<Set<string>>(new Set())
  const [visibleSolutions, setVisibleSolutions] = useState<Set<string>>(new Set())
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all')

  const completedCount = practiceProgress.size
  const totalCount = PROBLEMS.length
  const scorePercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const filteredProblems = useMemo(() => {
    if (filterDifficulty === 'all') return PROBLEMS
    return PROBLEMS.filter(p => p.difficulty === filterDifficulty)
  }, [filterDifficulty])

  const toggleProblem = (id: string) => {
    setOpenProblems(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const showSolution = (id: string) => {
    setVisibleSolutions(prev => new Set(prev).add(id))
  }

  const handleMarkCompleted = (id: string) => {
    markPracticeCompleted(id)
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-orange-500/10 rounded-full px-3 py-1 mb-3 border border-orange-500/10">
          <Calculator className="h-3.5 w-3.5 text-orange-500" />
          <span className="text-xs font-medium text-orange-600 dark:text-orange-400">Practice</span>
        </div>
        <h2 className="text-2xl font-bold">Practice Problems</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Step-by-step numerical problem solvers with solutions
        </p>
      </div>

      {/* Score & Filter bar */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-col sm:flex-row items-center gap-4">
        {/* Score card */}
        <Card className="flex-1 w-full">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0">
              <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeWidth="4" className="text-muted/20" />
                <circle
                  cx="28" cy="28" r="24" fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeDasharray={`${2 * Math.PI * 24}`}
                  strokeDashoffset={`${2 * Math.PI * 24 * (1 - scorePercent / 100)}`}
                  strokeLinecap="round"
                  className="text-orange-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-orange-500" />
              </div>
            </div>
            <div>
              <p className="text-lg font-bold">{completedCount}/{totalCount}</p>
              <p className="text-xs text-muted-foreground">Problems completed</p>
              <div className="flex items-center gap-1 mt-1">
                <div className="h-1.5 w-24 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-orange-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${scorePercent}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400">{scorePercent}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Difficulty filter */}
        <div className="flex gap-2 flex-wrap">
          {['all', 'Beginner', 'Intermediate', 'Advanced'].map(d => (
            <Button
              key={d}
              variant={filterDifficulty === d ? 'default' : 'outline'}
              size="sm"
              className="text-xs h-8"
              onClick={() => setFilterDifficulty(d)}
            >
              {d === 'all' ? 'All' : d}
              {d !== 'all' && (
                <span className="ml-1 text-[10px] opacity-60">
                  ({PROBLEMS.filter(p => p.difficulty === d).length})
                </span>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* Problems list */}
      <div className="max-w-4xl mx-auto space-y-4">
        <AnimatePresence>
          {filteredProblems.map((problem, idx) => {
            const isOpen = openProblems.has(problem.id)
            const isSolutionVisible = visibleSolutions.has(problem.id)
            const isCompleted = practiceProgress.has(problem.id)
            const diffConf = difficultyConfig[problem.difficulty]
            const relatedTopic = topics[problem.topicId]

            return (
              <motion.div
                key={problem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.25 }}
              >
                <Card className={`overflow-hidden transition-all ${isCompleted ? 'border-emerald-200 dark:border-emerald-800/40' : ''}`}>
                  <Collapsible open={isOpen} onOpenChange={() => toggleProblem(problem.id)}>
                    <CollapsibleTrigger asChild>
                      <CardHeader className="cursor-pointer p-4 hover:bg-muted/30 transition-colors">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 shrink-0">
                            {isCompleted ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            ) : (
                              <Circle className="h-5 w-5 text-muted-foreground/40" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0 text-left">
                            <div className="flex items-center gap-2 flex-wrap">
                              <CardTitle className="text-sm">{problem.title}</CardTitle>
                              <Badge className={`text-[9px] h-5 px-1.5 ${diffConf.bg} ${diffConf.color} ${diffConf.border} border`}>
                                {problem.difficulty}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{problem.statement}</p>
                          </div>
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="shrink-0 mt-1"
                          >
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                          </motion.div>
                        </div>
                      </CardHeader>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <CardContent className="px-4 pb-4 pt-0">
                        {/* Problem Statement */}
                        <div className="rounded-lg border bg-card p-4 mb-3">
                          <h4 className="text-xs font-semibold mb-2 flex items-center gap-1.5">
                            <Target className="h-3.5 w-3.5 text-primary" />
                            Problem Statement
                          </h4>
                          <p className="text-sm leading-relaxed">{problem.statement}</p>
                        </div>

                        {/* Given Values */}
                        <div className="rounded-lg border bg-muted/30 p-4 mb-3">
                          <h4 className="text-xs font-semibold mb-2 flex items-center gap-1.5">
                            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                            Given
                          </h4>
                          <ul className="space-y-1">
                            {problem.given.map((g, gi) => (
                              <li key={gi} className="text-xs text-muted-foreground font-mono flex items-start gap-1.5">
                                <span className="text-primary mt-0.5">•</span>
                                {g}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Show Solution Button */}
                        {!isSolutionVisible && (
                          <div className="flex items-center gap-3 mb-3">
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1.5"
                              onClick={() => showSolution(problem.id)}
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Show Solution
                            </Button>
                            <span className="text-[10px] text-muted-foreground">Reveal the step-by-step solution</span>
                          </div>
                        )}

                        {/* Solution */}
                        <AnimatePresence>
                          {isSolutionVisible && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="rounded-lg border border-sky-200 dark:border-sky-800/40 bg-sky-50/50 dark:bg-sky-950/20 p-4 mb-3">
                                <h4 className="text-xs font-semibold mb-3 flex items-center gap-1.5 text-sky-700 dark:text-sky-300">
                                  <Calculator className="h-3.5 w-3.5" />
                                  Step-by-Step Solution
                                </h4>
                                <ol className="space-y-2">
                                  {problem.solution.map((step, si) => (
                                    <li key={si} className="text-xs leading-relaxed">
                                      <span className="font-semibold text-sky-600 dark:text-sky-400 mr-1">{si + 1}.</span>
                                      {step}
                                    </li>
                                  ))}
                                </ol>
                              </div>

                              {/* Final Answer */}
                              <div className="rounded-lg border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 mb-3">
                                <h4 className="text-xs font-semibold mb-1.5 flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Final Answer
                                </h4>
                                <p className="text-sm font-mono font-bold text-emerald-800 dark:text-emerald-200">
                                  {problem.finalAnswer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Actions row */}
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t">
                          {!isCompleted && (
                            <Button
                              size="sm"
                              className="gap-1.5 text-xs"
                              onClick={() => handleMarkCompleted(problem.id)}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Mark as Completed
                            </Button>
                          )}
                          {isCompleted && (
                            <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 text-xs">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                          {relatedTopic && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1.5 text-xs"
                              onClick={() => setCurrentTopic(problem.topicId)}
                            >
                              <ArrowRight className="h-3 w-3" />
                              Go to: {relatedTopic.title}
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {filteredProblems.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Calculator className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No problems match the selected difficulty</p>
        </motion.div>
      )}
    </section>
  )
}
