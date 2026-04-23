import React from 'react'

/**
 * Lightweight markdown renderer - no external dependencies
 * Supports: bold, italic, code blocks, inline code, bullet lists,
 * numbered lists, headers
 */

// Simple syntax highlighting for code content
function highlightCode(code: string): React.ReactNode[] {
  const keywords = [
    'void', 'int', 'char', 'float', 'double', 'long', 'short', 'unsigned', 'signed',
    'const', 'static', 'volatile', 'extern', 'register', 'auto',
    'if', 'else', 'while', 'for', 'do', 'switch', 'case', 'break', 'continue',
    'return', 'goto', 'default', 'sizeof', 'typedef', 'struct', 'union', 'enum',
    'include', 'define', 'ifdef', 'ifndef', 'endif', 'pragma',
    'uint8_t', 'uint16_t', 'uint32_t', 'int8_t', 'int16_t', 'int32_t',
    'bool', 'true', 'false', 'NULL',
    'function', 'var', 'let', 'const', 'class', 'import', 'export', 'from',
    'def', 'print', 'self', 'lambda', 'yield', 'async', 'await',
  ]

  const preprocessor = ['#include', '#define', '#ifdef', '#ifndef', '#endif', '#pragma']
  const registers = ['PORTB', 'PORTC', 'PORTD', 'DDRB', 'DDRC', 'DDRD', 'PINB', 'PINC', 'PIND',
    'TCCR0', 'TCCR1A', 'TCCR1B', 'OCR0', 'OCR1A', 'OCR1B', 'TIMSK', 'TCNT0', 'TCNT1',
    'ADCSRA', 'ADMUX', 'ADCL', 'ADCH', 'SREG', 'SPCR', 'SPSR', 'SPDR',
    'TWBR', 'TWCR', 'TWSR', 'TWDR', 'TWAR', 'UBRR', 'UDR', 'UCSRA', 'UCSRB', 'UCSRC']

  const lines = code.split('\n')
  return lines.map((line, lineIdx) => {
    const elements: React.ReactNode[] = []
    let remaining = line
    let keyIdx = 0

    while (remaining.length > 0) {
      // Check for strings (double or single quotes)
      const dqMatch = remaining.match(/^"([^"]*)"/)
      const sqMatch = remaining.match(/^'([^']*)'/)
      if (dqMatch) {
        elements.push(<span key={keyIdx++} className="text-amber-400">"{dqMatch[1]}"</span>)
        remaining = remaining.slice(dqMatch[0].length)
        continue
      }
      if (sqMatch) {
        elements.push(<span key={keyIdx++} className="text-amber-400">'{sqMatch[1]}'</span>)
        remaining = remaining.slice(sqMatch[0].length)
        continue
      }

      // Check for comments
      const commentMatch = remaining.match(/^(\/\/.*)/)
      if (commentMatch) {
        elements.push(<span key={keyIdx++} className="text-gray-500 italic">{commentMatch[1]}</span>)
        remaining = ''
        continue
      }

      // Check for preprocessor directives
      let preprocMatch = false
      for (const pp of preprocessor) {
        if (remaining.startsWith(pp)) {
          elements.push(<span key={keyIdx++} className="text-rose-400">{pp}</span>)
          remaining = remaining.slice(pp.length)
          preprocMatch = true
          break
        }
      }
      if (preprocMatch) continue

      // Check for registers
      let regMatch = false
      for (const reg of registers) {
        const regPattern = new RegExp(`^\\b${reg}\\b`)
        const m = remaining.match(regPattern)
        if (m) {
          elements.push(<span key={keyIdx++} className="text-emerald-400">{reg}</span>)
          remaining = remaining.slice(reg.length)
          regMatch = true
          break
        }
      }
      if (regMatch) continue

      // Check for keywords
      let kwMatch = false
      for (const kw of keywords) {
        const kwPattern = new RegExp(`^\\b${kw}\\b`)
        const m = remaining.match(kwPattern)
        if (m) {
          elements.push(<span key={keyIdx++} className="text-purple-400">{kw}</span>)
          remaining = remaining.slice(kw.length)
          kwMatch = true
          break
        }
      }
      if (kwMatch) continue

      // Check for numbers
      const numMatch = remaining.match(/^(\d+\.?\d*)/)
      if (numMatch) {
        elements.push(<span key={keyIdx++} className="text-orange-400">{numMatch[1]}</span>)
        remaining = remaining.slice(numMatch[1].length)
        continue
      }

      // Take next character
      elements.push(<span key={keyIdx++}>{remaining[0]}</span>)
      remaining = remaining.slice(1)
    }

    return (
      <React.Fragment key={lineIdx}>
        {elements}
        {lineIdx < lines.length - 1 ? '\n' : null}
      </React.Fragment>
    )
  })
}

function parseInlineMarkdown(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  let remaining = text
  let keyIdx = 0

  while (remaining.length > 0) {
    // Inline code: `code`
    const inlineCodeMatch = remaining.match(/^`([^`]+)`/)
    if (inlineCodeMatch) {
      nodes.push(
        <code key={keyIdx++} className="bg-muted/80 text-foreground px-1.5 py-0.5 rounded text-[11px] font-mono">
          {inlineCodeMatch[1]}
        </code>
      )
      remaining = remaining.slice(inlineCodeMatch[0].length)
      continue
    }

    // Bold: **text**
    const boldMatch = remaining.match(/^\*\*([^*]+)\*\*/)
    if (boldMatch) {
      nodes.push(<strong key={keyIdx++} className="font-semibold">{boldMatch[1]}</strong>)
      remaining = remaining.slice(boldMatch[0].length)
      continue
    }

    // Italic: *text*
    const italicMatch = remaining.match(/^\*([^*]+)\*/)
    if (italicMatch) {
      nodes.push(<em key={keyIdx++}>{italicMatch[1]}</em>)
      remaining = remaining.slice(italicMatch[0].length)
      continue
    }

    // Regular character
    nodes.push(remaining[0])
    remaining = remaining.slice(1)
  }

  return nodes
}

export function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split('\n')
  const nodes: React.ReactNode[] = []
  let i = 0
  let keyIdx = 0

  while (i < lines.length) {
    const line = lines[i]

    // Code blocks: ```code```
    if (line.trimStart().startsWith('```')) {
      const lang = line.trim().slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trimStart().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      i++ // skip closing ```
      const codeContent = codeLines.join('\n')
      nodes.push(
        <div key={keyIdx++} className="my-2 rounded-md overflow-hidden">
          {lang && (
            <div className="bg-zinc-800 text-zinc-400 text-[10px] px-3 py-1 font-mono">
              {lang}
            </div>
          )}
          <pre className="bg-zinc-900 text-zinc-100 p-3 overflow-x-auto text-[11px] leading-relaxed font-mono">
            <code>{highlightCode(codeContent)}</code>
          </pre>
        </div>
      )
      continue
    }

    // Headers: ### text
    const headerMatch = line.match(/^(#{1,4})\s+(.+)/)
    if (headerMatch) {
      const level = headerMatch[1].length
      const headerText = headerMatch[2]
      const sizes: Record<number, string> = {
        1: 'text-base font-bold',
        2: 'text-sm font-bold',
        3: 'text-xs font-bold',
        4: 'text-[11px] font-bold',
      }
      nodes.push(
        <div key={keyIdx++} className={`${sizes[level] || 'text-xs font-bold'} mt-2 mb-1`}>
          {parseInlineMarkdown(headerText)}
        </div>
      )
      i++
      continue
    }

    // Bullet lists: - item or * item
    if (line.match(/^[\s]*[-*]\s+/)) {
      const items: string[] = []
      while (i < lines.length && lines[i].match(/^[\s]*[-*]\s+/)) {
        items.push(lines[i].replace(/^[\s]*[-*]\s+/, ''))
        i++
      }
      nodes.push(
        <ul key={keyIdx++} className="list-disc list-inside space-y-0.5 my-1 ml-1">
          {items.map((item, idx) => (
            <li key={idx} className="text-xs leading-relaxed">
              {parseInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      )
      continue
    }

    // Numbered lists: 1. item
    if (line.match(/^[\s]*\d+\.\s+/)) {
      const items: string[] = []
      while (i < lines.length && lines[i].match(/^[\s]*\d+\.\s+/)) {
        items.push(lines[i].replace(/^[\s]*\d+\.\s+/, ''))
        i++
      }
      nodes.push(
        <ol key={keyIdx++} className="list-decimal list-inside space-y-0.5 my-1 ml-1">
          {items.map((item, idx) => (
            <li key={idx} className="text-xs leading-relaxed">
              {parseInlineMarkdown(item)}
            </li>
          ))}
        </ol>
      )
      continue
    }

    // Empty line
    if (line.trim() === '') {
      nodes.push(<div key={keyIdx++} className="h-1" />)
      i++
      continue
    }

    // Regular paragraph
    const paraLines: string[] = []
    while (i < lines.length && lines[i].trim() !== '' && !lines[i].match(/^#{1,4}\s/) && !lines[i].match(/^[\s]*[-*]\s+/) && !lines[i].match(/^[\s]*\d+\.\s+/) && !lines[i].trimStart().startsWith('```')) {
      paraLines.push(lines[i])
      i++
    }
    if (paraLines.length > 0) {
      nodes.push(
        <p key={keyIdx++} className="text-xs leading-relaxed my-0.5">
          {parseInlineMarkdown(paraLines.join(' '))}
        </p>
      )
    }
  }

  return nodes
}
