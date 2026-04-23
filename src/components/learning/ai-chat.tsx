'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bot, Send, X, MessageCircle, Loader2, Trash2, BookOpen, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore, topics, type TopicId } from '@/lib/store'
import { renderMarkdown } from '@/lib/markdown'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

// Quick questions mapped by module
const moduleQuickQuestions: Record<string, string[]> = {
  'module-1': [
    'What is automation vs robotics?',
    'Explain robot classifications by coordinate system',
    'What are the applications of robotics in manufacturing?',
  ],
  'module-2': [
    'What are the types of robot arms?',
    'Explain end effectors and their types',
    'Compare electric vs hydraulic locomotion',
  ],
  'module-3': [
    'What are homogeneous transformations?',
    'Explain rotation matrices in robotics',
    'How do you combine rotation and translation?',
  ],
  'module-4': [
    'Explain D-H parameters',
    'How do I solve FK problems?',
    'What is the difference between FK and IK?',
    'How does D-H notation work?',
  ],
  'module-5': [
    'What is trajectory planning?',
    'How does obstacle avoidance work?',
    'Explain cubic polynomial trajectories',
  ],
  'module-6': [
    'What are position sensors in robotics?',
    'How do encoders work?',
    'Compare tachometer types for velocity sensing',
  ],
  'module-7': [
    'What is PWM?',
    'How does I2C work?',
    'Explain AVR microcontroller architecture',
    'How to interface LEDs and switches with AVR?',
  ],
  'module-8': [
    'Give me mini project ideas for robotics',
    'How to design a line follower robot?',
    'What tools are needed for embedded projects?',
  ],
}

const defaultQuestions = [
  'What is D-H notation?',
  'Explain forward kinematics',
  'Compare electric vs hydraulic actuators',
  'What is PWM?',
]

function getQuickQuestions(topicId: TopicId | null): string[] {
  if (!topicId) return defaultQuestions
  const topic = topics[topicId]
  if (!topic) return defaultQuestions
  const moduleId = topic.moduleId
  return moduleQuickQuestions[moduleId] || defaultQuestions
}

function TypingMessage({ content, onComplete }: { content: string; onComplete: () => void }) {
  const [displayedLength, setDisplayedLength] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const completedRef = useRef(false)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setDisplayedLength(prev => {
        const next = prev + 2
        if (next >= content.length) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          if (!completedRef.current) {
            completedRef.current = true
            onComplete()
          }
          return content.length
        }
        return next
      })
    }, 15)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const handleClick = useCallback(() => {
    if (displayedLength < content.length) {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setDisplayedLength(content.length)
      if (!completedRef.current) {
        completedRef.current = true
        onComplete()
      }
    }
  }, [displayedLength, content.length, onComplete])

  const displayedText = content.slice(0, displayedLength)
  const isTyping = displayedLength < content.length

  return (
    <div
      className="rounded-2xl px-3.5 py-2.5 max-w-[85%] cursor-pointer relative overflow-hidden"
      onClick={handleClick}
      title={isTyping ? 'Click to show full response' : undefined}
      style={{
        background: 'linear-gradient(135deg, hsl(var(--muted)) 0%, hsl(var(--muted) / 0.6) 100%)',
      }}
    >
      {/* Subtle dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '8px 8px',
        }}
      />
      <div className="text-xs leading-relaxed relative z-10">
        {renderMarkdown(displayedText)}
        {isTyping && (
          <span className="inline-block w-[2px] h-3.5 bg-violet-500 animate-pulse ml-0.5 align-middle" />
        )}
      </div>
    </div>
  )
}

function StaticMessage({ content }: { content: string }) {
  return (
    <div
      className="rounded-2xl px-3.5 py-2.5 max-w-[85%] relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, hsl(var(--muted)) 0%, hsl(var(--muted) / 0.6) 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '8px 8px',
        }}
      />
      <div className="text-xs leading-relaxed relative z-10">
        {renderMarkdown(content)}
      </div>
    </div>
  )
}

// Message entry animation variants
const messageVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

export function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [typingIndex, setTypingIndex] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const currentTopic = useAppStore(state => state.currentTopic)

  const getTopicContext = useCallback((): string | undefined => {
    if (!currentTopic) return undefined
    const topic = topics[currentTopic]
    if (!topic) return undefined
    return `${topic.title} - ${topic.description}`
  }, [currentTopic])

  const getContextLabel = (): string | null => {
    if (!currentTopic) return null
    const topic = topics[currentTopic]
    if (!topic) return null
    return topic.title
  }

  const quickQuestions = getQuickQuestions(currentTopic)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typingIndex])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleTypingComplete = useCallback(() => {
    setTypingIndex(null)
  }, [])

  const sendMessage = async (customMessage?: string) => {
    const msg = customMessage || input.trim()
    if (!msg || isLoading) return

    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: msg }])
    setIsLoading(true)

    const topicCtx = getTopicContext()

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: 'default',
          message: msg,
          topicContext: topicCtx,
        })
      })
      
      const data = await res.json()
      const aiResponse = data.response || data.error || 'Sorry, I could not generate a response.'
      
      const newMsgIndex = messages.length + 1
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
      setTypingIndex(newMsgIndex)
    } catch {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'I\'m having trouble connecting. Please try again.' 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = async () => {
    try {
      await fetch('/api/chat?sessionId=default', { method: 'DELETE' })
    } catch {}
    setMessages([])
    setTypingIndex(null)
  }

  const contextLabel = getContextLabel()

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              size="lg"
              className="h-14 w-14 rounded-full shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-violet-500/30 transition-all relative bg-gradient-to-br from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white border-0"
              onClick={() => setIsOpen(true)}
            >
              <MessageCircle className="h-6 w-6" />
              {contextLabel && (
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-500 rounded-full border-2 border-background">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                </span>
              )}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-48px)]"
          >
            {/* Gradient border wrapper */}
            <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500">
              <div className="relative rounded-2xl bg-card overflow-hidden">
                {/* Gradient Header */}
                <div className="relative px-4 py-3 flex-row items-center justify-between flex bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-fuchsia-500/10 border-b border-violet-500/10">
                  <div className="flex items-center gap-2.5">
                    {/* Bot avatar with gradient ring */}
                    <div className="relative">
                      <div className="absolute -inset-[2px] rounded-full bg-gradient-to-br from-violet-500 to-purple-500" />
                      <div className="relative h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <CardTitle className="text-sm font-bold">RoboLearn AI</CardTitle>
                        {/* Pulsing online indicator */}
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                      </div>
                      {contextLabel ? (
                        <div className="flex items-center gap-1 mt-0.5">
                          <BookOpen className="h-2.5 w-2.5 text-emerald-500" />
                          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium truncate max-w-[200px]">
                            {contextLabel}
                          </p>
                        </div>
                      ) : (
                        <p className="text-[10px] text-muted-foreground">Online — ask anything</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hover:bg-violet-500/10" onClick={clearChat} title="Clear chat">
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0 hover:bg-violet-500/10" onClick={() => setIsOpen(false)} title="Close">
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                {/* Messages area */}
                <ScrollArea className="h-[350px] px-4" ref={scrollRef}>
                  <div className="space-y-3 py-3">
                    {messages.length === 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-8 space-y-4"
                      >
                        {/* Animated bot illustration */}
                        <div className="relative mx-auto w-20 h-20">
                          <motion.div
                            className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/20 to-purple-500/20"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                          />
                          <motion.div
                            className="absolute inset-2 rounded-full bg-gradient-to-br from-violet-500/30 to-purple-500/30"
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                          />
                          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                            <Bot className="h-8 w-8 text-white" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-semibold mb-1">
                            Hi, I&apos;m RoboLearn AI!
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Ask me about robotics, kinematics, embedded systems...
                          </p>
                        </div>
                        {contextLabel && (
                          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            Currently studying: {contextLabel}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-1.5 justify-center mt-2">
                          {quickQuestions.map((q, i) => (
                            <motion.button
                              key={i}
                              className="text-[10px] px-2.5 py-1.5 rounded-full border border-violet-500/20 bg-gradient-to-r from-violet-500/5 to-purple-500/5 hover:from-violet-500/15 hover:to-purple-500/15 hover:border-violet-500/40 transition-all duration-200 text-violet-600 dark:text-violet-400"
                              onClick={() => { setInput(q) }}
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 + i * 0.05 }}
                            >
                              <Sparkles className="h-2.5 w-2.5 inline mr-1 opacity-50" />
                              {q}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                    
                    {messages.map((msg, idx) => (
                      <motion.div
                        key={idx}
                        variants={messageVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        {msg.role === 'user' ? (
                          <div className="max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-md shadow-violet-500/15">
                            <div className="whitespace-pre-wrap">{msg.content}</div>
                          </div>
                        ) : (
                          <>
                            {idx === typingIndex ? (
                              <TypingMessage content={msg.content} onComplete={handleTypingComplete} />
                            ) : (
                              <StaticMessage content={msg.content} />
                            )}
                          </>
                        )}
                      </motion.div>
                    ))}
                    
                    {isLoading && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="rounded-2xl px-3.5 py-2.5 bg-gradient-to-br from-muted to-muted/60 relative overflow-hidden">
                          <div
                            className="absolute inset-0 opacity-[0.03]"
                            style={{
                              backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                              backgroundSize: '8px 8px',
                            }}
                          />
                          <Loader2 className="h-4 w-4 animate-spin text-violet-500" />
                        </div>
                      </motion.div>
                    )}
                  </div>
                </ScrollArea>

                <div className="p-3 border-t border-violet-500/10 flex gap-2">
                  <Input
                    ref={inputRef}
                    placeholder={contextLabel ? `Ask about ${contextLabel}...` : 'Ask about robotics...'}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    className="h-8 text-xs focus-visible:ring-violet-500/30 border-violet-500/10"
                    disabled={isLoading}
                  />
                  <Button
                    size="sm"
                    className="h-8 w-8 p-0 bg-gradient-to-br from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white border-0 shadow-md shadow-violet-500/20"
                    onClick={() => sendMessage()}
                    disabled={isLoading || !input.trim()}
                  >
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
