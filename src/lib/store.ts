import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type TopicId = 
  | 'intro'
  | 'intro-applications'
  | 'intro-classification'
  | 'components-overview'
  | 'components-arms'
  | 'components-end-effectors'
  | 'components-locomotion'
  | 'motion-analysis'
  | 'motion-transformations'
  | 'motion-problems'
  | 'kinematics-specifications'
  | 'kinematics-dh-notation'
  | 'kinematics-forward'
  | 'kinematics-inverse'
  | 'trajectory-planning'
  | 'trajectory-obstacle'
  | 'actuators-overview'
  | 'actuators-position-sensors'
  | 'actuators-velocity-sensors'
  | 'embedded-intro'
  | 'embedded-avr'
  | 'embedded-interfacing'
  | 'embedded-communication'
  | 'embedded-pwm'
  | 'mini-project'

export interface Topic {
  id: TopicId
  title: string
  description: string
  moduleId: string
  moduleTitle: string
  icon: string
  hasVisualization: boolean
  hasQuiz: boolean
  hasCalculator: boolean
}

export type GoalType = 'topics_completed' | 'quiz_score' | 'study_time' | 'streak_days' | 'module_completion'
export type GoalStatus = 'active' | 'completed' | 'failed'
export type MilestoneLevel = 'bronze' | 'silver' | 'gold'

export interface Goal {
  id: string
  title: string
  type: GoalType
  target: number
  current: number
  deadline: string | null
  status: GoalStatus
  milestone: MilestoneLevel
  createdAt: number
}

export interface Module {
  id: string
  title: string
  icon: string
  color: string
  topics: TopicId[]
}

export const modules: Module[] = [
  {
    id: 'module-1',
    title: 'Introduction to Automation & Robotics',
    icon: 'Bot',
    color: 'emerald',
    topics: ['intro', 'intro-applications', 'intro-classification']
  },
  {
    id: 'module-2',
    title: 'Components of Industrial Robotics',
    icon: 'Cpu',
    color: 'teal',
    topics: ['components-overview', 'components-arms', 'components-end-effectors', 'components-locomotion']
  },
  {
    id: 'module-3',
    title: 'Motion Analysis',
    icon: 'Move3d',
    color: 'cyan',
    topics: ['motion-analysis', 'motion-transformations', 'motion-problems']
  },
  {
    id: 'module-4',
    title: 'Manipulator Kinematics',
    icon: 'Calculator',
    color: 'sky',
    topics: ['kinematics-specifications', 'kinematics-dh-notation', 'kinematics-forward', 'kinematics-inverse']
  },
  {
    id: 'module-5',
    title: 'Trajectory Planning',
    icon: 'Route',
    color: 'amber',
    topics: ['trajectory-planning', 'trajectory-obstacle']
  },
  {
    id: 'module-6',
    title: 'Robot Actuators & Feedback',
    icon: 'Gauge',
    color: 'orange',
    topics: ['actuators-overview', 'actuators-position-sensors', 'actuators-velocity-sensors']
  },
  {
    id: 'module-7',
    title: 'Embedded Systems',
    icon: 'CircuitBoard',
    color: 'rose',
    topics: ['embedded-intro', 'embedded-avr', 'embedded-interfacing', 'embedded-communication', 'embedded-pwm']
  },
  {
    id: 'module-8',
    title: 'Mini Project',
    icon: 'Rocket',
    color: 'violet',
    topics: ['mini-project']
  }
]

export const topics: Record<TopicId, Topic> = {
  'intro': {
    id: 'intro',
    title: 'What is Automation & Robotics?',
    description: 'Fundamental concepts, definitions, and the evolution of automation and robotics',
    moduleId: 'module-1',
    moduleTitle: 'Introduction to Automation & Robotics',
    icon: 'BookOpen',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'intro-applications': {
    id: 'intro-applications',
    title: 'Present & Future Applications',
    description: 'Current and emerging applications across industries',
    moduleId: 'module-1',
    moduleTitle: 'Introduction to Automation & Robotics',
    icon: 'Globe',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'intro-classification': {
    id: 'intro-classification',
    title: 'Classification by Coordinate System',
    description: 'Cartesian, Cylindrical, Spherical, SCARA, and Articulated robot configurations',
    moduleId: 'module-1',
    moduleTitle: 'Introduction to Automation & Robotics',
    icon: 'Box',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'components-overview': {
    id: 'components-overview',
    title: 'Function Line Diagram & Architecture',
    description: 'Function line diagram representation of robot arms and overall architecture',
    moduleId: 'module-2',
    moduleTitle: 'Components of Industrial Robotics',
    icon: 'GitBranch',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'components-arms': {
    id: 'components-arms',
    title: 'Common Types of Robot Arms',
    description: 'Detailed study of various robot arm configurations and their characteristics',
    moduleId: 'module-2',
    moduleTitle: 'Components of Industrial Robotics',
    icon: 'Arm',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'components-end-effectors': {
    id: 'components-end-effectors',
    title: 'End Effectors',
    description: 'Degrees of freedom, requirements, challenges, and determination of end effectors',
    moduleId: 'module-2',
    moduleTitle: 'Components of Industrial Robotics',
    icon: 'Hand',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'components-locomotion': {
    id: 'components-locomotion',
    title: 'Locomotion Devices',
    description: 'Comparison of Electric, Hydraulic, and Pneumatic locomotion types',
    moduleId: 'module-2',
    moduleTitle: 'Components of Industrial Robotics',
    icon: 'Zap',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'motion-analysis': {
    id: 'motion-analysis',
    title: 'Introduction to Motion Analysis',
    description: 'Fundamentals of robot motion, coordinate frames, and transformation concepts',
    moduleId: 'module-3',
    moduleTitle: 'Motion Analysis',
    icon: 'Move',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'motion-transformations': {
    id: 'motion-transformations',
    title: 'Homogeneous Transformations',
    description: 'Rotation and translation transformations with interactive matrix operations',
    moduleId: 'module-3',
    moduleTitle: 'Motion Analysis',
    icon: 'RotateCw',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: true
  },
  'motion-problems': {
    id: 'motion-problems',
    title: 'Numerical Problems - Motion',
    description: 'Practice problems on homogeneous transformations, rotation matrices, and translations',
    moduleId: 'module-3',
    moduleTitle: 'Motion Analysis',
    icon: 'FileText',
    hasVisualization: false,
    hasQuiz: true,
    hasCalculator: true
  },
  'kinematics-specifications': {
    id: 'kinematics-specifications',
    title: 'Specifications of Matrices',
    description: 'Understanding transformation matrices and their specifications in robotics',
    moduleId: 'module-4',
    moduleTitle: 'Manipulator Kinematics',
    icon: 'Grid3x3',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'kinematics-dh-notation': {
    id: 'kinematics-dh-notation',
    title: 'D-H Notation',
    description: "Denavit-Hartenberg convention for representing robot kinematics",
    moduleId: 'module-4',
    moduleTitle: 'Manipulator Kinematics',
    icon: 'Ruler',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: true
  },
  'kinematics-forward': {
    id: 'kinematics-forward',
    title: 'Forward Kinematics',
    description: 'Computing end-effector position from joint parameters with numerical problems',
    moduleId: 'module-4',
    moduleTitle: 'Manipulator Kinematics',
    icon: 'ArrowRight',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: true
  },
  'kinematics-inverse': {
    id: 'kinematics-inverse',
    title: 'Inverse Kinematics',
    description: 'Determining joint parameters from desired end-effector position with problems',
    moduleId: 'module-4',
    moduleTitle: 'Manipulator Kinematics',
    icon: 'ArrowLeft',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: true
  },
  'trajectory-planning': {
    id: 'trajectory-planning',
    title: 'Trajectory & Path Planning',
    description: 'Methods for planning smooth trajectories and paths for robot manipulators',
    moduleId: 'module-5',
    moduleTitle: 'Trajectory Planning',
    icon: 'Waypoints',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'trajectory-obstacle': {
    id: 'trajectory-obstacle',
    title: 'Obstacle Avoidance',
    description: 'Algorithms and strategies for avoiding obstacles during path execution',
    moduleId: 'module-5',
    moduleTitle: 'Trajectory Planning',
    icon: 'ShieldAlert',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'actuators-overview': {
    id: 'actuators-overview',
    title: 'Robot Actuators Overview',
    description: 'Types of actuators used in robotics and their characteristics',
    moduleId: 'module-6',
    moduleTitle: 'Robot Actuators & Feedback',
    icon: 'Cog',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'actuators-position-sensors': {
    id: 'actuators-position-sensors',
    title: 'Position Sensors',
    description: 'Potentiometers, resolvers, and encoders for position measurement',
    moduleId: 'module-6',
    moduleTitle: 'Robot Actuators & Feedback',
    icon: 'Target',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'actuators-velocity-sensors': {
    id: 'actuators-velocity-sensors',
    title: 'Velocity Sensors',
    description: 'Tachometers and other velocity measurement devices',
    moduleId: 'module-6',
    moduleTitle: 'Robot Actuators & Feedback',
    icon: 'Activity',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'embedded-intro': {
    id: 'embedded-intro',
    title: 'Introduction to Embedded Systems',
    description: 'Fundamentals, applications, software tools, and microcontroller families',
    moduleId: 'module-7',
    moduleTitle: 'Embedded Systems',
    icon: 'Chip',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'embedded-avr': {
    id: 'embedded-avr',
    title: 'AVR Microcontrollers',
    description: 'Architecture, programming model, and features of AVR microcontrollers',
    moduleId: 'module-7',
    moduleTitle: 'Embedded Systems',
    icon: 'MemoryStick',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'embedded-interfacing': {
    id: 'embedded-interfacing',
    title: 'Interfacing Components',
    description: 'LEDs, Switches, Relays, LCD, 7-Segment Display, ADC, Stepper & DC Motors, IR Sensors',
    moduleId: 'module-7',
    moduleTitle: 'Embedded Systems',
    icon: 'Plug',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'embedded-communication': {
    id: 'embedded-communication',
    title: 'Communication Protocols',
    description: 'Serial Communication, GSM, GPS, I2C devices interfacing',
    moduleId: 'module-7',
    moduleTitle: 'Embedded Systems',
    icon: 'Wifi',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: false
  },
  'embedded-pwm': {
    id: 'embedded-pwm',
    title: 'PWM & Cross Compilers',
    description: 'PWM techniques and cross-compilation for embedded development',
    moduleId: 'module-7',
    moduleTitle: 'Embedded Systems',
    icon: 'Sliders',
    hasVisualization: true,
    hasQuiz: true,
    hasCalculator: true
  },
  'mini-project': {
    id: 'mini-project',
    title: 'Mini Project',
    description: 'Software/hardware/simulation project ideas and guidelines',
    moduleId: 'module-8',
    moduleTitle: 'Mini Project',
    icon: 'Rocket',
    hasVisualization: true,
    hasQuiz: false,
    hasCalculator: false
  }
}

interface AppState {
  currentTopic: TopicId | null
  sidebarOpen: boolean
  completedTopics: Set<TopicId>
  quizScores: Record<string, number>
  bookmarks: TopicId[]
  searchQuery: string
  lastVisitDate: string
  currentStreak: number
  longestStreak: number
  notes: Record<string, string>
  recentTopics: TopicId[]
  recentTopicTimestamps: Record<string, number>
  quizAnswers: Record<string, number[]>
  timerDuration: number
  timerRemaining: number
  timerRunning: boolean
  timerSessionsToday: number
  timerLastDate: string
  practiceProgress: Set<string>
  dailyChallengeDate: string
  dailyChallengeAnswered: boolean
  dailyChallengeCorrect: boolean
  dailyChallengeStreak: number
  spacedRepetitionReviews: Record<string, number>
  spacedRepetitionToday: number
  spacedRepetitionLastDate: string
  dailyStudyGoal: number
  studyPlanGoals: Record<string, number>
  studyPlanCompleted: Record<string, number>
  topicRatings: Record<string, number>
  studyHistory: Record<string, string[]>
  goals: Goal[]
  joinedRooms: string[]

  setCurrentTopic: (topic: TopicId | null) => void
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  markCompleted: (topic: TopicId) => void
  setQuizScore: (topicId: string, score: number) => void
  toggleBookmark: (topic: TopicId) => void
  setSearchQuery: (query: string) => void
  updateStreak: () => void
  setNote: (topicId: string, note: string) => void
  clearNote: (topicId: string) => void
  addRecentTopic: (topic: TopicId) => void
  setQuizAnswers: (topicId: string, answers: number[]) => void
  setTimerDuration: (duration: number) => void
  startTimer: () => void
  pauseTimer: () => void
  resetTimer: () => void
  completeTimerSession: () => void
  markPracticeCompleted: (id: string) => void
  markDailyChallenge: (correct: boolean) => void
  markSpacedReview: (topicId: string) => void
  setDailyStudyGoal: (goal: number) => void
  setStudyPlanGoal: (date: string, goal: number) => void
  setTopicRating: (topicId: string, rating: number) => void
  addStudyEntry: (topicId: string) => void
  addGoal: (goal: Omit<Goal, 'id' | 'current' | 'status' | 'createdAt'>) => void
  updateGoalProgress: (goalId: string, current: number) => void
  completeGoal: (goalId: string) => void
  removeGoal: (goalId: string) => void
  joinRoom: (roomId: string) => void
  leaveRoom: (roomId: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentTopic: null as TopicId | null,
      sidebarOpen: false,
      completedTopics: new Set<TopicId>(),
      quizScores: {} as Record<string, number>,
      bookmarks: [] as TopicId[],
      searchQuery: '',
      lastVisitDate: '',
      currentStreak: 0,
      longestStreak: 0,
      notes: {} as Record<string, string>,
      recentTopics: [] as TopicId[],
      recentTopicTimestamps: {} as Record<string, number>,
      quizAnswers: {} as Record<string, number[]>,
      timerDuration: 25 * 60,
      timerRemaining: 25 * 60,
      timerRunning: false,
      timerSessionsToday: 0,
      timerLastDate: '',
      practiceProgress: new Set<string>(),
      dailyChallengeDate: '',
      dailyChallengeAnswered: false,
      dailyChallengeCorrect: false,
      dailyChallengeStreak: 0,
      spacedRepetitionReviews: {} as Record<string, number>,
      spacedRepetitionToday: 0,
      spacedRepetitionLastDate: '',
      dailyStudyGoal: 1,
      studyPlanGoals: {} as Record<string, number>,
      studyPlanCompleted: {} as Record<string, number>,
      topicRatings: {} as Record<string, number>,
      studyHistory: {} as Record<string, string[]>,
      goals: [] as Goal[],
      joinedRooms: [] as string[],
      setCurrentTopic: (topic) => set((state) => {
        if (topic) {
          const updated = [topic, ...state.recentTopics.filter(t => t !== topic)].slice(0, 5)
          const timestamps = {
            ...state.recentTopicTimestamps,
            [topic]: Date.now(),
          }
          return { currentTopic: topic, recentTopics: updated, recentTopicTimestamps: timestamps }
        }
        return { currentTopic: topic }
      }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      markCompleted: (topic) => set((state) => ({
        completedTopics: new Set([...state.completedTopics, topic])
      })),
      setQuizScore: (topicId, score) => set((state) => ({
        quizScores: { ...state.quizScores, [topicId]: score }
      })),
      toggleBookmark: (topic) => set((state) => ({
        bookmarks: state.bookmarks.includes(topic)
          ? state.bookmarks.filter(t => t !== topic)
          : [...state.bookmarks, topic]
      })),
      setSearchQuery: (query) => set({ searchQuery: query }),
      updateStreak: () => set((state) => {
        const today = new Date().toISOString().split('T')[0]
        if (state.lastVisitDate === today) return state
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
        let newStreak = state.lastVisitDate === yesterday ? state.currentStreak + 1 : 1
        const newLongest = Math.max(state.longestStreak, newStreak)
        return { lastVisitDate: today, currentStreak: newStreak, longestStreak: newLongest }
      }),
      setNote: (topicId, note) => set((state) => ({
        notes: { ...state.notes, [topicId]: note }
      })),
      clearNote: (topicId) => set((state) => {
        const { [topicId]: _, ...rest } = state.notes
        return { notes: rest }
      }),
      addRecentTopic: (topic) => set((state) => {
        const updated = [topic, ...state.recentTopics.filter(t => t !== topic)].slice(0, 5)
        const timestamps = {
          ...state.recentTopicTimestamps,
          [topic]: Date.now(),
        }
        return { recentTopics: updated, recentTopicTimestamps: timestamps }
      }),
      setQuizAnswers: (topicId, answers) => set((state) => ({
        quizAnswers: { ...state.quizAnswers, [topicId]: answers }
      })),
      setTimerDuration: (duration) => set({ timerDuration: duration, timerRemaining: duration, timerRunning: false }),
      startTimer: () => set({ timerRunning: true }),
      pauseTimer: () => set({ timerRunning: false }),
      resetTimer: () => set((state) => ({ timerRemaining: state.timerDuration, timerRunning: false })),
      completeTimerSession: () => set((state) => {
        const today = new Date().toISOString().split('T')[0]
        const sessions = state.timerLastDate === today ? state.timerSessionsToday + 1 : 1
        return { timerRunning: false, timerSessionsToday: sessions, timerLastDate: today, timerRemaining: state.timerDuration }
      }),
      markPracticeCompleted: (id) => set((state) => ({
        practiceProgress: new Set([...state.practiceProgress, id])
      })),
      markDailyChallenge: (correct) => set((state) => {
        const today = new Date().toISOString().split('T')[0]
        const isConsecutive = state.dailyChallengeDate
          ? (() => {
              const lastDate = new Date(state.dailyChallengeDate + 'T00:00:00')
              const todayDate = new Date(today + 'T00:00:00')
              const diff = Math.floor((todayDate.getTime() - lastDate.getTime()) / 86400000)
              return diff <= 1
            })()
          : false
        const newStreak = correct
          ? (isConsecutive ? state.dailyChallengeStreak + 1 : 1)
          : 0
        return {
          dailyChallengeDate: today,
          dailyChallengeAnswered: true,
          dailyChallengeCorrect: correct,
          dailyChallengeStreak: newStreak,
        }
      }),
      markSpacedReview: (topicId) => set((state) => {
        const today = new Date().toISOString().split('T')[0]
        const isToday = state.spacedRepetitionLastDate === today
        const newTodayCount = isToday ? state.spacedRepetitionToday + 1 : 1
        return {
          spacedRepetitionReviews: { ...state.spacedRepetitionReviews, [topicId]: Date.now() },
          spacedRepetitionToday: newTodayCount,
          spacedRepetitionLastDate: today,
        }
      }),
      setDailyStudyGoal: (goal) => set({ dailyStudyGoal: Math.max(1, Math.min(10, goal)) }),
      setStudyPlanGoal: (date, goal) => set((state) => ({
        studyPlanGoals: { ...state.studyPlanGoals, [date]: Math.max(0, Math.min(10, goal)) }
      })),
      setTopicRating: (topicId, rating) => set((state) => ({
        topicRatings: { ...state.topicRatings, [topicId]: rating }
      })),
      addStudyEntry: (topicId) => set((state) => {
        const today = new Date().toISOString().split('T')[0]
        const entries = state.studyHistory[today] || []
        if (entries.includes(topicId)) return state
        return { studyHistory: { ...state.studyHistory, [today]: [...entries, topicId] } }
      }),
      addGoal: (goalData) => set((state) => ({
        goals: [...state.goals, {
          ...goalData,
          id: `goal-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          current: 0,
          status: 'active' as GoalStatus,
          createdAt: Date.now(),
        }]
      })),
      updateGoalProgress: (goalId, current) => set((state) => ({
        goals: state.goals.map(g =>
          g.id === goalId ? { ...g, current: Math.min(current, g.target) } : g
        )
      })),
      completeGoal: (goalId) => set((state) => ({
        goals: state.goals.map(g =>
          g.id === goalId ? { ...g, status: 'completed' as GoalStatus, current: g.target } : g
        )
      })),
      removeGoal: (goalId) => set((state) => ({
        goals: state.goals.filter(g => g.id !== goalId)
      })),
      joinRoom: (roomId) => set((state) => {
        if (state.joinedRooms.includes(roomId)) return state
        return { joinedRooms: [...state.joinedRooms, roomId] }
      }),
      leaveRoom: (roomId) => set((state) => ({
        joinedRooms: state.joinedRooms.filter(id => id !== roomId)
      })),
    }),
    {
      name: 'robolearn-progress',
      partialize: (state) => ({
        completedTopics: Array.from(state.completedTopics),
        quizScores: state.quizScores,
        bookmarks: state.bookmarks,
        lastVisitDate: state.lastVisitDate,
        currentStreak: state.currentStreak,
        longestStreak: state.longestStreak,
        notes: state.notes,
        recentTopics: state.recentTopics,
        recentTopicTimestamps: state.recentTopicTimestamps,
        quizAnswers: state.quizAnswers,
        timerDuration: state.timerDuration,
        timerRemaining: state.timerRemaining,
        timerRunning: state.timerRunning,
        timerSessionsToday: state.timerSessionsToday,
        timerLastDate: state.timerLastDate,
        practiceProgress: Array.from(state.practiceProgress),
        dailyChallengeDate: state.dailyChallengeDate,
        dailyChallengeAnswered: state.dailyChallengeAnswered,
        dailyChallengeCorrect: state.dailyChallengeCorrect,
        dailyChallengeStreak: state.dailyChallengeStreak,
        spacedRepetitionReviews: state.spacedRepetitionReviews,
        spacedRepetitionToday: state.spacedRepetitionToday,
        spacedRepetitionLastDate: state.spacedRepetitionLastDate,
        dailyStudyGoal: state.dailyStudyGoal,
        studyPlanGoals: state.studyPlanGoals,
        studyPlanCompleted: state.studyPlanCompleted,
        topicRatings: state.topicRatings,
        studyHistory: state.studyHistory,
        goals: state.goals,
        joinedRooms: state.joinedRooms,
      }),
      merge: (persisted: unknown, current) => {
        const p = persisted as Record<string, unknown> | null
        if (!p) return current
        return {
          ...current,
          ...(p.completedTopics ? { completedTopics: new Set(p.completedTopics as TopicId[]) } : {}),
          ...(p.quizScores ? { quizScores: p.quizScores as Record<string, number> } : {}),
          ...(p.bookmarks ? { bookmarks: p.bookmarks as TopicId[] } : {}),
          ...(p.lastVisitDate ? { lastVisitDate: p.lastVisitDate as string } : {}),
          ...(typeof p.currentStreak === 'number' ? { currentStreak: p.currentStreak as number } : {}),
          ...(typeof p.longestStreak === 'number' ? { longestStreak: p.longestStreak as number } : {}),
          ...(p.notes ? { notes: p.notes as Record<string, string> } : {}),
          ...(Array.isArray(p.recentTopics) ? { recentTopics: p.recentTopics as TopicId[] } : {}),
          ...(p.recentTopicTimestamps && typeof p.recentTopicTimestamps === 'object' ? { recentTopicTimestamps: p.recentTopicTimestamps as Record<string, number> } : {}),
          ...(p.quizAnswers && typeof p.quizAnswers === 'object' ? { quizAnswers: p.quizAnswers as Record<string, number[]> } : {}),
          ...(typeof p.timerDuration === 'number' ? { timerDuration: p.timerDuration as number } : {}),
          ...(typeof p.timerRemaining === 'number' ? { timerRemaining: p.timerRemaining as number } : {}),
          ...(typeof p.timerRunning === 'boolean' ? { timerRunning: p.timerRunning as boolean } : {}),
          ...(typeof p.timerSessionsToday === 'number' ? { timerSessionsToday: p.timerSessionsToday as number } : {}),
          ...(typeof p.timerLastDate === 'string' ? { timerLastDate: p.timerLastDate as string } : {}),
          ...(Array.isArray(p.practiceProgress) ? { practiceProgress: new Set(p.practiceProgress as string[]) } : {}),
          ...(typeof p.dailyChallengeDate === 'string' ? { dailyChallengeDate: p.dailyChallengeDate as string } : {}),
          ...(typeof p.dailyChallengeAnswered === 'boolean' ? { dailyChallengeAnswered: p.dailyChallengeAnswered as boolean } : {}),
          ...(typeof p.dailyChallengeCorrect === 'boolean' ? { dailyChallengeCorrect: p.dailyChallengeCorrect as boolean } : {}),
          ...(typeof p.dailyChallengeStreak === 'number' ? { dailyChallengeStreak: p.dailyChallengeStreak as number } : {}),
          ...(p.spacedRepetitionReviews && typeof p.spacedRepetitionReviews === 'object' ? { spacedRepetitionReviews: p.spacedRepetitionReviews as Record<string, number> } : {}),
          ...(typeof p.spacedRepetitionToday === 'number' ? { spacedRepetitionToday: p.spacedRepetitionToday as number } : {}),
          ...(typeof p.spacedRepetitionLastDate === 'string' ? { spacedRepetitionLastDate: p.spacedRepetitionLastDate as string } : {}),
          ...(typeof p.dailyStudyGoal === 'number' ? { dailyStudyGoal: p.dailyStudyGoal as number } : {}),
          ...(p.studyPlanGoals && typeof p.studyPlanGoals === 'object' ? { studyPlanGoals: p.studyPlanGoals as Record<string, number> } : {}),
          ...(p.studyPlanCompleted && typeof p.studyPlanCompleted === 'object' ? { studyPlanCompleted: p.studyPlanCompleted as Record<string, number> } : {}),
          ...(p.topicRatings && typeof p.topicRatings === 'object' ? { topicRatings: p.topicRatings as Record<string, number> } : {}),
          ...(p.studyHistory && typeof p.studyHistory === 'object' ? { studyHistory: p.studyHistory as Record<string, string[]> } : {}),
          ...(Array.isArray(p.goals) ? { goals: p.goals as Goal[] } : {}),
          ...(Array.isArray(p.joinedRooms) ? { joinedRooms: p.joinedRooms as string[] } : {}),
        }
      },
    }
  )
)
