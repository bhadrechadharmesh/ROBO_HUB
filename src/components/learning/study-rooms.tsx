'use client'

import { useAppStore, modules } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Users, DoorOpen, Wifi, WifiOff, LogIn, LogOut,
  MessageCircle, BookOpen, Cpu, CircuitBoard, Move3d, Calculator
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useToast } from '@/hooks/use-toast'

interface StudyRoom {
  id: string
  name: string
  topic: string
  icon: React.ReactNode
  memberCount: number
  maxCapacity: number
  isActive: boolean
  color: string
  colorBg: string
  colorBorder: string
}

const STUDY_ROOMS: StudyRoom[] = [
  {
    id: 'room-kinematics',
    name: 'Kinematics Study Group',
    topic: 'Forward & Inverse Kinematics',
    icon: <Move3d className="h-4 w-4" />,
    memberCount: 12,
    maxCapacity: 20,
    isActive: true,
    color: 'text-cyan-600 dark:text-cyan-400',
    colorBg: 'bg-cyan-500/10',
    colorBorder: 'border-cyan-500/20',
  },
  {
    id: 'room-embedded',
    name: 'Embedded Systems Lab',
    topic: 'AVR Programming & Interfacing',
    icon: <CircuitBoard className="h-4 w-4" />,
    memberCount: 8,
    maxCapacity: 15,
    isActive: true,
    color: 'text-rose-600 dark:text-rose-400',
    colorBg: 'bg-rose-500/10',
    colorBorder: 'border-rose-500/20',
  },
  {
    id: 'room-trajectory',
    name: 'Trajectory Planning Workshop',
    topic: 'Path Planning & Obstacle Avoidance',
    icon: <Calculator className="h-4 w-4" />,
    memberCount: 5,
    maxCapacity: 12,
    isActive: false,
    color: 'text-amber-600 dark:text-amber-400',
    colorBg: 'bg-amber-500/10',
    colorBorder: 'border-amber-500/20',
  },
  {
    id: 'room-transformations',
    name: 'Transformations Deep Dive',
    topic: 'Homogeneous Transformations & Matrices',
    icon: <BookOpen className="h-4 w-4" />,
    memberCount: 15,
    maxCapacity: 20,
    isActive: true,
    color: 'text-sky-600 dark:text-sky-400',
    colorBg: 'bg-sky-500/10',
    colorBorder: 'border-sky-500/20',
  },
  {
    id: 'room-sensors',
    name: 'Sensors & Actuators Forum',
    topic: 'Position & Velocity Sensing',
    icon: <Cpu className="h-4 w-4" />,
    memberCount: 3,
    maxCapacity: 10,
    isActive: false,
    color: 'text-orange-600 dark:text-orange-400',
    colorBg: 'bg-orange-500/10',
    colorBorder: 'border-orange-500/20',
  },
  {
    id: 'room-miniproject',
    name: 'Mini Project Collaborative',
    topic: 'Robot Design & Integration',
    icon: <MessageCircle className="h-4 w-4" />,
    memberCount: 18,
    maxCapacity: 25,
    isActive: true,
    color: 'text-violet-600 dark:text-violet-400',
    colorBg: 'bg-violet-500/10',
    colorBorder: 'border-violet-500/20',
  },
]

export function StudyRooms() {
  const { joinedRooms, joinRoom, leaveRoom } = useAppStore()
  const { toast } = useToast()

  const handleJoinRoom = (room: StudyRoom) => {
    if (joinedRooms.includes(room.id)) {
      leaveRoom(room.id)
      toast({
        title: `Left ${room.name}`,
        description: 'You have left the study room.',
      })
    } else {
      joinRoom(room.id)
      toast({
        title: `Joined ${room.name}!`,
        description: `You're now in the ${room.topic} study room.`,
      })
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center">
          <DoorOpen className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
        </div>
        <h2 className="text-lg font-semibold">Collaborative Study Rooms</h2>
        <span className="text-xs text-muted-foreground hidden sm:inline">Learn together with peers</span>
        <Badge variant="outline" className="ml-auto text-[10px] gap-1">
          <Users className="h-3 w-3" />
          {joinedRooms.length} Joined
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {STUDY_ROOMS.map((room, idx) => {
          const isJoined = joinedRooms.includes(room.id)
          const fillPct = Math.round((room.memberCount / room.maxCapacity) * 100)
          const isFull = room.memberCount >= room.maxCapacity

          return (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
            >
              <Card className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${isJoined ? 'ring-2 ring-violet-500/30' : ''}`}>
                {/* Top gradient bar */}
                <div className={`h-1 ${isJoined ? 'bg-gradient-to-r from-violet-500 to-purple-500' : 'bg-muted/40'}`} />
                <CardContent className="p-4 space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`h-8 w-8 rounded-lg ${room.colorBg} flex items-center justify-center shrink-0 ${room.color}`}>
                        {room.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold truncate">{room.name}</h3>
                        <p className="text-[10px] text-muted-foreground truncate">{room.topic}</p>
                      </div>
                    </div>
                    {/* Activity Status */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {room.isActive ? (
                        <>
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                          </span>
                          <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">Active</span>
                        </>
                      ) : (
                        <>
                          <WifiOff className="h-2.5 w-2.5 text-muted-foreground/40" />
                          <span className="text-[10px] text-muted-foreground">Idle</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Member count & capacity bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Users className="h-3 w-3" />
                        <span>{room.memberCount} / {room.maxCapacity} members</span>
                      </div>
                      <span className={`font-medium ${isFull ? 'text-red-500' : fillPct >= 75 ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {fillPct}%
                      </span>
                    </div>
                    {/* Mini progress bar */}
                    <div className="h-1.5 bg-muted/40 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${fillPct}%` }}
                        transition={{ delay: idx * 0.08 + 0.3, duration: 0.6, ease: 'easeOut' }}
                        className={`h-full rounded-full ${
                          isFull
                            ? 'bg-red-500'
                            : fillPct >= 75
                              ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                              : 'bg-gradient-to-r from-emerald-500 to-teal-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Join/Leave Button */}
                  <Button
                    size="sm"
                    variant={isJoined ? 'outline' : 'default'}
                    className={`w-full gap-1.5 text-xs ${
                      isJoined
                        ? 'border-violet-500/30 text-violet-600 dark:text-violet-400 hover:bg-violet-500/10'
                        : isFull
                          ? 'bg-muted text-muted-foreground cursor-not-allowed'
                          : ''
                    }`}
                    onClick={() => handleJoinRoom(room)}
                    disabled={!isJoined && isFull}
                  >
                    {isJoined ? (
                      <>
                        <LogOut className="h-3 w-3" />
                        Leave Room
                      </>
                    ) : (
                      <>
                        <LogIn className="h-3 w-3" />
                        {isFull ? 'Room Full' : 'Join Room'}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
