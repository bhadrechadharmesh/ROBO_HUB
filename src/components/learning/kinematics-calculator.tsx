'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { useState, useCallback } from 'react'
import { RotateCw, ArrowRight, ArrowLeft, Table, Zap, RotateCcw } from 'lucide-react'

// Helper: format number to fixed decimal places
function fmt(n: number, decimals: number = 4): string {
  if (Math.abs(n) < 1e-10) return '0'
  return n.toFixed(decimals).replace(/\.?0+$/, '') || '0'
}

// ─── Rotation Matrix Calculator ──────────────────────────────────────
function RotationMatrixCalc() {
  const [angle, setAngle] = useState<string>('45')
  const [axis, setAxis] = useState<'X' | 'Y' | 'Z'>('Z')
  const [result, setResult] = useState<number[][] | null>(null)

  const calculate = useCallback(() => {
    const theta = (parseFloat(angle) * Math.PI) / 180
    const c = Math.cos(theta)
    const s = Math.sin(theta)

    let matrix: number[][]
    if (axis === 'X') {
      matrix = [
        [1, 0, 0],
        [0, c, -s],
        [0, s, c],
      ]
    } else if (axis === 'Y') {
      matrix = [
        [c, 0, s],
        [0, 1, 0],
        [-s, 0, c],
      ]
    } else {
      matrix = [
        [c, -s, 0],
        [s, c, 0],
        [0, 0, 1],
      ]
    }
    setResult(matrix)
  }, [angle, axis])

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
            <RotateCw className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <CardTitle className="text-sm">Rotation Matrix Calculator</CardTitle>
            <CardDescription className="text-xs">Compute 3×3 rotation matrix for a given angle and axis</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Angle (degrees)</label>
            <Input
              type="number"
              value={angle}
              onChange={(e) => setAngle(e.target.value)}
              className="w-28 h-8 text-sm"
              placeholder="45"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Axis</label>
            <div className="flex gap-1">
              {(['X', 'Y', 'Z'] as const).map((a) => (
                <Button
                  key={a}
                  variant={axis === a ? 'default' : 'outline'}
                  size="sm"
                  className="h-8 w-10 text-xs"
                  onClick={() => setAxis(a)}
                >
                  {a}
                </Button>
              ))}
            </div>
          </div>
          <Button size="sm" className="h-8" onClick={calculate}>
            Calculate
          </Button>
        </div>

        {result && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[10px]">R{axis}({angle}°)</Badge>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 font-mono text-xs overflow-x-auto">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">┌</span>
                <span className="text-muted-foreground">{'　'.repeat(30)}</span>
                <span className="text-muted-foreground">┐</span>
              </div>
              {result.map((row, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-muted-foreground">│</span>
                  <span className="flex gap-4">
                    {row.map((val, j) => (
                      <span key={j} className="inline-block w-20 text-right">{fmt(val)}</span>
                    ))}
                  </span>
                  <span className="text-muted-foreground">│</span>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">└</span>
                <span className="text-muted-foreground">{'　'.repeat(30)}</span>
                <span className="text-muted-foreground">┘</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ─── 2-Link Forward Kinematics Calculator ────────────────────────────
function ForwardKinematicsCalc() {
  const [l1, setL1] = useState<string>('1')
  const [l2, setL2] = useState<string>('1')
  const [theta1, setTheta1] = useState<string>('30')
  const [theta2, setTheta2] = useState<string>('45')
  const [result, setResult] = useState<{ x: number; y: number; phi: number } | null>(null)

  const calculate = useCallback(() => {
    const L1 = parseFloat(l1) || 0
    const L2 = parseFloat(l2) || 0
    const t1 = (parseFloat(theta1) * Math.PI) / 180
    const t2 = (parseFloat(theta2) * Math.PI) / 180

    const x = L1 * Math.cos(t1) + L2 * Math.cos(t1 + t2)
    const y = L1 * Math.sin(t1) + L2 * Math.sin(t1 + t2)
    const phi = (t1 + t2) * (180 / Math.PI)

    setResult({ x, y, phi })
  }, [l1, l2, theta1, theta2])

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
            <ArrowRight className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div>
            <CardTitle className="text-sm">2-Link Forward Kinematics</CardTitle>
            <CardDescription className="text-xs">Compute end-effector position from joint angles</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">L1 (link 1 length)</label>
            <Input type="number" value={l1} onChange={(e) => setL1(e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">L2 (link 2 length)</label>
            <Input type="number" value={l2} onChange={(e) => setL2(e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">θ1 (degrees)</label>
            <Input type="number" value={theta1} onChange={(e) => setTheta1(e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">θ2 (degrees)</label>
            <Input type="number" value={theta2} onChange={(e) => setTheta2(e.target.value)} className="h-8 text-sm" />
          </div>
        </div>
        <Button size="sm" className="h-8" onClick={calculate}>
          Calculate FK
        </Button>

        {result && (
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">x</p>
              <p className="text-sm font-bold font-mono">{fmt(result.x)}</p>
            </div>
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">y</p>
              <p className="text-sm font-bold font-mono">{fmt(result.y)}</p>
            </div>
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">φ (deg)</p>
              <p className="text-sm font-bold font-mono">{fmt(result.phi)}</p>
            </div>
          </div>
        )}

        {result && (
          <div className="text-xs text-muted-foreground bg-muted/30 rounded-lg p-3 font-mono space-y-1">
            <p>x = L1·cos(θ1) + L2·cos(θ1+θ2)</p>
            <p>y = L1·sin(θ1) + L2·sin(θ1+θ2)</p>
            <p>φ = θ1 + θ2</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ─── 2-Link Inverse Kinematics Calculator ────────────────────────────
function InverseKinematicsCalc() {
  const [l1, setL1] = useState<string>('1')
  const [l2, setL2] = useState<string>('1')
  const [tx, setTx] = useState<string>('1.2')
  const [ty, setTy] = useState<string>('0.8')
  const [result, setResult] = useState<{
    elbowUp: { theta1: number; theta2: number }
    elbowDown: { theta1: number; theta2: number }
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const calculate = useCallback(() => {
    const L1 = parseFloat(l1) || 0
    const L2 = parseFloat(l2) || 0
    const X = parseFloat(tx) || 0
    const Y = parseFloat(ty) || 0

    const distSq = X * X + Y * Y
    const dist = Math.sqrt(distSq)

    if (dist > L1 + L2 + 1e-10) {
      setError('Target unreachable: distance exceeds L1 + L2')
      setResult(null)
      return
    }
    if (dist < Math.abs(L1 - L2) - 1e-10) {
      setError('Target unreachable: distance less than |L1 - L2|')
      setResult(null)
      return
    }

    setError(null)

    const cosTheta2 = (distSq - L1 * L1 - L2 * L2) / (2 * L1 * L2)

    // Elbow-up solution (θ2 > 0)
    const theta2Up = Math.acos(Math.max(-1, Math.min(1, cosTheta2)))
    const k1Up = L1 + L2 * Math.cos(theta2Up)
    const k2Up = L2 * Math.sin(theta2Up)
    const theta1Up = Math.atan2(Y, X) - Math.atan2(k2Up, k1Up)

    // Elbow-down solution (θ2 < 0)
    const theta2Down = -theta2Up
    const k1Down = L1 + L2 * Math.cos(theta2Down)
    const k2Down = L2 * Math.sin(theta2Down)
    const theta1Down = Math.atan2(Y, X) - Math.atan2(k2Down, k1Down)

    setResult({
      elbowUp: {
        theta1: (theta1Up * 180) / Math.PI,
        theta2: (theta2Up * 180) / Math.PI,
      },
      elbowDown: {
        theta1: (theta1Down * 180) / Math.PI,
        theta2: (theta2Down * 180) / Math.PI,
      },
    })
  }, [l1, l2, tx, ty])

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <ArrowLeft className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <CardTitle className="text-sm">2-Link Inverse Kinematics</CardTitle>
            <CardDescription className="text-xs">Compute joint angles for a target end-effector position</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">L1 (link 1 length)</label>
            <Input type="number" value={l1} onChange={(e) => setL1(e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">L2 (link 2 length)</label>
            <Input type="number" value={l2} onChange={(e) => setL2(e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Target x</label>
            <Input type="number" value={tx} onChange={(e) => setTx(e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Target y</label>
            <Input type="number" value={ty} onChange={(e) => setTy(e.target.value)} className="h-8 text-sm" />
          </div>
        </div>
        <Button size="sm" className="h-8" onClick={calculate}>
          Calculate IK
        </Button>

        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive">
            {error}
          </div>
        )}

        {result && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="text-[10px] bg-emerald-500 text-white">Elbow Up</Badge>
              </div>
              <div className="space-y-1 font-mono text-sm">
                <p>θ1 = <span className="font-bold">{fmt(result.elbowUp.theta1)}°</span></p>
                <p>θ2 = <span className="font-bold">{fmt(result.elbowUp.theta2)}°</span></p>
              </div>
            </div>
            <div className="rounded-lg border border-sky-500/30 bg-sky-50/50 dark:bg-sky-950/20 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="text-[10px] bg-sky-500 text-white">Elbow Down</Badge>
              </div>
              <div className="space-y-1 font-mono text-sm">
                <p>θ1 = <span className="font-bold">{fmt(result.elbowDown.theta1)}°</span></p>
                <p>θ2 = <span className="font-bold">{fmt(result.elbowDown.theta2)}°</span></p>
              </div>
            </div>
          </div>
        )}

        {result && (
          <div className="text-xs text-muted-foreground bg-muted/30 rounded-lg p-3 font-mono space-y-1">
            <p>cos(θ2) = (x² + y² - L1² - L2²) / (2·L1·L2)</p>
            <p>θ1 = atan2(y,x) - atan2(L2·sin(θ2), L1+L2·cos(θ2))</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ─── D-H Parameter Table Builder ─────────────────────────────────────
interface DHRow {
  theta: string
  d: string
  a: string
  alpha: string
}

function DHParameterBuilder() {
  const [rows, setRows] = useState<DHRow[]>([
    { theta: '0', d: '0', a: '1', alpha: '0' },
    { theta: '0', d: '0', a: '1', alpha: '0' },
  ])
  const [transformMatrix, setTransformMatrix] = useState<number[][] | null>(null)
  const [individualMatrices, setIndividualMatrices] = useState<number[][][]>([])

  const addRow = () => {
    setRows([...rows, { theta: '0', d: '0', a: '0', alpha: '0' }])
  }

  const removeRow = () => {
    if (rows.length > 1) {
      setRows(rows.slice(0, -1))
    }
  }

  const updateRow = (index: number, field: keyof DHRow, value: string) => {
    const updated = [...rows]
    updated[index] = { ...updated[index], [field]: value }
    setRows(updated)
  }

  const computeTransform = (r: DHRow): number[][] => {
    const theta = (parseFloat(r.theta) * Math.PI) / 180
    const d = parseFloat(r.d) || 0
    const a = parseFloat(r.a) || 0
    const alpha = (parseFloat(r.alpha) * Math.PI) / 180

    const ct = Math.cos(theta)
    const st = Math.sin(theta)
    const ca = Math.cos(alpha)
    const sa = Math.sin(alpha)

    return [
      [ct, -st * ca, st * sa, a * ct],
      [st, ct * ca, -ct * sa, a * st],
      [0, sa, ca, d],
      [0, 0, 0, 1],
    ]
  }

  const multiplyMatrices = (a: number[][], b: number[][]): number[][] => {
    const result: number[][] = Array.from({ length: 4 }, () => Array(4).fill(0))
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 4; k++) {
          result[i][j] += a[i][k] * b[k][j]
        }
      }
    }
    return result
  }

  const calculate = () => {
    const matrices = rows.map(computeTransform)
    setIndividualMatrices(matrices)

    let combined = matrices[0]
    for (let i = 1; i < matrices.length; i++) {
      combined = multiplyMatrices(combined, matrices[i])
    }
    setTransformMatrix(combined)
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
            <Table className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <CardTitle className="text-sm">D-H Parameter Table Builder</CardTitle>
            <CardDescription className="text-xs">Build D-H tables and compute transformation matrices</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* D-H Table */}
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-muted/50">
                <th className="px-2 py-2 text-left font-semibold border-b">Row</th>
                <th className="px-2 py-2 text-center font-semibold border-b">θ (deg)</th>
                <th className="px-2 py-2 text-center font-semibold border-b">d</th>
                <th className="px-2 py-2 text-center font-semibold border-b">a</th>
                <th className="px-2 py-2 text-center font-semibold border-b">α (deg)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="px-2 py-1.5 border-b font-medium text-center">{idx + 1}</td>
                  <td className="px-2 py-1.5 border-b">
                    <Input
                      type="number"
                      value={row.theta}
                      onChange={(e) => updateRow(idx, 'theta', e.target.value)}
                      className="h-7 text-xs text-center"
                    />
                  </td>
                  <td className="px-2 py-1.5 border-b">
                    <Input
                      type="number"
                      value={row.d}
                      onChange={(e) => updateRow(idx, 'd', e.target.value)}
                      className="h-7 text-xs text-center"
                    />
                  </td>
                  <td className="px-2 py-1.5 border-b">
                    <Input
                      type="number"
                      value={row.a}
                      onChange={(e) => updateRow(idx, 'a', e.target.value)}
                      className="h-7 text-xs text-center"
                    />
                  </td>
                  <td className="px-2 py-1.5 border-b">
                    <Input
                      type="number"
                      value={row.alpha}
                      onChange={(e) => updateRow(idx, 'alpha', e.target.value)}
                      className="h-7 text-xs text-center"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="h-7 text-xs" onClick={addRow}>
            + Add Row
          </Button>
          {rows.length > 1 && (
            <Button variant="outline" size="sm" className="h-7 text-xs" onClick={removeRow}>
              - Remove Row
            </Button>
          )}
          <Button size="sm" className="h-7 text-xs" onClick={calculate}>
            Compute T
          </Button>
        </div>

        {/* Individual transformation matrices */}
        {individualMatrices.length > 0 && (
          <div className="space-y-3">
            <Separator />
            <p className="text-xs font-semibold">Individual Transformation Matrices</p>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {individualMatrices.map((matrix, idx) => (
                <div key={idx} className="bg-muted/50 rounded-lg p-2">
                  <p className="text-[10px] font-semibold text-muted-foreground mb-1">T{idx + 1} (Row {idx + 1})</p>
                  <div className="font-mono text-[10px] space-y-0.5">
                    {matrix.map((row, i) => (
                      <div key={i} className="flex gap-3">
                        {row.map((val, j) => (
                          <span key={j} className="inline-block w-16 text-right">{fmt(val, 3)}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Combined transformation matrix */}
        {transformMatrix && (
          <div className="space-y-2">
            <Separator />
            <div className="flex items-center gap-2">
              <Badge className="text-[10px] bg-violet-500 text-white">Combined T</Badge>
              <span className="text-xs text-muted-foreground">T = T1 × T2 × ... × Tn</span>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 font-mono text-xs overflow-x-auto">
              {transformMatrix.map((row, i) => (
                <div key={i} className="flex gap-4">
                  {row.map((val, j) => (
                    <span key={j} className="inline-block w-20 text-right">{fmt(val)}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* D-H formula reference */}
        <div className="text-xs text-muted-foreground bg-muted/30 rounded-lg p-3 font-mono space-y-1">
          <p className="font-sans font-semibold text-foreground mb-1">D-H Transformation Formula:</p>
          <p>T_i = Rot(z,θ) · Trans(z,d) · Trans(x,a) · Rot(x,α)</p>
        </div>
      </CardContent>
    </Card>
  )
}

// ─── PWM Duty Cycle Calculator (for embedded-pwm topic) ─────────────
function PWMDutyCalc() {
  const [frequency, setFrequency] = useState<string>('1000')
  const [dutyPercent, setDutyPercent] = useState<string>('50')
  const [resolution, setResolution] = useState<string>('8')
  const [result, setResult] = useState<{
    period: number
    onTime: number
    offTime: number
    compareValue: number
    maxValue: number
  } | null>(null)

  const calculate = useCallback(() => {
    const freq = parseFloat(frequency) || 0
    const duty = parseFloat(dutyPercent) || 0
    const bits = parseInt(resolution) || 8

    if (freq <= 0) return

    const period = 1 / freq
    const onTime = period * (duty / 100)
    const offTime = period * (1 - duty / 100)
    const maxValue = Math.pow(2, bits) - 1
    const compareValue = Math.round(maxValue * (duty / 100))

    setResult({ period, onTime, offTime, compareValue, maxValue })
  }, [frequency, dutyPercent, resolution])

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-rose-500/10 flex items-center justify-center">
            <Zap className="h-4 w-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div>
            <CardTitle className="text-sm">PWM Duty Cycle Calculator</CardTitle>
            <CardDescription className="text-xs">Compute PWM timing parameters and compare register values</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Frequency (Hz)</label>
            <Input type="number" value={frequency} onChange={(e) => setFrequency(e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Duty Cycle (%)</label>
            <Input type="number" value={dutyPercent} onChange={(e) => setDutyPercent(e.target.value)} className="h-8 text-sm" min="0" max="100" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">Resolution (bits)</label>
            <Input type="number" value={resolution} onChange={(e) => setResolution(e.target.value)} className="h-8 text-sm" min="1" max="16" />
          </div>
        </div>
        <Button size="sm" className="h-8" onClick={calculate}>
          Calculate PWM
        </Button>

        {result && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-[10px] text-muted-foreground mb-1">Period</p>
              <p className="text-sm font-bold font-mono">
                {result.period >= 0.001 ? fmt(result.period * 1000, 3) + ' ms' : fmt(result.period * 1e6, 3) + ' μs'}
              </p>
            </div>
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-[10px] text-muted-foreground mb-1">ON Time</p>
              <p className="text-sm font-bold font-mono">
                {result.onTime >= 0.001 ? fmt(result.onTime * 1000, 3) + ' ms' : fmt(result.onTime * 1e6, 3) + ' μs'}
              </p>
            </div>
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-[10px] text-muted-foreground mb-1">OFF Time</p>
              <p className="text-sm font-bold font-mono">
                {result.offTime >= 0.001 ? fmt(result.offTime * 1000, 3) + ' ms' : fmt(result.offTime * 1e6, 3) + ' μs'}
              </p>
            </div>
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-[10px] text-muted-foreground mb-1">Compare Value</p>
              <p className="text-sm font-bold font-mono">{result.compareValue}</p>
            </div>
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-[10px] text-muted-foreground mb-1">Max Value (TOP)</p>
              <p className="text-sm font-bold font-mono">{result.maxValue}</p>
            </div>
            <div className="rounded-lg bg-muted/50 border p-3 text-center">
              <p className="text-[10px] text-muted-foreground mb-1">Effective Duty</p>
              <p className="text-sm font-bold font-mono">{fmt((result.compareValue / result.maxValue) * 100, 2)}%</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ─── Main Export ─────────────────────────────────────────────────────
interface KinematicsCalculatorProps {
  topicId?: string
}

export function KinematicsCalculator({ topicId }: KinematicsCalculatorProps) {
  // Determine which calculators to show based on topic
  const showRotation = ['motion-transformations', 'motion-problems'].includes(topicId || '')
  const showFK = ['kinematics-forward', 'motion-problems'].includes(topicId || '')
  const showIK = ['kinematics-inverse'].includes(topicId || '')
  const showDH = ['kinematics-dh-notation'].includes(topicId || '')
  const showPWM = ['embedded-pwm'].includes(topicId || '')

  // If topic matches none, show all
  const showAll = !showRotation && !showFK && !showIK && !showDH && !showPWM

  // Determine default tab
  const defaultTab = showDH ? 'dh' : showIK ? 'ik' : showFK ? 'fk' : showPWM ? 'pwm' : 'rotation'

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center">
          <Zap className="h-3.5 w-3.5 text-primary" />
        </div>
        <h3 className="text-sm font-semibold">Interactive Calculator</h3>
      </div>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="h-8 flex-wrap">
          {(showAll || showRotation) && (
            <TabsTrigger value="rotation" className="text-[11px] h-7">
              <RotateCw className="h-3 w-3 mr-1" /> Rotation Matrix
            </TabsTrigger>
          )}
          {(showAll || showFK) && (
            <TabsTrigger value="fk" className="text-[11px] h-7">
              <ArrowRight className="h-3 w-3 mr-1" /> Forward FK
            </TabsTrigger>
          )}
          {(showAll || showIK) && (
            <TabsTrigger value="ik" className="text-[11px] h-7">
              <ArrowLeft className="h-3 w-3 mr-1" /> Inverse IK
            </TabsTrigger>
          )}
          {(showAll || showDH) && (
            <TabsTrigger value="dh" className="text-[11px] h-7">
              <Table className="h-3 w-3 mr-1" /> D-H Table
            </TabsTrigger>
          )}
          {(showAll || showPWM) && (
            <TabsTrigger value="pwm" className="text-[11px] h-7">
              <Zap className="h-3 w-3 mr-1" /> PWM
            </TabsTrigger>
          )}
        </TabsList>

        {(showAll || showRotation) && (
          <TabsContent value="rotation" className="mt-3">
            <RotationMatrixCalc />
          </TabsContent>
        )}
        {(showAll || showFK) && (
          <TabsContent value="fk" className="mt-3">
            <ForwardKinematicsCalc />
          </TabsContent>
        )}
        {(showAll || showIK) && (
          <TabsContent value="ik" className="mt-3">
            <InverseKinematicsCalc />
          </TabsContent>
        )}
        {(showAll || showDH) && (
          <TabsContent value="dh" className="mt-3">
            <DHParameterBuilder />
          </TabsContent>
        )}
        {(showAll || showPWM) && (
          <TabsContent value="pwm" className="mt-3">
            <PWMDutyCalc />
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
