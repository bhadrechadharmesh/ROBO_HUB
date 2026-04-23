'use client'

import { useAppStore, modules, topics, TopicId } from '@/lib/store'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { CheckCircle2 } from 'lucide-react'
import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const moduleColorMap: Record<string, string> = {
  'emerald': 'bg-emerald-500',
  'teal': 'bg-teal-500',
  'cyan': 'bg-cyan-500',
  'sky': 'bg-sky-500',
  'amber': 'bg-amber-500',
  'orange': 'bg-orange-500',
  'rose': 'bg-rose-500',
  'violet': 'bg-violet-500',
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const { setCurrentTopic, completedTopics } = useAppStore()

  // Register global keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSelect = useCallback((topicId: TopicId) => {
    setCurrentTopic(topicId)
    setOpen(false)
  }, [setCurrentTopic])

  return (
    <AnimatePresence>
      {open && (
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          title="Search Topics"
          description="Search and navigate to any topic in the platform"
          className="sm:max-w-lg"
        >
          <CommandInput placeholder="Search topics..." />
          <CommandList>
            <CommandEmpty>No topics found.</CommandEmpty>
            {modules.map((module) => {
              const moduleTopics = module.topics
                .map((tId) => topics[tId])
                .filter(Boolean)

              if (moduleTopics.length === 0) return null

              return (
                <CommandGroup key={module.id} heading={module.title}>
                  {moduleTopics.map((topic) => {
                    const isCompleted = completedTopics.has(topic.id)
                    return (
                      <CommandItem
                        key={topic.id}
                        value={`${topic.title} ${module.title}`}
                        onSelect={() => handleSelect(topic.id)}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full shrink-0 ${moduleColorMap[module.color] || 'bg-primary'}`}
                        />
                        <span className="flex-1 truncate text-sm">{topic.title}</span>
                        {isCompleted && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        )}
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              )
            })}
          </CommandList>
        </CommandDialog>
      )}
    </AnimatePresence>
  )
}
