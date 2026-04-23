'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
} from '@/components/ui/accordion'
import {
  Search, Copy, Check, BookOpen, ChevronDown,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'

interface GlossaryTerm {
  term: string
  definition: string
  moduleId: string
  moduleTitle: string
  color: string
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  // Module 1: Introduction to Automation & Robotics
  { term: 'Automation', definition: 'The use of technology to perform tasks with minimal human intervention, encompassing mechanical, electrical, and computer-based systems.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'Robotics', definition: 'An interdisciplinary field combining engineering and computer science to design, build, and operate robots that can assist or replace humans in tasks.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'DOF', definition: 'Degrees of Freedom — the number of independent parameters that define a robot\'s configuration or the number of independent movements it can make.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'Cartesian', definition: 'A robot configuration using three linear axes (X, Y, Z) for movement, providing a rectangular workspace with high precision.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'Cylindrical', definition: 'A robot configuration with one rotary and two linear axes, creating a cylindrical workspace useful for assembly tasks.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'Spherical', definition: 'A robot configuration with two rotary and one linear axis, producing a spherical workspace often used in point-to-point tasks.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'SCARA', definition: 'Selective Compliance Assembly Robot Arm — a 4-axis robot with horizontal arm configuration, ideal for pick-and-place and assembly operations.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'Articulated', definition: 'A robot configuration with multiple rotary joints resembling a human arm, offering high flexibility and a large dexterous workspace.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },
  { term: 'Workspace', definition: 'The total volume of space that the end effector of a robot can reach, determined by the robot\'s geometry and joint limits.', moduleId: 'module-1', moduleTitle: 'Introduction to Automation & Robotics', color: 'emerald' },

  // Module 2: Components of Industrial Robotics
  { term: 'End Effector', definition: 'The device at the tip of a robotic arm that interacts with the environment — includes grippers, tools, sensors, and welding torches.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },
  { term: 'Manipulator', definition: 'The mechanical arm of a robot consisting of links and joints that provides the motion and force to position the end effector.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },
  { term: 'Payload', definition: 'The maximum weight a robot can carry at its end effector while maintaining specified performance including accuracy and repeatability.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },
  { term: 'Repeatability', definition: 'The ability of a robot to return to the same position repeatedly when commanded to the same point, measured as positional variance.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },
  { term: 'Accuracy', definition: 'The difference between the commanded position and the actual position achieved by the robot end effector.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },
  { term: 'Resolution', definition: 'The smallest increment of motion that can be achieved at the end effector, determined by the controller and actuator precision.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },
  { term: 'Pneumatic', definition: 'A type of actuation system using compressed air to produce linear or rotary motion, offering high speed but limited positioning control.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },
  { term: 'Hydraulic', definition: 'A type of actuation system using pressurized fluid to produce motion, providing high force-to-size ratio for heavy-duty applications.', moduleId: 'module-2', moduleTitle: 'Components of Industrial Robotics', color: 'teal' },

  // Module 3: Motion Analysis
  { term: 'Homogeneous Transformation', definition: 'A 4×4 matrix combining rotation and translation that describes the position and orientation of one coordinate frame relative to another.', moduleId: 'module-3', moduleTitle: 'Motion Analysis', color: 'cyan' },
  { term: 'Rotation Matrix', definition: 'A 3×3 orthogonal matrix with determinant 1 that represents the orientation of a coordinate frame; preserves distances and angles.', moduleId: 'module-3', moduleTitle: 'Motion Analysis', color: 'cyan' },
  { term: 'Translation', definition: 'Displacement of a body from one position to another without rotation, represented by a vector in 3D space.', moduleId: 'module-3', moduleTitle: 'Motion Analysis', color: 'cyan' },

  // Module 4: Manipulator Kinematics
  { term: 'D-H Parameters', definition: 'Denavit-Hartenberg parameters — a systematic convention (θ, d, a, α) for assigning coordinate frames to each link of a robot to derive kinematic equations.', moduleId: 'module-4', moduleTitle: 'Manipulator Kinematics', color: 'sky' },
  { term: 'Forward Kinematics', definition: 'Computing the position and orientation of the end effector from given joint variables (angles/displacements) using the kinematic chain.', moduleId: 'module-4', moduleTitle: 'Manipulator Kinematics', color: 'sky' },
  { term: 'Inverse Kinematics', definition: 'Determining the joint variables required to place the end effector at a desired position and orientation — often has multiple solutions.', moduleId: 'module-4', moduleTitle: 'Manipulator Kinematics', color: 'sky' },

  // Module 5: Trajectory Planning
  { term: 'Trajectory Planning', definition: 'The process of defining a time-history of position, velocity, and acceleration for each joint to move the robot between waypoints smoothly.', moduleId: 'module-5', moduleTitle: 'Trajectory Planning', color: 'amber' },
  { term: 'Obstacle Avoidance', definition: 'Algorithms and strategies that enable a robot to plan and execute paths that avoid collisions with obstacles in the environment.', moduleId: 'module-5', moduleTitle: 'Trajectory Planning', color: 'amber' },
  { term: 'A* Algorithm', definition: 'A best-first graph search algorithm that finds the least-cost path from a start node to a goal node using a heuristic estimate of the distance to the goal.', moduleId: 'module-5', moduleTitle: 'Trajectory Planning', color: 'amber' },

  // Module 6: Robot Actuators & Feedback
  { term: 'Actuator', definition: 'A device that converts energy (electrical, hydraulic, pneumatic) into mechanical motion to drive the joints of a robot.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'Sensor', definition: 'A device that detects and measures physical quantities (position, velocity, force, temperature) and converts them to signals for the robot controller.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'Encoder', definition: 'An electromechanical device that converts angular position or motion to digital signals; used for precise position feedback in robotic joints.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'Resolver', definition: 'A rotary electrical transformer that measures the angle of a shaft by comparing the phase of output signals, robust for harsh environments.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'Tachometer', definition: 'A sensor that measures the rotational speed (RPM) of a shaft, providing velocity feedback for motor control systems.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'Potentiometer', definition: 'A variable resistor used as a position sensor where the resistance (and thus voltage) changes with shaft rotation or linear displacement.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'Servo Motor', definition: 'A rotary actuator with built-in feedback control that allows precise positioning, speed, and torque control using a closed-loop system.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'Stepper Motor', definition: 'A brushless DC motor that divides a full rotation into discrete steps, allowing precise angular positioning without feedback.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },
  { term: 'DC Motor', definition: 'An electric motor powered by direct current, where speed is controlled by varying voltage and direction by reversing polarity.', moduleId: 'module-6', moduleTitle: 'Robot Actuators & Feedback', color: 'orange' },

  // Module 7: Embedded Systems
  { term: 'Microcontroller', definition: 'A compact integrated circuit containing a processor, memory, and I/O peripherals on a single chip, used for embedded control applications.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'AVR', definition: 'A family of 8-bit RISC microcontrollers by Atmel (now Microchip), widely used in embedded systems and popular in the Arduino platform.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'ATmega', definition: 'A series of AVR microcontrollers featuring Flash memory, SRAM, EEPROM, and multiple peripherals; ATmega328P is the core of Arduino Uno.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'PWM', definition: 'Pulse Width Modulation — a technique to control the average power delivered to a load by rapidly switching between on and off states with varying duty cycle.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'ADC', definition: 'Analog-to-Digital Converter — a peripheral that converts a continuous analog signal (voltage) into a discrete digital number for processing.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'UART', definition: 'Universal Asynchronous Receiver-Transmitter — a serial communication protocol that transmits data asynchronously without a shared clock signal.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'I2C', definition: 'Inter-Integrated Circuit — a 2-wire serial bus protocol (SDA, SCL) allowing multiple devices to communicate with a master controller using addresses.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'SPI', definition: 'Serial Peripheral Interface — a synchronous 4-wire serial protocol (MOSI, MISO, SCK, SS) for high-speed short-distance communication.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'Relay', definition: 'An electromechanical switch that uses a small control signal to switch a much larger power circuit, providing isolation between control and load.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'Transistor', definition: 'A semiconductor device used as a switch or amplifier; in embedded systems, commonly used as a digital switch to control LEDs, motors, and relays.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'LED', definition: 'Light Emitting Diode — a semiconductor that emits light when forward-biased, used for status indicators and displays in embedded systems.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'LCD', definition: 'Liquid Crystal Display — a flat-panel display using liquid crystals modulated by electric fields to show characters or graphics.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: '7-Segment Display', definition: 'An electronic display device with 7 LED segments arranged to form digits 0-9 and some letters, commonly used for numeric readouts.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'Cross Compiler', definition: 'A compiler that runs on one platform (host) but generates executable code for a different platform (target), essential for embedded development.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'Hex File', definition: 'Intel HEX format file — a text file containing machine code in hexadecimal notation, used to program microcontroller Flash memory.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'Bootloader', definition: 'A small program in microcontroller memory that initializes hardware and loads the main application, often enabling firmware updates via serial/USB.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'GSM', definition: 'Global System for Mobile Communications — a cellular network standard used in embedded systems for remote communication and SMS/data.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'GPS', definition: 'Global Positioning System — a satellite-based navigation system providing location and time data, used in autonomous robot navigation.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },
  { term: 'IR Sensor', definition: 'Infrared Sensor — a device that detects infrared radiation, used for proximity detection, line following, and remote control in robotics.', moduleId: 'module-7', moduleTitle: 'Embedded Systems', color: 'rose' },

  // Module 8: Mini Project
  { term: 'Obstacle Avoidance Robot', definition: 'An autonomous robot that uses sensors (IR, ultrasonic) to detect obstacles and navigate around them without human intervention.', moduleId: 'module-8', moduleTitle: 'Mini Project', color: 'violet' },
  { term: 'Line Follower', definition: 'A robot that follows a visible line (typically black on white) using IR sensors, implementing a feedback control loop for path tracking.', moduleId: 'module-8', moduleTitle: 'Mini Project', color: 'violet' },
  { term: 'Pick and Place Robot', definition: 'A robot designed to pick up objects from one location and place them at another, commonly using a gripper end effector and coordinated joint motion.', moduleId: 'module-8', moduleTitle: 'Mini Project', color: 'violet' },
]

const moduleColorMap: Record<string, { bg: string; text: string; border: string; dot: string; hoverBg: string }> = {
  'emerald': { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-500/20', dot: 'bg-emerald-500', hoverBg: 'hover:bg-emerald-500/5' },
  'teal': { bg: 'bg-teal-500/10', text: 'text-teal-600 dark:text-teal-400', border: 'border-teal-500/20', dot: 'bg-teal-500', hoverBg: 'hover:bg-teal-500/5' },
  'cyan': { bg: 'bg-cyan-500/10', text: 'text-cyan-600 dark:text-cyan-400', border: 'border-cyan-500/20', dot: 'bg-cyan-500', hoverBg: 'hover:bg-cyan-500/5' },
  'sky': { bg: 'bg-sky-500/10', text: 'text-sky-600 dark:text-sky-400', border: 'border-sky-500/20', dot: 'bg-sky-500', hoverBg: 'hover:bg-sky-500/5' },
  'amber': { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-500/20', dot: 'bg-amber-500', hoverBg: 'hover:bg-amber-500/5' },
  'orange': { bg: 'bg-orange-500/10', text: 'text-orange-600 dark:text-orange-400', border: 'border-orange-500/20', dot: 'bg-orange-500', hoverBg: 'hover:bg-orange-500/5' },
  'rose': { bg: 'bg-rose-500/10', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-500/20', dot: 'bg-rose-500', hoverBg: 'hover:bg-rose-500/5' },
  'violet': { bg: 'bg-violet-500/10', text: 'text-violet-600 dark:text-violet-400', border: 'border-violet-500/20', dot: 'bg-violet-500', hoverBg: 'hover:bg-violet-500/5' },
}

export function RoboticsGlossary() {
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedTerm, setCopiedTerm] = useState<string | null>(null)

  const groupedTerms = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()
    const filtered = query
      ? GLOSSARY_TERMS.filter(t =>
          t.term.toLowerCase().includes(query) ||
          t.definition.toLowerCase().includes(query)
        )
      : GLOSSARY_TERMS

    const groups: Record<string, GlossaryTerm[]> = {}
    filtered.forEach(term => {
      if (!groups[term.moduleId]) {
        groups[term.moduleId] = []
      }
      groups[term.moduleId].push(term)
    })

    // Sort terms alphabetically within each module
    Object.keys(groups).forEach(key => {
      groups[key].sort((a, b) => a.term.localeCompare(b.term))
    })

    return groups
  }, [searchQuery])

  const totalFiltered = useMemo(() => {
    return Object.values(groupedTerms).reduce((sum, terms) => sum + terms.length, 0)
  }, [groupedTerms])

  const copyDefinition = (term: string, definition: string) => {
    navigator.clipboard.writeText(`${term}: ${definition}`).catch(() => {})
    setCopiedTerm(term)
    setTimeout(() => setCopiedTerm(null), 1500)
  }

  const moduleOrder = ['module-1', 'module-2', 'module-3', 'module-4', 'module-5', 'module-6', 'module-7', 'module-8']

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-sky-500/10 rounded-full px-3 py-1 mb-3 border border-sky-500/10">
          <BookOpen className="h-3.5 w-3.5 text-sky-500" />
          <span className="text-xs font-medium text-sky-600 dark:text-sky-400">Glossary</span>
        </div>
        <h2 className="text-2xl font-bold">Robotics Glossary</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {GLOSSARY_TERMS.length} key terms across all {moduleOrder.length} modules
        </p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search terms or definitions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-4"
          />
        </div>
        {searchQuery && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            {totalFiltered} term{totalFiltered !== 1 ? 's' : ''} found
          </p>
        )}
      </div>

      {/* Accordion groups by module */}
      <div className="max-w-4xl mx-auto">
        <Accordion type="multiple" defaultValue={[]} className="space-y-3">
          {moduleOrder.map(moduleId => {
            const terms = groupedTerms[moduleId]
            if (!terms || terms.length === 0) return null

            const firstTerm = terms[0]
            const colors = moduleColorMap[firstTerm.color]

            return (
              <AccordionItem key={moduleId} value={moduleId} className={`border rounded-xl ${colors.border} overflow-hidden`}>
                <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${colors.dot} shrink-0`} />
                    <div className="text-left">
                      <span className="text-sm font-semibold">{firstTerm.moduleTitle}</span>
                      <span className="ml-2 text-xs text-muted-foreground">({terms.length} term{terms.length !== 1 ? 's' : ''})</span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="space-y-2">
                    <AnimatePresence>
                      {terms.map((t, idx) => (
                        <motion.div
                          key={t.term}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.02, duration: 0.2 }}
                          className={`rounded-lg border ${colors.border} bg-card p-3 ${colors.hoverBg} transition-colors group`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-sm font-bold">{t.term}</h4>
                                <Badge variant="outline" className={`text-[8px] h-4 px-1.5 ${colors.text} border-current/20`}>
                                  M{moduleId.split('-')[1]}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground leading-relaxed">{t.definition}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => copyDefinition(t.term, t.definition)}
                              aria-label={`Copy definition for ${t.term}`}
                            >
                              {copiedTerm === t.term ? (
                                <Check className="h-3 w-3 text-emerald-500" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </div>

      {searchQuery && totalFiltered === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <BookOpen className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No terms found matching &ldquo;{searchQuery}&rdquo;</p>
          <p className="text-xs text-muted-foreground mt-1">Try a different search term</p>
        </motion.div>
      )}
    </section>
  )
}
