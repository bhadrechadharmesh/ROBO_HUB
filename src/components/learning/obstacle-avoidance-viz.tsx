'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

type CellType = 'empty' | 'obstacle' | 'start' | 'goal' | 'path' | 'visited'

interface CellState {
  type: CellType
}

const GRID_SIZE = 10

const DEFAULT_START: [number, number] = [0, 0]
const DEFAULT_GOAL: [number, number] = [9, 9]

function createInitialGrid(start: [number, number], goal: [number, number]): CellState[][] {
  const grid = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => ({ type: 'empty' as CellType }))
  )
  grid[start[0]][start[1]] = { type: 'start' }
  grid[goal[0]][goal[1]] = { type: 'goal' }
  return grid
}

interface AStarNode {
  row: number
  col: number
  g: number
  h: number
  f: number
  parent: AStarNode | null
}

function heuristic(a: [number, number], b: [number, number]): number {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1])
}

function aStar(
  grid: CellState[][],
  start: [number, number],
  goal: [number, number]
): { path: [number, number][]; visited: [number, number][] } {
  const visited: [number, number][] = []
  const closedSet = new Set<string>()
  const openSet: AStarNode[] = []

  const startNode: AStarNode = {
    row: start[0],
    col: start[1],
    g: 0,
    h: heuristic(start, goal),
    f: heuristic(start, goal),
    parent: null,
  }

  openSet.push(startNode)

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ]

  while (openSet.length > 0) {
    openSet.sort((a, b) => a.f - b.f)
    const current = openSet.shift()!

    const key = `${current.row},${current.col}`
    if (closedSet.has(key)) continue
    closedSet.add(key)
    visited.push([current.row, current.col])

    if (current.row === goal[0] && current.col === goal[1]) {
      const path: [number, number][] = []
      let node: AStarNode | null = current
      while (node) {
        path.unshift([node.row, node.col])
        node = node.parent
      }
      return { path, visited }
    }

    for (const [dr, dc] of directions) {
      const nr = current.row + dr
      const nc = current.col + dc

      if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE) continue
      if (grid[nr][nc].type === 'obstacle') continue
      const nKey = `${nr},${nc}`
      if (closedSet.has(nKey)) continue

      const g = current.g + 1
      const h = heuristic([nr, nc], goal)
      const f = g + h

      const existing = openSet.find((n) => n.row === nr && n.col === nc)
      if (existing) {
        if (g < existing.g) {
          existing.g = g
          existing.f = f
          existing.parent = current
        }
      } else {
        openSet.push({
          row: nr,
          col: nc,
          g,
          h,
          f,
          parent: current,
        })
      }
    }
  }

  return { path: [], visited }
}

const CELL_COLORS: Record<CellType, string> = {
  empty: 'fill-muted/30 stroke-border',
  obstacle: 'fill-slate-600 dark:fill-slate-400 stroke-slate-700 dark:stroke-slate-500',
  start: 'fill-emerald-500 stroke-emerald-600',
  goal: 'fill-red-500 stroke-red-600',
  path: 'fill-amber-400 stroke-amber-500',
  visited: 'fill-sky-200 dark:fill-sky-900 stroke-sky-300 dark:stroke-sky-700',
}

export function ObstacleAvoidanceViz() {
  const [grid, setGrid] = useState<CellState[][]>(() => createInitialGrid(DEFAULT_START, DEFAULT_GOAL))
  const [start] = useState<[number, number]>(DEFAULT_START)
  const [goal] = useState<[number, number]>(DEFAULT_GOAL)
  const [pathResult, setPathResult] = useState<{ path: [number, number][]; visited: [number, number][] } | null>(null)
  const [animStep, setAnimStep] = useState(-1)
  const animRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Compute animation totals from pathResult
  const totalVisited = pathResult?.visited.length ?? 0
  const totalPath = pathResult?.path.length ?? 0
  const totalAnimSteps = totalVisited + totalPath

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (row === start[0] && col === start[1]) return
      if (row === goal[0] && col === goal[1]) return
      if (animStep >= 0 && animStep < totalAnimSteps) return

      setGrid((prev) => {
        const newGrid = prev.map((r) => r.map((c) => ({ ...c })))
        for (let r = 0; r < GRID_SIZE; r++) {
          for (let c = 0; c < GRID_SIZE; c++) {
            if (newGrid[r][c].type === 'path' || newGrid[r][c].type === 'visited') {
              newGrid[r][c] = { type: 'empty' }
            }
          }
        }
        newGrid[row][col] = {
          type: newGrid[row][col].type === 'obstacle' ? 'empty' : 'obstacle',
        }
        return newGrid
      })
      setPathResult(null)
      setAnimStep(-1)
    },
    [start, goal, animStep, totalAnimSteps]
  )

  const findPath = useCallback(() => {
    const cleanGrid = grid.map((row) =>
      row.map((cell) => ({
        type:
          cell.type === 'visited' || cell.type === 'path'
            ? ('empty' as CellType)
            : cell.type,
      }))
    )
    const result = aStar(cleanGrid, start, goal)
    setPathResult(result)
    setAnimStep(0)
  }, [grid, start, goal])

  const clearAll = useCallback(() => {
    if (animRef.current) clearTimeout(animRef.current)
    setGrid(createInitialGrid(start, goal))
    setPathResult(null)
    setAnimStep(-1)
  }, [start, goal])

  // Animation effect - uses a single step counter
  useEffect(() => {
    if (animStep < 0 || !pathResult) return
    if (animStep >= totalAnimSteps) return

    if (animStep < totalVisited) {
      // Visited phase
      animRef.current = setTimeout(() => {
        setGrid((prev) => {
          const newGrid = prev.map((r) => r.map((c) => ({ ...c })))
          const [r, c] = pathResult.visited[animStep]
          if (newGrid[r][c].type !== 'start' && newGrid[r][c].type !== 'goal') {
            newGrid[r][c] = { type: 'visited' }
          }
          return newGrid
        })
        setAnimStep((s) => s + 1)
      }, 60)
    } else {
      // Path phase
      const pathIdx = animStep - totalVisited
      animRef.current = setTimeout(() => {
        setGrid((prev) => {
          const newGrid = prev.map((r) => r.map((c) => ({ ...c })))
          const [r, c] = pathResult.path[pathIdx]
          if (newGrid[r][c].type !== 'start' && newGrid[r][c].type !== 'goal') {
            newGrid[r][c] = { type: 'path' }
          }
          return newGrid
        })
        setAnimStep((s) => s + 1)
      }, 100)
    }

    return () => {
      if (animRef.current) clearTimeout(animRef.current)
    }
  }, [animStep, totalAnimSteps, totalVisited, pathResult])

  const isAnimating = animStep >= 0 && animStep < totalAnimSteps

  const cellSize = 40
  const svgSize = GRID_SIZE * cellSize

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Obstacle Avoidance Pathfinding</CardTitle>
          <CardDescription>
            Click cells to place obstacles, then find the shortest path using A* algorithm
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            {/* SVG Grid */}
            <div className="relative w-full max-w-[440px]">
              <svg
                viewBox={`0 0 ${svgSize} ${svgSize}`}
                className="w-full h-auto rounded-lg border bg-background"
              >
                {grid.map((row, r) =>
                  row.map((cell, c) => {
                    const isStart = r === start[0] && c === start[1]
                    const isGoal = r === goal[0] && c === goal[1]
                    let cellType = cell.type
                    if (isStart) cellType = 'start'
                    if (isGoal) cellType = 'goal'

                    return (
                      <g
                        key={`${r}-${c}`}
                        onClick={() => handleCellClick(r, c)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={c * cellSize}
                          y={r * cellSize}
                          width={cellSize}
                          height={cellSize}
                          className={`${CELL_COLORS[cellType]} transition-colors duration-150 hover:opacity-80`}
                          strokeWidth={1}
                        />
                        {cellType === 'start' && (
                          <text
                            x={c * cellSize + cellSize / 2}
                            y={r * cellSize + cellSize / 2 + 4}
                            textAnchor="middle"
                            fill="white"
                            fontSize="12"
                            fontWeight="bold"
                          >
                            S
                          </text>
                        )}
                        {cellType === 'goal' && (
                          <text
                            x={c * cellSize + cellSize / 2}
                            y={r * cellSize + cellSize / 2 + 4}
                            textAnchor="middle"
                            fill="white"
                            fontSize="12"
                            fontWeight="bold"
                          >
                            G
                          </text>
                        )}
                        {cellType === 'path' && !isStart && !isGoal && (
                          <circle
                            cx={c * cellSize + cellSize / 2}
                            cy={r * cellSize + cellSize / 2}
                            r={6}
                            fill="white"
                            opacity={0.7}
                          />
                        )}
                      </g>
                    )
                  })
                )}
              </svg>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={findPath} disabled={isAnimating} size="sm">
                Find Path
              </Button>
              <Button onClick={clearAll} variant="outline" size="sm">
                Clear
              </Button>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="h-4 w-4 rounded bg-emerald-500 border border-emerald-600" />
                <span>Start</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-4 w-4 rounded bg-red-500 border border-red-600" />
                <span>Goal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-4 w-4 rounded bg-slate-600 dark:bg-slate-400 border border-slate-700 dark:border-slate-500" />
                <span>Obstacle</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-4 w-4 rounded bg-sky-200 dark:bg-sky-900 border border-sky-300 dark:border-sky-700" />
                <span>Explored</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-4 w-4 rounded bg-amber-400 border border-amber-500" />
                <span>Path</span>
              </div>
            </div>

            {/* Stats */}
            {pathResult && (
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">
                  Cells Explored: {pathResult.visited.length}
                </Badge>
                <Badge variant="outline">
                  Path Length: {pathResult.path.length > 0 ? pathResult.path.length : 'No path found'}
                </Badge>
                {pathResult.path.length === 0 && (
                  <Badge variant="destructive">No path exists!</Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
