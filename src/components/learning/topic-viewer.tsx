'use client'

import { TopicContent, ContentSection, QuizQuestion, topicContents } from '@/lib/topic-content'
import { useAppStore, topics, modules, TopicId } from '@/lib/store'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  BookOpen, Brain, Calculator, CheckCircle2, ChevronLeft, ChevronRight, 
  Bookmark, BookmarkCheck, RotateCcw, Lightbulb, Eye, Zap, ArrowRight, Home, 
  Code, Layers, Hand, Bot, Globe, Box, GitBranch, Move, RotateCw, Move3d,
  FileText, Grid3x3, Ruler, Target, Activity, Plug, Wifi, 
  Factory, Heart, Wheat, Package, Shield, Rocket as RocketIcon, User,
  Users, Feather, Cog, Monitor, Hash, ToggleRight, ToggleLeft, Lightbulb as Bulb,
  Car, Smartphone, Plane, Usb, Bug, Cpu, Server,
  MoveHorizontal, Triangle, IterationCw, Table as TableIcon,
  Spline, Waypoints, ShieldAlert, Droplets, Wind, Magnet, Route as RouteIcon,
  Bug as BugIcon, Percent, Sliders, LayoutGrid,
  Footprints, Flame, Paintbrush, Circle,
  PenLine, StickyNote, FileSearch, Clock, Star
} from 'lucide-react'
import { KinematicsCalculator } from '@/components/learning/kinematics-calculator'
import { TopicNotes } from '@/components/learning/topic-notes'
import { TopicRating } from '@/components/learning/topic-rating'
import { FlashcardDeck } from '@/components/learning/flashcard-deck'
import { ObstacleAvoidanceViz } from '@/components/learning/obstacle-avoidance-viz'
import { EmbeddedPinViz } from '@/components/learning/embedded-pin-viz'
import { CodeExamples } from '@/components/learning/code-examples'
import { RobotWorkspaceSimulator } from '@/components/learning/robot-workspace-simulator'
import { QuizReview } from '@/components/learning/quiz-review'
import { TopicThemeIndicator } from '@/components/learning/topic-theme'
import { useState, useMemo, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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

// Topic difficulty levels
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

const iconMap: Record<string, React.ReactNode> = {
  'Code': <Code className="h-5 w-5" />,
  'Layers': <Layers className="h-5 w-5" />,
  'Hand': <Hand className="h-5 w-5" />,
  'Bot': <Bot className="h-5 w-5" />,
  'Eye': <Eye className="h-5 w-5" />,
  'Brain': <Brain className="h-5 w-5" />,
  'Globe': <Globe className="h-5 w-5" />,
  'Box': <Box className="h-5 w-5" />,
  'GitBranch': <GitBranch className="h-5 w-5" />,
  'Move': <Move className="h-5 w-5" />,
  'RotateCw': <RotateCw className="h-5 w-5" />,
  'FileText': <FileText className="h-5 w-5" />,
  'Grid3x3': <Grid3x3 className="h-5 w-5" />,
  'Ruler': <Ruler className="h-5 w-5" />,
  'ArrowRight': <ArrowRight className="h-5 w-5" />,
  'Target': <Target className="h-5 w-5" />,
  'Activity': <Activity className="h-5 w-5" />,
  'Chip': <Cpu className="h-5 w-5" />,
  'Plug': <Plug className="h-5 w-5" />,
  'Wifi': <Wifi className="h-5 w-5" />,
  'Cpu': <Cpu className="h-5 w-5" />,
  'Factory': <Factory className="h-5 w-5" />,
  'Heart': <Heart className="h-5 w-5" />,
  'Wheat': <Wheat className="h-5 w-5" />,
  'Package': <Package className="h-5 w-5" />,
  'Shield': <Shield className="h-5 w-5" />,
  'Rocket': <RocketIcon className="h-5 w-5" />,
  'User': <User className="h-5 w-5" />,
  'Users': <Users className="h-5 w-5" />,
  'Feather': <Feather className="h-5 w-5" />,
  'Cog': <Cog className="h-5 w-5" />,
  'Monitor': <Monitor className="h-5 w-5" />,
  'Hash': <Hash className="h-5 w-5" />,
  'ToggleRight': <ToggleRight className="h-5 w-5" />,
  'ToggleLeft': <ToggleLeft className="h-5 w-5" />,
  'Lightbulb': <Bulb className="h-5 w-5" />,
  'Car': <Car className="h-5 w-5" />,
  'Smartphone': <Smartphone className="h-5 w-5" />,
  'Plane': <Plane className="h-5 w-5" />,
  'Compile': <Code className="h-5 w-5" />,
  'Usb': <Usb className="h-5 w-5" />,
  'Bug': <Bug className="h-5 w-5" />,
  'Server': <Server className="h-5 w-5" />,
  'MemoryStick': <Cpu className="h-5 w-5" />,
  'MoveHorizontal': <MoveHorizontal className="h-5 w-5" />,
  'Move3d': <Move3d className="h-5 w-5" />,
  'FunctionSquare': <Calculator className="h-5 w-5" />,
  'Triangle': <Triangle className="h-5 w-5" />,
  'IterationCw': <IterationCw className="h-5 w-5" />,
  'Table': <TableIcon className="h-5 w-5" />,
  'Spline': <Spline className="h-5 w-5" />,
  'Waypoints': <Waypoints className="h-5 w-5" />,
  'ShieldAlert': <ShieldAlert className="h-5 w-5" />,
  'Droplets': <Droplets className="h-5 w-5" />,
  'Wind': <Wind className="h-5 w-5" />,
  'Magnet': <Magnet className="h-5 w-5" />,
  'Route': <RouteIcon className="h-5 w-5" />,
  'Percent': <Percent className="h-5 w-5" />,
  'Sliders': <Sliders className="h-5 w-5" />,
  'LayoutGrid': <LayoutGrid className="h-5 w-5" />,
  'Cylinder': <Box className="h-5 w-5" />,
  'Compass': <Target className="h-5 w-5" />,
  'Footprints': <Footprints className="h-5 w-5" />,
  'Flame': <Flame className="h-5 w-5" />,
  'Paintbrush': <Paintbrush className="h-5 w-5" />,
  'Circle': <Circle className="h-5 w-5" />,
  'Grid': <LayoutGrid className="h-5 w-5" />,
  'Zap': <Zap className="h-5 w-5" />,
  'Arm': <Move3d className="h-5 w-5" />,
}

// Confetti animation component with diverse particle shapes and more colors
function Confetti() {
  const colors = ['#10b981', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#0ea5e9', '#f97316', '#a855f7']
  const shapes = ['rounded-sm', 'rounded-full', 'rounded-none'] as const
  // Pre-computed confetti particles with more variety
  const confettiParticles = [
    { x: 5, yDist: 480, rot: 200, xOff: 60, dur: 2.0, delay: 0.05, w: 8, h: 8, shape: 0 },
    { x: 12, yDist: 520, rot: -300, xOff: -80, dur: 1.8, delay: 0.12, w: 6, h: 10, shape: 2 },
    { x: 20, yDist: 450, rot: 150, xOff: 40, dur: 2.2, delay: 0.08, w: 10, h: 6, shape: 2 },
    { x: 28, yDist: 500, rot: -200, xOff: -50, dur: 1.9, delay: 0.15, w: 7, h: 7, shape: 1 },
    { x: 35, yDist: 470, rot: 350, xOff: 70, dur: 2.1, delay: 0.03, w: 8, h: 8, shape: 0 },
    { x: 42, yDist: 530, rot: -150, xOff: -90, dur: 1.7, delay: 0.20, w: 5, h: 12, shape: 2 },
    { x: 50, yDist: 460, rot: 280, xOff: 30, dur: 2.3, delay: 0.10, w: 8, h: 8, shape: 1 },
    { x: 57, yDist: 510, rot: -320, xOff: -40, dur: 1.6, delay: 0.18, w: 6, h: 6, shape: 0 },
    { x: 65, yDist: 490, rot: 180, xOff: 80, dur: 2.0, delay: 0.06, w: 10, h: 5, shape: 2 },
    { x: 72, yDist: 540, rot: -250, xOff: -70, dur: 1.8, delay: 0.22, w: 7, h: 7, shape: 1 },
    { x: 80, yDist: 475, rot: 310, xOff: 50, dur: 2.1, delay: 0.14, w: 8, h: 8, shape: 0 },
    { x: 88, yDist: 505, rot: -180, xOff: -30, dur: 1.9, delay: 0.09, w: 6, h: 10, shape: 2 },
    { x: 95, yDist: 465, rot: 260, xOff: 90, dur: 2.2, delay: 0.16, w: 8, h: 8, shape: 1 },
    { x: 8, yDist: 495, rot: -280, xOff: -60, dur: 1.7, delay: 0.25, w: 7, h: 7, shape: 0 },
    { x: 16, yDist: 525, rot: 220, xOff: 45, dur: 2.0, delay: 0.04, w: 5, h: 12, shape: 2 },
    { x: 25, yDist: 455, rot: -340, xOff: -85, dur: 2.3, delay: 0.19, w: 8, h: 8, shape: 1 },
    { x: 33, yDist: 485, rot: 170, xOff: 55, dur: 1.8, delay: 0.11, w: 10, h: 5, shape: 2 },
    { x: 48, yDist: 515, rot: -210, xOff: -45, dur: 2.1, delay: 0.07, w: 6, h: 6, shape: 0 },
    { x: 55, yDist: 470, rot: 330, xOff: 75, dur: 1.6, delay: 0.23, w: 8, h: 8, shape: 1 },
    { x: 63, yDist: 500, rot: -160, xOff: -65, dur: 2.0, delay: 0.13, w: 7, h: 7, shape: 0 },
    { x: 70, yDist: 530, rot: 290, xOff: 35, dur: 1.9, delay: 0.02, w: 5, h: 12, shape: 2 },
    { x: 78, yDist: 460, rot: -230, xOff: -55, dur: 2.2, delay: 0.17, w: 8, h: 8, shape: 1 },
    { x: 85, yDist: 490, rot: 340, xOff: 85, dur: 1.7, delay: 0.21, w: 10, h: 5, shape: 2 },
    { x: 92, yDist: 510, rot: -190, xOff: -35, dur: 2.1, delay: 0.08, w: 6, h: 6, shape: 0 },
    { x: 3, yDist: 475, rot: 270, xOff: 65, dur: 2.0, delay: 0.15, w: 8, h: 8, shape: 1 },
    { x: 38, yDist: 520, rot: -300, xOff: -75, dur: 1.8, delay: 0.24, w: 7, h: 7, shape: 0 },
    { x: 53, yDist: 480, rot: 240, xOff: 25, dur: 2.3, delay: 0.01, w: 5, h: 12, shape: 2 },
    { x: 68, yDist: 505, rot: -270, xOff: -95, dur: 1.9, delay: 0.10, w: 8, h: 8, shape: 1 },
    { x: 83, yDist: 535, rot: 160, xOff: 95, dur: 1.6, delay: 0.19, w: 10, h: 5, shape: 2 },
    { x: 97, yDist: 465, rot: -220, xOff: -25, dur: 2.0, delay: 0.06, w: 6, h: 6, shape: 0 },
    { x: 10, yDist: 500, rot: 250, xOff: 50, dur: 1.5, delay: 0.28, w: 8, h: 8, shape: 1 },
    { x: 45, yDist: 495, rot: -260, xOff: -55, dur: 2.4, delay: 0.30, w: 7, h: 7, shape: 0 },
    { x: 75, yDist: 485, rot: 310, xOff: 65, dur: 1.4, delay: 0.26, w: 5, h: 12, shape: 2 },
    { x: 30, yDist: 510, rot: -290, xOff: -45, dur: 2.5, delay: 0.29, w: 8, h: 8, shape: 1 },
    { x: 60, yDist: 475, rot: 200, xOff: 40, dur: 1.3, delay: 0.27, w: 10, h: 5, shape: 2 },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {confettiParticles.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute ${shapes[p.shape]}`}
          style={{
            backgroundColor: colors[i % colors.length],
            left: `${p.x}%`,
            top: '-5%',
            width: p.w,
            height: p.h,
          }}
          initial={{ y: 0, opacity: 1, rotate: 0 }}
          animate={{
            y: [0, p.yDist],
            opacity: [1, 1, 0],
            rotate: [0, p.rot],
            x: [0, p.xOff],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

// Animated score counter component
function AnimatedScoreCounter({ target, duration = 1500 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const startTimeRef = useRef<number | null>(null)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    startTimeRef.current = null
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [target, duration])

  return <span>{count}</span>
}

// Star rating component (1-5 based on score)
function StarRating({ score, maxScore = 100 }: { score: number; maxScore?: number }) {
  const pct = score
  const starCount = pct >= 90 ? 5 : pct >= 75 ? 4 : pct >= 60 ? 3 : pct >= 40 ? 2 : 1

  return (
    <div className="flex items-center justify-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 12,
            delay: 0.8 + i * 0.1,
          }}
        >
          <Star
            className={`h-6 w-6 transition-colors ${
              i < starCount
                ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                : 'text-muted-foreground/20'
            }`}
          />
        </motion.div>
      ))}
    </div>
  )
}

// Quiz Component
function QuizSection({ questions, topicId }: { questions: QuizQuestion[]; topicId: string }) {
  const [currentQ, setCurrentQ] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [allAnswers, setAllAnswers] = useState<number[]>([])
  const [showReview, setShowReview] = useState(false)
  const { markCompleted, setQuizScore, setQuizAnswers } = useAppStore()

  if (questions.length === 0) return <p className="text-sm text-muted-foreground">No quiz available for this topic.</p>

  const question = questions[currentQ]

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(idx)
    setShowExplanation(true)
    const newAnswers = [...allAnswers, idx]
    setAllAnswers(newAnswers)
    if (idx === question.correctAnswer) {
      setScore(prev => prev + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setQuizComplete(true)
      const finalScore = selectedAnswer === question.correctAnswer ? score + 1 : score
      const pct = Math.round((finalScore / questions.length) * 100)
      setQuizScore(topicId, pct)
      // Save all answers to store (the current answer was already added in handleAnswer)
      const finalAnswers = selectedAnswer === question.correctAnswer
        ? allAnswers // already includes last answer from handleAnswer
        : allAnswers // already includes last answer from handleAnswer
      setQuizAnswers(topicId, finalAnswers)
      if (pct >= 60) {
        markCompleted(topicId as TopicId)
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 3000)
      }
    }
  }

  const resetQuiz = () => {
    setCurrentQ(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setQuizComplete(false)
    setShowConfetti(false)
    setAllAnswers([])
    setShowReview(false)
  }

  // Show QuizReview if in review mode
  if (showReview && quizComplete) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <QuizReview
            questions={questions}
            userAnswers={allAnswers}
            onRetakeQuiz={resetQuiz}
            onBackToQuiz={() => setShowReview(false)}
          />
        </motion.div>
      </AnimatePresence>
    )
  }

  if (quizComplete) {
    const finalScore = score
    const pct = Math.round((finalScore / questions.length) * 100)
    // Circular progress ring size calculations
    const ringSize = 120
    const ringStroke = 8
    const ringRadius = (ringSize - ringStroke) / 2
    const ringCircumference = 2 * Math.PI * ringRadius
    const ringColor = pct >= 80 ? '#10b981' : pct >= 60 ? '#f59e0b' : '#ef4444'
    const ringBg = pct >= 80 ? 'rgba(16,185,129,0.15)' : pct >= 60 ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)'
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-5 py-8 relative">
        {showConfetti && <Confetti />}
        {/* Circular progress ring with animated score counter */}
        <div className="inline-flex flex-col items-center gap-4">
          <div className="relative" style={{ width: ringSize, height: ringSize }}>
            {/* Outer glow ring */}
            <div className="absolute inset-[-4px] rounded-full" style={{
              background: `radial-gradient(circle, ${ringBg} 0%, transparent 70%)`,
              animation: 'pulseGlow 2s ease-in-out infinite',
            }} />
            <svg viewBox={`0 0 ${ringSize} ${ringSize}`} className="w-full h-full transform -rotate-90 relative z-10">
              <circle cx={ringSize / 2} cy={ringSize / 2} r={ringRadius} fill="none" stroke={ringBg} strokeWidth={ringStroke} />
              <motion.circle
                cx={ringSize / 2} cy={ringSize / 2} r={ringRadius} fill="none"
                stroke={ringColor}
                strokeWidth={ringStroke} strokeLinecap="round"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: ringCircumference }}
                animate={{ strokeDashoffset: ringCircumference * (1 - pct / 100) }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
              <span className="text-3xl font-bold" style={{ color: ringColor }}>
                <AnimatedScoreCounter target={pct} />%
              </span>
              <span className="text-[10px] text-muted-foreground">{finalScore}/{questions.length}</span>
            </div>
          </div>
          {/* Star rating */}
          <StarRating score={pct} />
          <div>
            <h3 className="text-xl font-bold">Quiz Complete!</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {pct >= 80 ? '🎉 Excellent work!' : pct >= 60 ? '✅ Good job! Topic marked as completed.' : '💪 Keep practicing! Try again to improve.'}
            </p>
          </div>
        </div>
        {/* Animated progress bar */}
        <div className="max-w-xs mx-auto">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${pct >= 80 ? 'bg-gradient-to-r from-emerald-400 to-teal-400' : pct >= 60 ? 'bg-gradient-to-r from-amber-400 to-orange-400' : 'bg-gradient-to-r from-red-400 to-rose-400'}`}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            />
          </div>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Button onClick={() => setShowReview(true)} variant="outline">
            <FileSearch className="h-4 w-4 mr-2" /> Review Answers
          </Button>
          <Button onClick={resetQuiz} variant="outline">
            <RotateCcw className="h-4 w-4 mr-2" /> Retry Quiz
          </Button>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-4 relative">
      {/* Subtle background pattern for quiz area */}
      <div className="absolute inset-0 -m-4 rounded-2xl opacity-[0.015] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
        backgroundSize: '24px 24px'
      }} />

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Question {currentQ + 1} of {questions.length}</span>
        <Badge variant="outline">Score: {score}</Badge>
      </div>
      {/* Progress dots showing quiz question navigation */}
      <div className="flex items-center justify-center gap-1.5">
        {questions.map((_, qIdx) => (
          <motion.button
            key={qIdx}
            onClick={() => { if (qIdx <= currentQ && allAnswers[qIdx] !== undefined) { setCurrentQ(qIdx); setSelectedAnswer(allAnswers[qIdx]); setShowExplanation(true) } }}
            className={`rounded-full transition-all duration-300 ${
              qIdx === currentQ
                ? 'h-3 w-6 bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-sm shadow-emerald-500/30'
                : qIdx < currentQ
                  ? allAnswers[qIdx] === questions[qIdx].correctAnswer
                    ? 'h-2.5 w-2.5 bg-emerald-500 hover:bg-emerald-400'
                    : 'h-2.5 w-2.5 bg-red-400 hover:bg-red-300'
                  : 'h-2.5 w-2.5 bg-muted-foreground/20'
            }`}
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.15 }}
            aria-label={`Go to question ${qIdx + 1}`}
          />
        ))}
      </div>
      {/* Animated progress indicator with gradient */}
      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((currentQ) / questions.length) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        {/* Pulsing dot at progress position */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-white shadow-md border-2 border-cyan-500"
          animate={{ left: `${((currentQ) / questions.length) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ marginLeft: -6 }}
        />
      </div>
      
      <h3 className="text-lg font-semibold">{question.question}</h3>
      
      <div className="space-y-2">
        {question.options.map((option, idx) => {
          let variant: 'outline' | 'default' | 'destructive' | 'secondary' = 'outline'
          let className = 'justify-start text-left h-auto py-3 px-4 w-full transition-all duration-300 hover:scale-[1.01] hover:shadow-sm rounded-xl'
          
          // Letter indicator gradient backgrounds
          const letterGradients: Record<number, string> = {
            0: 'bg-gradient-to-br from-emerald-500 to-teal-500',
            1: 'bg-gradient-to-br from-cyan-500 to-sky-500',
            2: 'bg-gradient-to-br from-amber-500 to-orange-500',
            3: 'bg-gradient-to-br from-rose-500 to-pink-500',
          }
          
          if (selectedAnswer !== null) {
            if (idx === question.correctAnswer) {
              className += ' bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 border-emerald-500 text-emerald-700 dark:text-emerald-300 shadow-lg shadow-emerald-500/10'
            } else if (idx === selectedAnswer && idx !== question.correctAnswer) {
              className += ' bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950 dark:to-rose-950 border-red-500 text-red-700 dark:text-red-300 shadow-lg shadow-red-500/10'
            }
          }
          
          return (
            <motion.div
              key={idx}
              whileHover={selectedAnswer === null ? { scale: 1.01 } : {}}
              whileTap={selectedAnswer === null ? { scale: 0.99 } : {}}
              animate={selectedAnswer !== null && idx === question.correctAnswer ? { scale: [1, 1.02, 1] } : selectedAnswer !== null && idx === selectedAnswer && idx !== question.correctAnswer ? { x: [0, -3, 3, -2, 2, 0] } : {}}
              transition={selectedAnswer !== null ? { duration: 0.4 } : {}}
            >
              <Button
                variant={variant}
                className={className}
                onClick={() => handleAnswer(idx)}
                disabled={selectedAnswer !== null}
              >
                <span className={`mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white transition-transform duration-300 ${selectedAnswer !== null && idx === question.correctAnswer ? 'bg-emerald-500 scale-110' : selectedAnswer !== null && idx === selectedAnswer && idx !== question.correctAnswer ? 'bg-red-500 scale-95' : letterGradients[idx] || 'bg-gradient-to-br from-gray-500 to-gray-600'}`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                {option}
                {selectedAnswer !== null && idx === question.correctAnswer && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                    className="ml-auto"
                  >
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  </motion.div>
                )}
              </Button>
            </motion.div>
          )
        })}
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className={selectedAnswer === question.correctAnswer ? 'border-emerald-500/50 bg-emerald-50/50 dark:bg-emerald-950/20' : 'border-amber-500/50 bg-amber-50/50 dark:bg-amber-950/20'}>
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Lightbulb className="h-4 w-4 mt-0.5 text-amber-500 shrink-0" />
                  <p className="text-sm">{question.explanation}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {showExplanation && (
        <div className="flex justify-end">
          <ShimmerButton onClick={nextQuestion}>
            {currentQ < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </ShimmerButton>
        </div>
      )}
    </div>
  )
}

// Interactive visualization renderer
function InteractiveSection({ data, type }: { data: Record<string, unknown>; type: string }) {
  if (type === 'characteristics' || type === 'applications' || type === 'end-effectors' || type === 'actuator-types' || type === 'embedded-apps' || type === 'software-tools' || type === 'avr-arch' || type === 'interfacing-output' || type === 'interfacing-input' || type === 'motor-interfacing' || type === 'velocity-sensors' || type === 'pwm-params' || type === 'ik-methods' || type === 'obstacle-methods' || type === 'trajectory-types' || type === 'encoder-types' || type === 'dh-params' || type === 'project-ideas') {
    const items = (data.items as Array<Record<string, string>>) || []
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="h-full hover:shadow-md transition-shadow group">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    {iconMap[item.icon] || <Zap className="h-5 w-5" />}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm leading-tight">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.description}</p>
                    {item.category && (
                      <Badge variant="outline" className="mt-2 text-[10px]">
                        {item.category}
                      </Badge>
                    )}
                    {item.difficulty && (
                      <Badge variant="outline" className="mt-2 text-[10px]">
                        {item.difficulty}
                      </Badge>
                    )}
                    {item.pins && (
                      <p className="text-[10px] text-muted-foreground mt-1">📌 {item.pins}</p>
                    )}
                    {item.symbol && (
                      <p className="text-[10px] text-muted-foreground mt-1 font-mono">Symbol: {item.symbol}</p>
                    )}
                    {item.dof && (
                      <p className="text-[10px] text-muted-foreground mt-1">DOF: {item.dof}</p>
                    )}
                    {item.workspacetype && (
                      <p className="text-[10px] text-muted-foreground mt-1">Workspace: {item.workspacetype}</p>
                    )}
                    {item.joints && (
                      <p className="text-[10px] text-muted-foreground mt-1">Joints: {item.joints}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    )
  }

  if (type === 'classification') {
    const items = (data.items as Array<Record<string, string>>) || []
    return (
      <div className="space-y-3">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    {iconMap[item.icon] || <Box className="h-5 w-5" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline" className="text-[10px]">Workspace: {item.workspacetype}</Badge>
                      <Badge variant="outline" className="text-[10px]">Joints: {item.joints}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    )
  }

  if (type === 'architecture') {
    const items = (data.items as Array<Record<string, string>>) || []
    return (
      <div className="space-y-3">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    {iconMap[item.icon] || <Cpu className="h-5 w-5" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  {idx < items.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto hidden sm:block" />
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    )
  }

  if (type === 'motion-types') {
    const items = (data.items as Array<Record<string, string>>) || []
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((item, idx) => (
          <Card key={idx} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                {iconMap[item.icon] || <Move className="h-6 w-6" />}
              </div>
              <h4 className="font-semibold text-sm">{item.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (type === 'stats') {
    const items = (data.items as Array<Record<string, string>>) || []
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map((item, idx) => (
          <Card key={idx} className="text-center hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <p className="text-2xl font-bold text-primary">{item.value}</p>
              <p className="text-xs font-medium mt-1">{item.label}</p>
              <p className="text-[10px] text-muted-foreground">{item.sublabel}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (type === 'matrix-properties') {
    const items = (data.items as Array<Record<string, string>>) || []
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item, idx) => (
          <Card key={idx} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  {iconMap[item.icon] || <Grid3x3 className="h-5 w-5" />}
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{item.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return null
}

// Comparison Table Component
function ComparisonSection({ data }: { data: Record<string, unknown> }) {
  const headers = data.headers as string[]
  const rows = data.rows as string[][]

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-muted/50">
            {headers.map((h, i) => (
              <th key={i} className="px-3 py-2.5 text-left font-semibold whitespace-nowrap border-b">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-muted/30 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className={`px-3 py-2 whitespace-nowrap border-b ${j === 0 ? 'font-medium' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Steps Component
function StepsSection({ data }: { data: Record<string, unknown> }) {
  const steps = (data.steps as Array<{ title: string; description: string }>) || []
  return (
    <div className="space-y-3">
      {steps.map((step, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.08 }}
          className="flex gap-3"
        >
          <div className="flex flex-col items-center">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
              {idx + 1}
            </div>
            {idx < steps.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
          </div>
          <div className="pb-3">
            <h4 className="font-semibold text-sm">{step.title}</h4>
            <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// Formula Component
function FormulaSection({ data }: { data: Record<string, unknown> }) {
  const formulas = (data.formulas as string[]) || []
  return (
    <div className="space-y-2">
      {formulas.map((formula, idx) => (
        <div key={idx} className={`rounded-lg px-4 py-2 font-mono text-sm ${formula.trim() === '' ? 'h-2' : 'bg-muted/50 border'}`}>
          {formula}
        </div>
      ))}
    </div>
  )
}

// Reading progress bar component
function ReadingProgressBar({ scrollContainerRef }: { scrollContainerRef: React.RefObject<HTMLDivElement | null> }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const scrollArea = scrollContainerRef.current
    if (!scrollArea) return

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollArea
      if (scrollHeight - clientHeight > 0) {
        setProgress((scrollTop / (scrollHeight - clientHeight)) * 100)
      }
    }

    scrollArea.addEventListener('scroll', handleScroll, { passive: true })
    return () => scrollArea.removeEventListener('scroll', handleScroll)
  }, [scrollContainerRef])

  return (
    <div className="absolute top-0 left-0 right-0 h-1 bg-muted/30 z-10">
      <motion.div
        className="h-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  )
}

// Shimmer button component
function ShimmerButton({ children, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <Button {...props} className="relative overflow-hidden">
      <span className="relative z-10 flex items-center">{children}</span>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: 'linear' }}
      />
    </Button>
  )
}

// Main Topic Viewer Component
export function TopicViewer() {
  const { currentTopic, markCompleted, bookmarks, toggleBookmark, notes, completedTopics, quizScores, addStudyEntry } = useAppStore()
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  // currentTopic is guaranteed non-null when TopicViewer is rendered
  const topicId = currentTopic as TopicId

  // Record study session when entering a topic
  useEffect(() => {
    if (currentTopic) {
      addStudyEntry(currentTopic)
    }
  }, [currentTopic, addStudyEntry])

  // Scroll to top and reset tab when switching topics
  const [activeTab, setActiveTab] = useState('learn')
  const [activeTopicForTab, setActiveTopicForTab] = useState<string | null>(null)
  // When topic changes, reset to 'learn' tab; when user clicks a tab, track which topic it was for
  const effectiveTab = activeTopicForTab === currentTopic ? activeTab : 'learn'
  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    setActiveTopicForTab(currentTopic)
  }

  useEffect(() => {
    // Scroll the content area to top
    requestAnimationFrame(() => {
      if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTop = 0
      }
    })
  }, [currentTopic])
  const topic = topics[topicId]
  const content = topicContents[topicId]
  const readingTime = TOPIC_READING_TIMES[topicId] || 10
  const difficulty = TOPIC_DIFFICULTY[topicId] || { level: 'Intermediate', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' }
  const isCompleted = completedTopics.has(topicId)
  const quizScore = quizScores[topicId]

  // Find parent module for breadcrumb and color accents
  const parentModule = useMemo(() => {
    if (!topic) return null
    return modules.find(m => m.id === topic.moduleId)
  }, [topic])
  const moduleColor = parentModule?.color || 'emerald'

  // Module color mapping for accents
  const moduleColorAccent: Record<string, string> = {
    'emerald': 'from-emerald-500 to-teal-500',
    'teal': 'from-teal-500 to-cyan-500',
    'cyan': 'from-cyan-500 to-sky-500',
    'sky': 'from-sky-500 to-blue-500',
    'amber': 'from-amber-500 to-orange-500',
    'orange': 'from-orange-500 to-red-500',
    'rose': 'from-rose-500 to-pink-500',
    'violet': 'from-violet-500 to-purple-500',
  }

  // Overall completion percentage for progress ring
  const overallCompletion = useMemo(() => {
    const total = Object.keys(topics).length
    return total > 0 ? Math.round((completedTopics.size / total) * 100) : 0
  }, [completedTopics])

  const allTopicIds = useMemo(() => {
    return Object.keys(topics) as TopicId[]
  }, [])

  const currentIdx = allTopicIds.indexOf(topicId)
  const prevTopic = currentIdx > 0 ? allTopicIds[currentIdx - 1] : null
  const nextTopic = currentIdx < allTopicIds.length - 1 ? allTopicIds[currentIdx + 1] : null

  if (!topic || !content) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Topic not found</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 h-full min-h-0">
      {/* Header with gradient accent line and dot grid pattern */}
      <div className="border-b bg-card/80 backdrop-blur-sm px-4 sm:px-6 py-4 relative overflow-hidden">
        {/* Geometric dot grid background pattern */}
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }} />
        {/* Double gradient accent line under title */}
        <div className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'} opacity-60`} />
        <div className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'} opacity-20 blur-sm`} />
        {/* Topic progress indicator */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-500"
              style={{ width: `${((currentIdx + 1) / allTopicIds.length) * 100}%` }}
            />
          </div>
          <span className="text-[9px] text-muted-foreground font-medium shrink-0">
            {currentIdx + 1}/{allTopicIds.length}
          </span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            {/* Breadcrumb trail: Module > Topic */}
            <div className="flex items-center gap-1.5 mb-1.5 text-[10px] text-muted-foreground">
              <Home className="h-3 w-3 shrink-0" />
              <span className="truncate max-w-[120px] sm:max-w-[200px]">{parentModule?.title || topic.moduleTitle}</span>
              <ChevronRight className="h-3 w-3 shrink-0 opacity-50" />
              <span className="font-medium text-foreground truncate">{topic.title}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <Badge variant="outline" className="text-[10px] shrink-0">{topic.moduleTitle}</Badge>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${difficulty.color}`}>{difficulty.level}</span>
              <span className="text-[9px] text-muted-foreground flex items-center gap-0.5"><Clock className="h-2.5 w-2.5" />{readingTime} min</span>
              {topic.hasVisualization && <Badge variant="outline" className="text-[10px] shrink-0"><Eye className="h-3 w-3 mr-1" />Interactive</Badge>}
              {topic.hasCalculator && <Badge variant="outline" className="text-[10px] shrink-0"><Calculator className="h-3 w-3 mr-1" />Calculator</Badge>}
              {isCompleted && <span className="text-[9px] text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5 font-medium"><CheckCircle2 className="h-2.5 w-2.5" />Completed</span>}
              {quizScore !== undefined && <span className={`text-[9px] font-bold flex items-center gap-0.5 ${quizScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : quizScore >= 60 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}><Star className="h-2.5 w-2.5" />{quizScore}%</span>}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold leading-tight">{topic.title}</h1>
              <TopicRating topicId={topicId} compact />
            </div>
            <p className="text-sm text-muted-foreground mt-1">{topic.description}</p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {/* Progress ring showing overall completion */}
            <div className="relative h-10 w-10 shrink-0" title={`${overallCompletion}% overall progress`}>
              <svg viewBox="0 0 40 40" className="w-full h-full transform -rotate-90">
                <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="3" className="text-muted/30" />
                <motion.circle
                  cx="20" cy="20" r="16" fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="3" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 16}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 16 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 16 * (1 - overallCompletion / 100) }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold">{overallCompletion}%</span>
            </div>
            {/* Note indicator */}
            {notes[topicId] && notes[topicId].length > 0 && (
              <div className="h-8 w-8 flex items-center justify-center text-primary" title="Notes exist for this topic">
                <StickyNote className="h-4 w-4" />
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => toggleBookmark(topicId)}
              title={bookmarks.includes(topicId) ? 'Remove bookmark' : 'Bookmark this topic'}
            >
              {bookmarks.includes(topicId) ? (
                <BookmarkCheck className="h-4 w-4 text-amber-500" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => markCompleted(topicId)}
              title={isCompleted ? 'Topic completed' : 'Mark as completed'}
            >
              <CheckCircle2 className={`h-4 w-4 ${isCompleted ? 'text-emerald-500' : ''}`} />
            </Button>
          </div>
        </div>
        {/* Topic progress bar - "Topic X of Y" */}
        <div className="mt-3 flex items-center gap-3">
          <span className="text-[10px] text-muted-foreground font-medium whitespace-nowrap">Topic {currentIdx + 1} of {allTopicIds.length}</span>
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIdx + 1) / allTopicIds.length) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <span className="text-[10px] text-muted-foreground font-medium">{Math.round(((currentIdx + 1) / allTopicIds.length) * 100)}%</span>
        </div>
      </div>

      {/* Content Tabs with animated active indicator */}
      <div className="flex-1 min-h-0">
        <Tabs value={effectiveTab} onValueChange={handleTabChange} className="h-full flex flex-col">
          <div className="border-b px-4 sm:px-6 bg-gradient-to-r from-muted/30 via-muted/10 to-muted/30 relative">
            {/* Animated gradient line at bottom of tab bar */}
            <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'} opacity-30`} />
            <TabsList className="h-11 bg-transparent gap-0.5">
              <TabsTrigger value="learn" className="text-xs px-4 py-2 data-[state=active]:bg-accent data-[state=active]:shadow-sm rounded-md transition-all duration-200 data-[state=active]:text-foreground relative">
                <BookOpen className="h-3.5 w-3.5 mr-1.5" /> Learn
                {effectiveTab === 'learn' && <motion.div className={`absolute -bottom-[1px] left-2 right-2 h-[2px] rounded-full bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'}`} layoutId="activeTabIndicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              </TabsTrigger>
              <TabsTrigger value="visualize" className="text-xs px-4 py-2 data-[state=active]:bg-accent data-[state=active]:shadow-sm rounded-md transition-all duration-200 data-[state=active]:text-foreground relative" disabled={!topic.hasVisualization && !topic.hasCalculator}>
                <Eye className="h-3.5 w-3.5 mr-1.5" /> Visualize
                {effectiveTab === 'visualize' && <motion.div className={`absolute -bottom-[1px] left-2 right-2 h-[2px] rounded-full bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'}`} layoutId="activeTabIndicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              </TabsTrigger>
              <TabsTrigger value="quiz" className="text-xs px-4 py-2 data-[state=active]:bg-accent data-[state=active]:shadow-sm rounded-md transition-all duration-200 data-[state=active]:text-foreground relative" disabled={!topic.hasQuiz}>
                <Brain className="h-3.5 w-3.5 mr-1.5" /> Quiz
                {effectiveTab === 'quiz' && <motion.div className={`absolute -bottom-[1px] left-2 right-2 h-[2px] rounded-full bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'}`} layoutId="activeTabIndicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              </TabsTrigger>
              <TabsTrigger value="notes" className="text-xs px-4 py-2 data-[state=active]:bg-accent data-[state=active]:shadow-sm rounded-md transition-all duration-200 data-[state=active]:text-foreground relative">
                <PenLine className="h-3.5 w-3.5 mr-1.5" /> Notes
                {effectiveTab === 'notes' && <motion.div className={`absolute -bottom-[1px] left-2 right-2 h-[2px] rounded-full bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'}`} layoutId="activeTabIndicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              </TabsTrigger>
              {content.keyTerms && content.keyTerms.length > 0 && (
                <TabsTrigger value="flashcards" className="text-xs px-4 py-2 data-[state=active]:bg-accent data-[state=active]:shadow-sm rounded-md transition-all duration-200 data-[state=active]:text-foreground relative">
                  <Layers className="h-3.5 w-3.5 mr-1.5" /> Flashcards
                  {effectiveTab === 'flashcards' && <motion.div className={`absolute -bottom-[1px] left-2 right-2 h-[2px] rounded-full bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'}`} layoutId="activeTabIndicator" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                </TabsTrigger>
              )}
            </TabsList>
          </div>

          <div ref={scrollAreaRef} className="flex-1 min-h-0 relative overflow-y-auto scroll-smooth" style={{ scrollbarGutter: 'stable' }}>
            {/* Dot grid content background */}
            <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 0.5px, transparent 0)',
              backgroundSize: '24px 24px'
            }} />
            <ReadingProgressBar scrollContainerRef={scrollAreaRef} />
            <div className="p-4 sm:p-6 max-w-4xl">
              {/* Module Theme Indicator Banner */}
              <TopicThemeIndicator />
              <AnimatePresence mode="wait">
                <motion.div
                  key={effectiveTab}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
              <TabsContent value="learn" className="mt-0 space-y-6">
                {content.sections.map((section, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    {/* Gradient section divider */}
                    {idx > 0 && (
                      <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-6" />
                    )}
                    <h2 className="text-lg font-semibold mb-3">{section.title}</h2>
                    {section.type === 'text' && (
                      <div className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line prose-content">
                        {section.content.split('\n').map((line, lineIdx) => {
                          // Handle bold text and list items
                          const processedLine = line
                            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>')
                            .replace(/^- (.*?)$/gm, '<span class="flex items-start gap-2 ml-2"><span class="text-primary mt-1.5 shrink-0">•</span><span>$1</span></span>')
                          return (
                            <span key={lineIdx} dangerouslySetInnerHTML={{ __html: processedLine || '&nbsp;' }} />
                          )
                        })}
                      </div>
                    )}
                    {section.type === 'interactive' && section.data && (
                      <InteractiveSection data={section.data} type={(section.data as {type: string}).type || 'default'} />
                    )}
                    {section.type === 'comparison' && section.data && (
                      <ComparisonSection data={section.data} />
                    )}
                    {section.type === 'steps' && section.data && (
                      <StepsSection data={section.data} />
                    )}
                    {section.type === 'formula' && section.data && (
                      <FormulaSection data={section.data} />
                    )}
                    {section.type === 'diagram' && section.data && (
                      <InteractiveSection data={section.data} type="architecture" />
                    )}
                  </motion.div>
                ))}

                {/* Code Examples for embedded topics */}
                {['embedded-avr', 'embedded-interfacing', 'embedded-communication', 'embedded-pwm'].includes(topicId) && (
                  <div>
                    <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-6" />
                    <CodeExamples topicId={topicId} />
                  </div>
                )}

                {/* Key Terms */}
                {content.keyTerms && content.keyTerms.length > 0 && (
                  <div>
                    <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-6" />
                    <h2 className="text-lg font-semibold mb-3">Key Terms</h2>
                    <Accordion type="multiple" className="w-full">
                      {content.keyTerms.map((kt, idx) => (
                        <AccordionItem key={idx} value={`term-${idx}`} className="border-l-2 border-l-primary/30 pl-2">
                          <AccordionTrigger className="text-sm py-2">{kt.term}</AccordionTrigger>
                          <AccordionContent className="text-xs text-muted-foreground">{kt.definition}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}

                {/* Key Formulas */}
                {content.keyFormulas && content.keyFormulas.length > 0 && (
                  <div>
                    <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-6" />
                    <h2 className="text-lg font-semibold mb-3">Key Formulas</h2>
                    <div className="space-y-1.5">
                      {content.keyFormulas.map((f, idx) => (
                        <div key={idx} className="rounded-lg bg-muted/50 border px-4 py-2 font-mono text-sm">{f}</div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="visualize" className="mt-0">
                <VisualizationPanel topicId={topicId} />
              </TabsContent>

              <TabsContent value="quiz" className="mt-0">
                <QuizSection questions={content.quizQuestions} topicId={topicId} />
              </TabsContent>

              <TabsContent value="notes" className="mt-0">
                <TopicNotes key={topicId} topicId={topicId} />
              </TabsContent>

              {content.keyTerms && content.keyTerms.length > 0 && (
                <TabsContent value="flashcards" className="mt-0">
                  <FlashcardDeck key={topicId} keyTerms={content.keyTerms} topicId={topicId} />
                </TabsContent>
              )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Tabs>
      </div>

      {/* Navigation Footer with gradient separator and module color accents */}
      <div className="relative">
        <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'} opacity-30`} />
        <div className="bg-card px-4 sm:px-6 py-3 flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            disabled={!prevTopic}
            onClick={() => prevTopic && useAppStore.getState().setCurrentTopic(prevTopic)}
            className={`gap-1 ${prevTopic ? `hover:bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'} hover:text-white hover:border-transparent` : ''} transition-all duration-200`}
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          <span className="text-xs text-muted-foreground font-medium">
            {currentIdx + 1} / {allTopicIds.length}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={!nextTopic}
            onClick={() => nextTopic && useAppStore.getState().setCurrentTopic(nextTopic)}
            className={`gap-1 ${nextTopic ? `hover:bg-gradient-to-r ${moduleColorAccent[moduleColor] || 'from-emerald-500 to-cyan-500'} hover:text-white hover:border-transparent` : ''} transition-all duration-200`}
          >
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

// Visualization Panel
const calculatorTopicIds = ['motion-transformations', 'motion-problems', 'kinematics-dh-notation', 'kinematics-forward', 'kinematics-inverse', 'embedded-pwm']

function VisualizationPanel({ topicId }: { topicId: string }) {
  const showCalculator = calculatorTopicIds.includes(topicId)
  const isEmbeddedCodeTopic = ['embedded-avr', 'embedded-interfacing', 'embedded-communication', 'embedded-pwm'].includes(topicId)

  return (
    <div className="space-y-6">
      {topicId === 'intro-classification' && <CoordinateSystemViz />}
      {topicId === 'components-arms' && <RobotArmTypesViz />}
      {topicId === 'motion-transformations' && <TransformationViz />}
      {topicId === 'kinematics-forward' && <ForwardKinematicsViz />}
      {topicId === 'kinematics-forward' && <RobotWorkspaceSimulator defaultMode="fk" />}
      {topicId === 'kinematics-inverse' && <InverseKinematicsViz />}
      {topicId === 'kinematics-inverse' && <RobotWorkspaceSimulator defaultMode="ik" />}
      {topicId === 'motion-analysis' && <RobotWorkspaceSimulator defaultMode="fk" />}
      {topicId === 'trajectory-planning' && <TrajectoryViz />}
      {topicId === 'embedded-pwm' && <PWMViz />}
      {topicId === 'components-locomotion' && <LocomotionViz />}
      {topicId === 'actuators-position-sensors' && <EncoderViz />}
      {topicId === 'trajectory-obstacle' && <ObstacleAvoidanceViz />}
      {(topicId === 'embedded-avr' || topicId === 'embedded-interfacing') && <EmbeddedPinViz />}

      {showCalculator && <KinematicsCalculator topicId={topicId} />}

      {/* Code examples for embedded topics in Visualize tab */}
      {isEmbeddedCodeTopic && <CodeExamples topicId={topicId} />}

      {!['intro-classification', 'components-arms', 'motion-transformations', 'kinematics-forward', 'kinematics-inverse', 'motion-analysis', 'trajectory-planning', 'trajectory-obstacle', 'embedded-pwm', 'components-locomotion', 'actuators-position-sensors', 'embedded-avr', 'embedded-interfacing'].includes(topicId) && !showCalculator && !isEmbeddedCodeTopic && (
        <div className="text-center py-12 space-y-3">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto">
            <Eye className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold">Interactive Visualization</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Explore the concepts interactively in the Learn tab. This topic&apos;s visualizations are integrated into the learning content.
          </p>
        </div>
      )}
    </div>
  )
}

// Coordinate System Visualization
function CoordinateSystemViz() {
  const [activeType, setActiveType] = useState(0)
  const types = [
    { name: 'Cartesian (PPP)', color: '#10b981', workspace: 'Rectangular' },
    { name: 'Cylindrical (RPP)', color: '#14b8a6', workspace: 'Cylindrical' },
    { name: 'Spherical (RRP)', color: '#06b6d4', workspace: 'Spherical' },
    { name: 'SCARA (RRP+R)', color: '#0ea5e9', workspace: 'Cylindrical' },
    { name: 'Articulated (RRR)', color: '#f59e0b', workspace: 'Complex' },
  ]

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Robot Coordinate Systems</CardTitle>
          <CardDescription>Click each type to see its workspace and joint configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            {types.map((type, idx) => (
              <Button
                key={idx}
                variant={activeType === idx ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
                onClick={() => setActiveType(idx)}
                style={activeType === idx ? { backgroundColor: type.color } : {}}
              >
                {type.name}
              </Button>
            ))}
          </div>
          
          <div className="relative aspect-square max-w-md mx-auto bg-muted/30 rounded-xl border overflow-hidden">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              {/* Grid */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1"/>
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid)" />
              
              {/* Axes */}
              <line x1="200" y1="200" x2="350" y2="200" stroke="#ef4444" strokeWidth="2" />
              <line x1="200" y1="200" x2="200" y2="50" stroke="#22c55e" strokeWidth="2" />
              <line x1="200" y1="200" x2="130" y2="270" stroke="#3b82f6" strokeWidth="2" />
              <text x="355" y="205" fill="#ef4444" fontSize="14" fontWeight="bold">X</text>
              <text x="205" y="45" fill="#22c55e" fontSize="14" fontWeight="bold">Y</text>
              <text x="115" y="285" fill="#3b82f6" fontSize="14" fontWeight="bold">Z</text>
              
              {/* Workspace shapes */}
              {activeType === 0 && (
                <g>
                  <rect x="120" y="70" width="160" height="130" fill={types[0].color} opacity="0.2" stroke={types[0].color} strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="200" y1="200" x2="200" y2="70" stroke={types[0].color} strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="200" y1="135" x2="120" y2="135" stroke={types[0].color} strokeWidth="1" strokeDasharray="3,3" />
                  <text x="125" y="65" fill={types[0].color} fontSize="11">Rectangular Workspace</text>
                </g>
              )}
              {activeType === 1 && (
                <g>
                  <ellipse cx="200" cy="135" rx="80" ry="65" fill={types[1].color} opacity="0.2" stroke={types[1].color} strokeWidth="2" strokeDasharray="5,5" />
                  <text x="125" y="65" fill={types[1].color} fontSize="11">Cylindrical Workspace</text>
                </g>
              )}
              {activeType === 2 && (
                <g>
                  <circle cx="200" cy="135" r="65" fill={types[2].color} opacity="0.2" stroke={types[2].color} strokeWidth="2" strokeDasharray="5,5" />
                  <text x="135" y="65" fill={types[2].color} fontSize="11">Spherical Workspace</text>
                </g>
              )}
              {activeType === 3 && (
                <g>
                  <ellipse cx="200" cy="135" rx="80" ry="55" fill={types[3].color} opacity="0.2" stroke={types[3].color} strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="200" y1="200" x2="240" y2="135" stroke={types[3].color} strokeWidth="2.5" />
                  <line x1="240" y1="135" x2="200" y2="110" stroke={types[3].color} strokeWidth="2.5" />
                  <circle cx="240" cy="135" r="4" fill={types[3].color} />
                  <circle cx="200" cy="110" r="4" fill={types[3].color} />
                  <text x="120" y="65" fill={types[3].color} fontSize="11">SCARA Arm Configuration</text>
                </g>
              )}
              {activeType === 4 && (
                <g>
                  <circle cx="200" cy="135" r="65" fill={types[4].color} opacity="0.15" stroke={types[4].color} strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="200" y1="200" x2="230" y2="155" stroke={types[4].color} strokeWidth="2.5" />
                  <line x1="230" y1="155" x2="195" y2="110" stroke={types[4].color} strokeWidth="2.5" />
                  <line x1="195" y1="110" x2="220" y2="85" stroke={types[4].color} strokeWidth="2.5" />
                  <circle cx="230" cy="155" r="4" fill={types[4].color} />
                  <circle cx="195" cy="110" r="4" fill={types[4].color} />
                  <circle cx="220" cy="85" r="4" fill={types[4].color} />
                  <text x="120" y="65" fill={types[4].color} fontSize="11">Articulated Arm (3 Revolute)</text>
                </g>
              )}
              
              {/* Base */}
              <rect x="185" y="195" width="30" height="10" fill="currentColor" opacity="0.3" rx="2" />
            </svg>
          </div>

          <div className="mt-4 text-center">
            <Badge style={{ backgroundColor: types[activeType].color, color: 'white' }}>
              {types[activeType].workspace} Workspace
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Robot Arm Types Visualization
function RobotArmTypesViz() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Robot Arm Configurations</CardTitle>
        <CardDescription>Visual comparison of common robot arm types</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Cartesian', joints: 'PPP', desc: '3 linear axes', color: '#10b981' },
            { name: 'SCARA', joints: 'RRP+R', desc: 'Horizontal arm + vertical', color: '#0ea5e9' },
            { name: 'Articulated', joints: 'RRR', desc: '3 rotational joints', color: '#f59e0b' },
            { name: 'Delta/Parallel', joints: '3×RR', desc: 'Parallel linkages', color: '#ef4444' },
            { name: 'Cylindrical', joints: 'RPP', desc: 'Rotation + 2 linear', color: '#14b8a6' },
            { name: 'Spherical', joints: 'RRP', desc: '2 rotations + linear', color: '#06b6d4' },
          ].map((arm, idx) => (
            <Card key={idx} className="hover:shadow-md transition-shadow">
              <CardContent className="p-3">
                <div className="aspect-square bg-muted/30 rounded-lg border mb-2 flex items-center justify-center relative overflow-hidden">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="85" r="5" fill="currentColor" opacity="0.3" />
                    {idx === 0 && (
                      <g stroke={arm.color} strokeWidth="2.5" fill="none">
                        <line x1="50" y1="80" x2="50" y2="50" />
                        <line x1="50" y1="50" x2="80" y2="50" />
                        <line x1="80" y1="50" x2="80" y2="30" />
                        <circle cx="50" cy="50" r="3" fill={arm.color} />
                        <circle cx="80" cy="50" r="3" fill={arm.color} />
                      </g>
                    )}
                    {idx === 1 && (
                      <g stroke={arm.color} strokeWidth="2.5" fill="none">
                        <line x1="50" y1="80" x2="65" y2="55" />
                        <line x1="65" y1="55" x2="40" y2="35" />
                        <circle cx="65" cy="55" r="3" fill={arm.color} />
                        <circle cx="40" cy="35" r="3" fill={arm.color} />
                      </g>
                    )}
                    {idx === 2 && (
                      <g stroke={arm.color} strokeWidth="2.5" fill="none">
                        <line x1="50" y1="80" x2="60" y2="55" />
                        <line x1="60" y1="55" x2="45" y2="35" />
                        <line x1="45" y1="35" x2="55" y2="18" />
                        <circle cx="60" cy="55" r="3" fill={arm.color} />
                        <circle cx="45" cy="35" r="3" fill={arm.color} />
                      </g>
                    )}
                    {idx === 3 && (
                      <g stroke={arm.color} strokeWidth="2" fill="none">
                        <line x1="20" y1="75" x2="50" y2="40" />
                        <line x1="50" y1="75" x2="50" y2="40" />
                        <line x1="80" y1="75" x2="50" y2="40" />
                        <circle cx="50" cy="40" r="4" fill={arm.color} />
                      </g>
                    )}
                    {idx === 4 && (
                      <g stroke={arm.color} strokeWidth="2.5" fill="none">
                        <path d="M 50 80 L 50 55" />
                        <line x1="50" y1="55" x2="75" y2="40" />
                        <circle cx="50" cy="55" r="3" fill={arm.color} />
                        <path d="M 45 80 A 25 25 0 0 1 75 55" strokeDasharray="3,3" />
                      </g>
                    )}
                    {idx === 5 && (
                      <g stroke={arm.color} strokeWidth="2.5" fill="none">
                        <line x1="50" y1="80" x2="65" y2="55" />
                        <line x1="65" y1="55" x2="65" y2="30" />
                        <circle cx="65" cy="55" r="3" fill={arm.color} />
                        <path d="M 45 80 A 30 30 0 0 1 75 50" strokeDasharray="3,3" />
                      </g>
                    )}
                  </svg>
                </div>
                <h4 className="font-semibold text-sm text-center">{arm.name}</h4>
                <p className="text-[10px] text-muted-foreground text-center">{arm.joints} • {arm.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Transformation Visualization
function TransformationViz() {
  const [angle, setAngle] = useState(45)
  const [tx, setTx] = useState(2)
  const [ty, setTy] = useState(1)
  const rad = (angle * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Homogeneous Transformation Visualizer</CardTitle>
        <CardDescription>Adjust rotation and translation to see the transformation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium">Rotation θ = {angle}°</label>
              <input type="range" min="0" max="360" value={angle} onChange={e => setAngle(+e.target.value)} className="w-full accent-primary" />
            </div>
            <div>
              <label className="text-xs font-medium">Translation X = {tx}</label>
              <input type="range" min="-5" max="5" step="0.5" value={tx} onChange={e => setTx(+e.target.value)} className="w-full accent-primary" />
            </div>
            <div>
              <label className="text-xs font-medium">Translation Y = {ty}</label>
              <input type="range" min="-5" max="5" step="0.5" value={ty} onChange={e => setTy(+e.target.value)} className="w-full accent-primary" />
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg border p-3 font-mono text-[10px] leading-relaxed overflow-x-auto">
            <p className="font-sans font-semibold text-xs mb-2">Transformation Matrix:</p>
            <pre>{`T = | ${cos.toFixed(3)}  ${(-sin).toFixed(3)}  0  ${tx.toFixed(1)} |
    | ${sin.toFixed(3)}   ${cos.toFixed(3)}  0  ${ty.toFixed(1)} |
    |  0.000   0.000  1  0.0 |
    |  0.000   0.000  0  1.0 |`}</pre>
          </div>
        </div>

        <div className="aspect-[4/3] bg-muted/30 rounded-xl border overflow-hidden max-w-lg mx-auto">
          <svg viewBox="0 0 400 300" className="w-full h-full">
            <defs>
              <pattern id="tgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.1"/>
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#tgrid)" />
            
            {/* Original frame */}
            <g transform="translate(100, 200)">
              <line x1="0" y1="0" x2="60" y2="0" stroke="#ef4444" strokeWidth="2.5" />
              <line x1="0" y1="0" x2="0" y2="-60" stroke="#22c55e" strokeWidth="2.5" />
              <text x="65" y="5" fill="#ef4444" fontSize="12" fontWeight="bold">X</text>
              <text x="-5" y="-65" fill="#22c55e" fontSize="12" fontWeight="bold">Y</text>
              <text x="-15" y="15" fill="currentColor" fontSize="10" opacity="0.5">O</text>
            </g>
            
            {/* Transformed frame */}
            <g transform={`translate(${100 + tx * 30}, ${200 - ty * 30}) rotate(${-angle})`}>
              <line x1="0" y1="0" x2="60" y2="0" stroke="#8b5cf6" strokeWidth="2.5" />
              <line x1="0" y1="0" x2="0" y2="-60" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="65" y="5" fill="#8b5cf6" fontSize="12" fontWeight="bold">X&apos;</text>
              <text x="-5" y="-65" fill="#f59e0b" fontSize="12" fontWeight="bold">Y&apos;</text>
              <circle r="3" fill="#8b5cf6" />
            </g>
            
            {/* Translation arrow */}
            <line x1="100" y1="200" x2={100 + tx * 30} y2={200 - ty * 30} stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

// Forward Kinematics Visualization
function ForwardKinematicsViz() {
  const [theta1, setTheta1] = useState(30)
  const [theta2, setTheta2] = useState(45)
  const L1 = 120
  const L2 = 100
  const rad1 = (theta1 * Math.PI) / 180
  const rad2 = ((theta1 + theta2) * Math.PI) / 180
  const x1 = L1 * Math.cos(rad1)
  const y1 = L1 * Math.sin(rad1)
  const x2 = x1 + L2 * Math.cos(rad2)
  const y2 = y1 + L2 * Math.sin(rad2)

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">2-Link Forward Kinematics</CardTitle>
        <CardDescription>Adjust joint angles to see end-effector position</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium">θ₁ = {theta1}°</label>
              <input type="range" min="-180" max="180" value={theta1} onChange={e => setTheta1(+e.target.value)} className="w-full accent-primary" />
            </div>
            <div>
              <label className="text-xs font-medium">θ₂ = {theta2}°</label>
              <input type="range" min="-180" max="180" value={theta2} onChange={e => setTheta2(+e.target.value)} className="w-full accent-primary" />
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg border p-3 font-mono text-[10px] leading-relaxed">
            <p className="font-sans font-semibold text-xs mb-2">End-Effector Position:</p>
            <pre>{`x = L₁cos(θ₁) + L₂cos(θ₁+θ₂)
  = ${L1}×cos(${theta1}°) + ${L2}×cos(${theta1+theta2}°)
  = ${x2.toFixed(2)}

y = L₁sin(θ₁) + L₂sin(θ₁+θ₂)
  = ${L1}×sin(${theta1}°) + ${L2}×sin(${theta1+theta2}°)
  = ${y2.toFixed(2)}

φ = θ₁ + θ₂ = ${theta1 + theta2}°`}</pre>
          </div>
        </div>

        <div className="aspect-[4/3] bg-muted/30 rounded-xl border overflow-hidden max-w-lg mx-auto">
          <svg viewBox="0 0 400 300" className="w-full h-full">
            <defs>
              <pattern id="fkgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.1"/>
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#fkgrid)" />
            
            <g transform="translate(150, 250)">
              {/* Workspace circle */}
              <circle cx="0" cy="0" r={L1 + L2} fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.3" />
              <circle cx="0" cy="0" r={Math.abs(L1 - L2)} fill="none" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.3" />
              
              {/* Base */}
              <rect x="-10" y="0" width="20" height="8" fill="currentColor" opacity="0.2" rx="2" />
              
              {/* Link 1 */}
              <line x1="0" y1="0" x2={x1} y2={-y1} stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
              <circle cx="0" cy="0" r="5" fill="#3b82f6" />
              <circle cx={x1} cy={-y1} r="5" fill="#8b5cf6" />
              
              {/* Link 2 */}
              <line x1={x1} y1={-y1} x2={x2} y2={-y2} stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" />
              
              {/* End effector */}
              <circle cx={x2} cy={-y2} r="4" fill="#f59e0b" stroke="#f59e0b" strokeWidth="2" />
              
              {/* Angle arcs */}
              <path d={`M 30 0 A 30 30 0 ${theta1 > 180 ? 1 : 0} 0 ${30 * Math.cos(rad1)} ${-30 * Math.sin(rad1)}`} fill="none" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="35" y="-5" fill="#3b82f6" fontSize="10">θ₁</text>
            </g>
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

// Inverse Kinematics Visualization
function InverseKinematicsViz() {
  const [targetX, setTargetX] = useState(150)
  const [targetY, setTargetY] = useState(100)
  const L1 = 120
  const L2 = 100
  const dist = Math.sqrt(targetX * targetX + targetY * targetY)
  const reachable = dist <= (L1 + L2) && dist >= Math.abs(L1 - L2)
  
  let theta1_up = 0, theta2_up = 0, theta1_down = 0, theta2_down = 0
  if (reachable) {
    const cosTheta2 = (targetX * targetX + targetY * targetY - L1 * L1 - L2 * L2) / (2 * L1 * L2)
    const c2 = Math.max(-1, Math.min(1, cosTheta2))
    theta2_up = Math.acos(c2)
    theta2_down = -theta2_up
    const k1 = L1 + L2 * Math.cos(theta2_up)
    const k2_up = L2 * Math.sin(theta2_up)
    theta1_up = Math.atan2(targetY, targetX) - Math.atan2(k2_up, k1)
    const k2_down = L2 * Math.sin(theta2_down)
    theta1_down = Math.atan2(targetY, targetX) - Math.atan2(k2_down, k1)
  }

  const drawArm = (t1: number, t2: number, color: string) => {
    const rad1 = t1 * Math.PI / 180
    const rad2 = (t1 + t2) * Math.PI / 180
    const jx = L1 * Math.cos(rad1)
    const jy = L1 * Math.sin(rad1)
    const ex = jx + L2 * Math.cos(rad2)
    const ey = jy + L2 * Math.sin(rad2)
    return { jx, jy, ex, ey, color }
  }

  const upArm = drawArm(theta1_up * 180 / Math.PI, theta2_up * 180 / Math.PI, '#3b82f6')
  const downArm = drawArm(theta1_down * 180 / Math.PI, theta2_down * 180 / Math.PI, '#ef4444')

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">2-Link Inverse Kinematics</CardTitle>
        <CardDescription>Set target position to see elbow-up and elbow-down solutions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium">Target X = {targetX}</label>
              <input type="range" min="0" max="220" value={targetX} onChange={e => setTargetX(+e.target.value)} className="w-full accent-primary" />
            </div>
            <div>
              <label className="text-xs font-medium">Target Y = {targetY}</label>
              <input type="range" min="0" max="220" value={targetY} onChange={e => setTargetY(+e.target.value)} className="w-full accent-primary" />
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={reachable ? "default" : "destructive"} className="text-xs">
                {reachable ? '✓ Reachable' : '✗ Unreachable'}
              </Badge>
              <span className="text-[10px] text-muted-foreground">dist = {dist.toFixed(1)}, max = {L1 + L2}</span>
            </div>
          </div>

          {reachable && (
            <div className="bg-muted/30 rounded-lg border p-3 font-mono text-[10px] leading-relaxed">
              <p className="font-sans font-semibold text-xs mb-2">IK Solutions:</p>
              <pre>{`Elbow UP:
  θ₁ = ${(theta1_up * 180 / Math.PI).toFixed(2)}°
  θ₂ = ${(theta2_up * 180 / Math.PI).toFixed(2)}°

Elbow DOWN:
  θ₁ = ${(theta1_down * 180 / Math.PI).toFixed(2)}°
  θ₂ = ${(theta2_down * 180 / Math.PI).toFixed(2)}°`}</pre>
            </div>
          )}
        </div>

        <div className="aspect-[4/3] bg-muted/30 rounded-xl border overflow-hidden max-w-lg mx-auto">
          <svg viewBox="0 0 400 300" className="w-full h-full">
            <defs>
              <pattern id="ikgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.1"/>
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#ikgrid)" />
            
            <g transform="translate(100, 250)">
              {/* Workspace */}
              <circle cx="0" cy="0" r={L1 + L2} fill="none" stroke="#10b981" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.3" />
              
              {/* Base */}
              <rect x="-10" y="0" width="20" height="8" fill="currentColor" opacity="0.2" rx="2" />
              
              {/* Target */}
              <circle cx={targetX} cy={-targetY} r="5" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
              <line x1={targetX - 7} y1={-targetY} x2={targetX + 7} y2={-targetY} stroke="#f59e0b" strokeWidth="1.5" />
              <line x1={targetX} y1={-targetY - 7} x2={targetX} y2={-targetY + 7} stroke="#f59e0b" strokeWidth="1.5" />
              
              {reachable && (
                <>
                  {/* Elbow Up */}
                  <line x1="0" y1="0" x2={upArm.jx} y2={-upArm.jy} stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                  <line x1={upArm.jx} y1={-upArm.jy} x2={upArm.ex} y2={-upArm.ey} stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                  <circle cx={upArm.jx} cy={-upArm.jy} r="4" fill="#3b82f6" opacity="0.7" />
                  
                  {/* Elbow Down */}
                  <line x1="0" y1="0" x2={downArm.jx} y2={-downArm.jy} stroke="#ef4444" strokeWidth="3" strokeLinecap="round" opacity="0.5" strokeDasharray="6,3" />
                  <line x1={downArm.jx} y1={-downArm.jy} x2={downArm.ex} y2={-downArm.ey} stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" strokeDasharray="6,3" />
                  <circle cx={downArm.jx} cy={-downArm.jy} r="4" fill="#ef4444" opacity="0.5" />
                </>
              )}
              
              <circle cx="0" cy="0" r="5" fill="currentColor" opacity="0.3" />
            </g>
            
            <text x="10" y="20" fill="#3b82f6" fontSize="10">— Elbow UP</text>
            <text x="10" y="35" fill="#ef4444" fontSize="10">-- Elbow DOWN</text>
            <text x="10" y="50" fill="#f59e0b" fontSize="10">+ Target</text>
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

// Trajectory Planning Visualization
function TrajectoryViz() {
  const [duration, setDuration] = useState(2)
  const [startAngle, setStartAngle] = useState(0)
  const [endAngle, setEndAngle] = useState(90)
  
  const tf = duration
  const a0 = startAngle
  const a2 = 3 * (endAngle - startAngle) / (tf * tf)
  const a3 = -2 * (endAngle - startAngle) / (tf * tf * tf)
  
  const points = Array.from({ length: 50 }, (_, i) => {
    const t = (i / 49) * tf
    const theta = a0 + a2 * t * t + a3 * t * t * t
    const thetaDot = 2 * a2 * t + 3 * a3 * t * t
    return { t, theta, thetaDot }
  })

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Cubic Polynomial Trajectory</CardTitle>
        <CardDescription>Plan a smooth trajectory between two joint positions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-medium">Start: {startAngle}°</label>
            <input type="range" min="-180" max="180" value={startAngle} onChange={e => setStartAngle(+e.target.value)} className="w-full accent-primary" />
          </div>
          <div>
            <label className="text-xs font-medium">End: {endAngle}°</label>
            <input type="range" min="-180" max="180" value={endAngle} onChange={e => setEndAngle(+e.target.value)} className="w-full accent-primary" />
          </div>
          <div>
            <label className="text-xs font-medium">Duration: {duration}s</label>
            <input type="range" min="0.5" max="5" step="0.5" value={duration} onChange={e => setDuration(+e.target.value)} className="w-full accent-primary" />
          </div>
        </div>

        <div className="bg-muted/30 rounded-lg border p-3 font-mono text-[10px]">
          <pre>{`θ(t) = ${a0.toFixed(1)} + ${a2.toFixed(2)}t² + ${a3.toFixed(3)}t³
θ̇(t) = ${(2*a2).toFixed(2)}t + ${(3*a3).toFixed(3)}t²`}</pre>
        </div>

        <div className="aspect-[2/1] bg-muted/30 rounded-xl border overflow-hidden">
          <svg viewBox="0 0 400 200" className="w-full h-full">
            {/* Axes */}
            <line x1="40" y1="160" x2="380" y2="160" stroke="currentColor" strokeWidth="1" opacity="0.3" />
            <line x1="40" y1="20" x2="40" y2="160" stroke="currentColor" strokeWidth="1" opacity="0.3" />
            <text x="35" y="175" fill="currentColor" fontSize="9" opacity="0.5">0</text>
            <text x="380" y="175" fill="currentColor" fontSize="9" opacity="0.5">t={tf}s</text>
            
            {/* Position curve */}
            <polyline
              points={points.map(p => `${40 + (p.t / tf) * 340}, ${160 - (p.theta - Math.min(startAngle, endAngle)) / (Math.abs(endAngle - startAngle) + 10) * 130}`).join(' ')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
            />
            
            {/* Velocity curve */}
            <polyline
              points={points.map(p => {
                const maxVel = Math.max(...points.map(pp => Math.abs(pp.thetaDot)), 1)
                return `${40 + (p.t / tf) * 340}, ${160 - (p.thetaDot / maxVel) * 60 - 20}`
              }).join(' ')}
              fill="none"
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="4,2"
            />
            
            <text x="45" y="15" fill="#3b82f6" fontSize="9">— Position θ(t)</text>
            <text x="45" y="28" fill="#10b981" fontSize="9">-- Velocity θ̇(t)</text>
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

// PWM Visualization
function PWMViz() {
  const [dutyCycle, setDutyCycle] = useState(50)
  const [frequency, setFrequency] = useState(5)
  
  const period = 1000 / frequency
  const onTime = (dutyCycle / 100) * period
  const avgVoltage = (dutyCycle / 100) * 5

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">PWM Signal Visualizer</CardTitle>
        <CardDescription>Adjust duty cycle and frequency to see the PWM waveform</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium">Duty Cycle: {dutyCycle}%</label>
            <input type="range" min="0" max="100" value={dutyCycle} onChange={e => setDutyCycle(+e.target.value)} className="w-full accent-primary" />
          </div>
          <div>
            <label className="text-xs font-medium">Frequency: {frequency} Hz</label>
            <input type="range" min="1" max="20" value={frequency} onChange={e => setFrequency(+e.target.value)} className="w-full accent-primary" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <Card className="py-2">
            <p className="text-lg font-bold text-primary">{avgVoltage.toFixed(2)}V</p>
            <p className="text-[10px] text-muted-foreground">Avg Output</p>
          </Card>
          <Card className="py-2">
            <p className="text-lg font-bold text-emerald-600">{onTime.toFixed(1)}ms</p>
            <p className="text-[10px] text-muted-foreground">ON Time</p>
          </Card>
          <Card className="py-2">
            <p className="text-lg font-bold text-amber-600">{period.toFixed(1)}ms</p>
            <p className="text-[10px] text-muted-foreground">Period</p>
          </Card>
        </div>

        <div className="aspect-[3/1] bg-muted/30 rounded-xl border overflow-hidden">
          <svg viewBox="0 0 400 130" className="w-full h-full">
            <line x1="20" y1="100" x2="380" y2="100" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
            <line x1="20" y1="30" x2="380" y2="30" stroke="currentColor" strokeWidth="0.5" opacity="0.2" strokeDasharray="3,3" />
            <text x="5" y="35" fill="currentColor" fontSize="8" opacity="0.5">5V</text>
            <text x="5" y="105" fill="currentColor" fontSize="8" opacity="0.5">0V</text>
            
            {/* PWM waveform */}
            {Array.from({ length: Math.min(frequency, 8) }, (_, i) => {
              const cycleWidth = 340 / Math.min(frequency, 8)
              const startX = 20 + i * cycleWidth
              const onWidth = cycleWidth * (dutyCycle / 100)
              return (
                <g key={i}>
                  <rect x={startX} y="30" width={onWidth} height="70" fill="#3b82f6" opacity="0.2" />
                  <polyline
                    points={`${startX},100 ${startX},30 ${startX + onWidth},30 ${startX + onWidth},100 ${startX + cycleWidth},100`}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                </g>
              )
            })}
            
            {/* Average voltage line */}
            <line x1="20" y1={100 - (avgVoltage / 5) * 70} x2="380" y2={100 - (avgVoltage / 5) * 70} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6,3" />
            <text x="385" y={105 - (avgVoltage / 5) * 70} fill="#f59e0b" fontSize="8">Avg</text>
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

// Locomotion Comparison Visualization
function LocomotionViz() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Actuator Type Comparison</CardTitle>
        <CardDescription>Visual comparison of Electric, Hydraulic, and Pneumatic systems</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: 'Electric', color: '#3b82f6', icon: '⚡', bars: [
              { label: 'Power', value: 60 },
              { label: 'Precision', value: 95 },
              { label: 'Speed', value: 80 },
              { label: 'Control', value: 95 },
              { label: 'Cleanliness', value: 90 },
            ]},
            { name: 'Hydraulic', color: '#ef4444', icon: '💧', bars: [
              { label: 'Power', value: 95 },
              { label: 'Precision', value: 60 },
              { label: 'Speed', value: 55 },
              { label: 'Control', value: 70 },
              { label: 'Cleanliness', value: 40 },
            ]},
            { name: 'Pneumatic', color: '#10b981', icon: '💨', bars: [
              { label: 'Power', value: 35 },
              { label: 'Precision', value: 30 },
              { label: 'Speed', value: 90 },
              { label: 'Control', value: 35 },
              { label: 'Cleanliness', value: 85 },
            ]},
          ].map((actuator, idx) => (
            <Card key={idx} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="text-center mb-3">
                  <span className="text-2xl">{actuator.icon}</span>
                  <h4 className="font-bold text-sm mt-1" style={{ color: actuator.color }}>{actuator.name}</h4>
                </div>
                <div className="space-y-2">
                  {actuator.bars.map((bar, bIdx) => (
                    <div key={bIdx}>
                      <div className="flex justify-between text-[10px] mb-0.5">
                        <span className="text-muted-foreground">{bar.label}</span>
                        <span className="font-medium">{bar.value}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${bar.value}%` }}
                          transition={{ duration: 0.8, delay: bIdx * 0.1 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: actuator.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Encoder Visualization
function EncoderViz() {
  const [position, setPosition] = useState(0)
  const encoderBits = 4
  const maxValue = Math.pow(2, encoderBits)
  const grayCode = (n: number) => n ^ (n >> 1)
  const currentGray = grayCode(position % maxValue).toString(2).padStart(encoderBits, '0')
  const currentBinary = (position % maxValue).toString(2).padStart(encoderBits, '0')

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Encoder Output Simulator</CardTitle>
        <CardDescription>See how incremental and absolute encoders represent position</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-xs font-medium">Shaft Position: {position}° (Step {position % maxValue} of {maxValue})</label>
          <input type="range" min="0" max="360" value={position} onChange={e => setPosition(+e.target.value)} className="w-full accent-primary" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="border-blue-500/30">
            <CardContent className="p-3 text-center">
              <h4 className="text-xs font-semibold text-blue-600 mb-2">Absolute Encoder (4-bit Gray Code)</h4>
              <div className="flex justify-center gap-1 mb-2">
                {currentGray.split('').map((bit, i) => (
                  <div key={i} className={`h-8 w-8 rounded flex items-center justify-center font-mono text-sm font-bold ${bit === '1' ? 'bg-blue-500 text-white' : 'bg-muted'}`}>
                    {bit}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground">Gray: {currentGray} = Position {position % maxValue}</p>
            </CardContent>
          </Card>
          
          <Card className="border-emerald-500/30">
            <CardContent className="p-3 text-center">
              <h4 className="text-xs font-semibold text-emerald-600 mb-2">Binary Representation</h4>
              <div className="flex justify-center gap-1 mb-2">
                {currentBinary.split('').map((bit, i) => (
                  <div key={i} className={`h-8 w-8 rounded flex items-center justify-center font-mono text-sm font-bold ${bit === '1' ? 'bg-emerald-500 text-white' : 'bg-muted'}`}>
                    {bit}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground">Binary: {currentBinary} = Position {position % maxValue}</p>
            </CardContent>
          </Card>
        </div>

        <div className="aspect-[3/1] bg-muted/30 rounded-xl border overflow-hidden max-w-md mx-auto">
          <svg viewBox="0 0 300 100" className="w-full h-full">
            <circle cx="150" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
            {Array.from({ length: maxValue }, (_, i) => {
              const angle = (i / maxValue) * 360
              const gray = grayCode(i)
              const bits = gray.toString(2).padStart(encoderBits, '0')
              const isCurrent = i === position % maxValue
              return (
                <g key={i} transform={`rotate(${angle}, 150, 50)`}>
                  <line
                    x1="150" y1="12" x2="150" y2="22"
                    stroke={isCurrent ? '#3b82f6' : 'currentColor'}
                    strokeWidth={isCurrent ? 3 : 1}
                    opacity={isCurrent ? 1 : 0.3}
                  />
                </g>
              )
            })}
            <circle cx="150" cy="50" r="5" fill="#3b82f6" />
            <line
              x1="150" y1="50"
              x2="150" y2="15"
              stroke="#3b82f6"
              strokeWidth="2"
              transform={`rotate(${position}, 150, 50)`}
            />
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}
