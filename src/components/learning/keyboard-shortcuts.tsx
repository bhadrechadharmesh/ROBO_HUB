'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { Keyboard, Search, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react'

interface ShortcutItem {
  keys: string[]
  description: string
  icon?: React.ReactNode
}

const shortcuts: ShortcutItem[] = [
  {
    keys: ['⌘K', 'Ctrl+K'],
    description: 'Search Topics',
    icon: <Search className="h-3.5 w-3.5" />,
  },
  {
    keys: ['←', '→'],
    description: 'Previous / Next Topic',
    icon: <ArrowLeft className="h-3.5 w-3.5" />,
  },
  {
    keys: ['Space'],
    description: 'Flip Flashcard (in Flashcards tab)',
    icon: <Keyboard className="h-3.5 w-3.5" />,
  },
  {
    keys: ['?'],
    description: 'Show Keyboard Shortcuts',
    icon: <HelpCircle className="h-3.5 w-3.5" />,
  },
  {
    keys: ['Esc'],
    description: 'Close Dialog',
  },
]

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-6 items-center gap-0.5 rounded-md border bg-muted px-2 font-mono text-[11px] font-medium text-muted-foreground shadow-sm">
      {children}
    </kbd>
  )
}

export function KeyboardShortcutsHelp() {
  const [open, setOpen] = useState(false)

  const handleOpenChange = useCallback((isOpen: boolean) => {
    setOpen(isOpen)
  }, [])

  // Global "?" key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault()
        setOpen(prev => !prev)
      }

      // Escape closes the dialog
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => setOpen(true)}
          >
            <HelpCircle className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Keyboard shortcuts</TooltipContent>
      </Tooltip>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Keyboard className="h-5 w-5 text-primary" />
              Keyboard Shortcuts
            </DialogTitle>
            <DialogDescription>
              Use these shortcuts to navigate and interact faster.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 space-y-1">
            {shortcuts.map((shortcut, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  {shortcut.icon && (
                    <span className="text-muted-foreground">{shortcut.icon}</span>
                  )}
                  <span className="text-sm">{shortcut.description}</span>
                </div>
                <div className="flex items-center gap-1">
                  {shortcut.keys.map((key, keyIdx) => (
                    <span key={keyIdx} className="flex items-center gap-1">
                      {keyIdx > 0 && (
                        <span className="text-[10px] text-muted-foreground">or</span>
                      )}
                      <Kbd>{key}</Kbd>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t">
            <p className="text-[10px] text-muted-foreground text-center">
              Press <Kbd>?</Kbd> anytime to toggle this dialog
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
