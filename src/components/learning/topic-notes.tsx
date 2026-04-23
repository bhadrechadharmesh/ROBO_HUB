'use client'

import { useAppStore, topics, TopicId } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { PenLine, Trash2, Clock, Download, FileDown } from 'lucide-react'
import { useState, useEffect, useRef, useCallback } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

interface TopicNotesProps {
  topicId: string
}

export function TopicNotes({ topicId }: TopicNotesProps) {
  const { notes, setNote, clearNote } = useAppStore()
  const allNotes = useAppStore((s) => s.notes)
  const [localNote, setLocalNote] = useState(() => notes[topicId] || '')
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [showSaved, setShowSaved] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const saveNote = useCallback((value: string) => {
    setNote(topicId, value)
    setLastSaved(new Date())
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }, [topicId, setNote])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setLocalNote(value)

    // Debounce auto-save with 300ms
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }
    debounceRef.current = setTimeout(() => {
      saveNote(value)
    }, 300)
  }

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [])

  const handleClear = () => {
    setLocalNote('')
    clearNote(topicId)
    setLastSaved(new Date())
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  const charCount = localNote.length
  const maxChars = 5000

  const handleExportSingle = () => {
    const topic = topics[topicId as TopicId]
    const now = new Date()
    const content = [
      `# Notes: ${topic?.title || topicId}`,
      `Module: ${topic?.moduleTitle || 'Unknown'}`,
      `Exported: ${now.toLocaleString()}`,
      '',
      '---',
      '',
      localNote || '(No notes content)',
    ].join('\n')
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `robolearn-notes-${topicId}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleExportAll = () => {
    const now = new Date()
    const topicIdsWithNotes = Object.keys(allNotes).filter(id => allNotes[id] && allNotes[id].trim().length > 0)
    const sections = topicIdsWithNotes.map(id => {
      const topic = topics[id as TopicId]
      return [
        `# Notes: ${topic?.title || id}`,
        `Module: ${topic?.moduleTitle || 'Unknown'}`,
        '',
        allNotes[id],
      ].join('\n')
    })
    const content = [
      '# RoboLearn - All Notes Export',
      `Exported: ${now.toLocaleString()}`,
      `Total Topics with Notes: ${topicIdsWithNotes.length}`,
      '',
      '========================================',
      '',
      sections.join('\n\n========================================\n\n'),
    ].join('\n')
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'robolearn-all-notes.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const topicsWithNotesCount = Object.keys(allNotes).filter(id => allNotes[id] && allNotes[id].trim().length > 0).length

  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PenLine className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold">Your Notes</h3>
        </div>
        <div className="flex items-center gap-2">
          {showSaved && lastSaved && (
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-pulse">
              <Clock className="h-3 w-3" /> Saved at {formatTimestamp(lastSaved)}
            </span>
          )}
          {!showSaved && lastSaved && (
            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" /> Last saved {formatTimestamp(lastSaved)}
            </span>
          )}
          {localNote.length > 0 && (
            <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={handleExportSingle}>
              <Download className="h-3.5 w-3.5 mr-1" /> Export
            </Button>
          )}
          {topicsWithNotesCount > 1 && (
            <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={handleExportAll}>
              <FileDown className="h-3.5 w-3.5 mr-1" /> Export All
            </Button>
          )}
          {localNote.length > 0 && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive hover:text-destructive">
                  <Trash2 className="h-3.5 w-3.5 mr-1" /> Clear
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear Notes</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to clear your notes for this topic? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClear} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Clear Notes
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </div>

      {/* Lined paper textarea */}
      <div className="relative rounded-lg border bg-card overflow-hidden">
        {/* Lined paper background effect */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: `repeating-linear-gradient(transparent, transparent 27px, hsl(var(--border)) 27px, hsl(var(--border)) 28px)`,
            backgroundPositionY: '12px',
          }}
        />
        {/* Left margin line */}
        <div
          className="absolute left-10 top-0 bottom-0 w-px pointer-events-none opacity-20"
          style={{ backgroundColor: 'hsl(var(--primary))' }}
        />
        <textarea
          value={localNote}
          onChange={handleChange}
          placeholder="Write your notes, observations, and key takeaways here..."
          maxLength={maxChars}
          className="w-full min-h-[300px] sm:min-h-[400px] resize-y bg-transparent p-4 pl-12 text-sm leading-7 outline-none placeholder:text-muted-foreground/60 font-medium"
          style={{ lineHeight: '28px' }}
        />
      </div>

      {/* Character count */}
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-muted-foreground">
          {charCount > 0 ? `${charCount.toLocaleString()} character${charCount !== 1 ? 's' : ''}` : 'No notes yet'}
        </p>
        <p className={`text-[10px] ${charCount > maxChars * 0.9 ? 'text-amber-500' : 'text-muted-foreground'}`}>
          {charCount.toLocaleString()} / {maxChars.toLocaleString()}
        </p>
      </div>
    </div>
  )
}
