'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type PinFunction = 'gpio' | 'pwm' | 'adc' | 'power' | 'gnd' | 'serial' | 'i2c' | 'reset' | 'clock' | 'spi' | 'aref'

const FUNCTION_COLORS: Record<PinFunction, string> = {
  gpio: '#22c55e',
  pwm: '#3b82f6',
  adc: '#a855f7',
  power: '#ef4444',
  gnd: '#1e293b',
  serial: '#f97316',
  i2c: '#14b8a6',
  reset: '#eab308',
  clock: '#64748b',
  spi: '#ec4899',
  aref: '#f43f5e',
}

const FUNCTION_LABELS: Record<PinFunction, string> = {
  gpio: 'GPIO',
  pwm: 'PWM',
  adc: 'ADC',
  power: 'Power',
  gnd: 'GND',
  serial: 'Serial',
  i2c: 'I2C',
  reset: 'Reset',
  clock: 'Clock',
  spi: 'SPI',
  aref: 'AREF',
}

interface PinInfo {
  number: number
  name: string
  primaryFunction: PinFunction
  allFunctions: PinFunction[]
  description: string
  alternateFunctions: string[]
}

const PINS: PinInfo[] = [
  { number: 1, name: 'PC6', primaryFunction: 'reset', allFunctions: ['reset', 'gpio'], description: 'Reset pin. Can also be used as I/O when RSTDISBL fuse is programmed.', alternateFunctions: ['RESET (default)', 'PC6 (I/O when RSTDISBL)'] },
  { number: 2, name: 'PD0', primaryFunction: 'serial', allFunctions: ['serial', 'gpio'], description: 'Serial receive pin. General purpose I/O pin on Port D.', alternateFunctions: ['RXD (USART Receive)', 'GPIO (Port D, Pin 0)'] },
  { number: 3, name: 'PD1', primaryFunction: 'serial', allFunctions: ['serial', 'gpio'], description: 'Serial transmit pin. General purpose I/O pin on Port D.', alternateFunctions: ['TXD (USART Transmit)', 'GPIO (Port D, Pin 1)'] },
  { number: 4, name: 'PD2', primaryFunction: 'gpio', allFunctions: ['gpio'], description: 'General purpose I/O with external interrupt capability.', alternateFunctions: ['INT0 (External Interrupt 0)', 'GPIO (Port D, Pin 2)'] },
  { number: 5, name: 'PD3', primaryFunction: 'pwm', allFunctions: ['pwm', 'gpio'], description: 'PWM output pin with external interrupt capability.', alternateFunctions: ['INT1 (External Interrupt 1)', 'OC2B (Timer2 Output Compare B)', 'GPIO (Port D, Pin 3)'] },
  { number: 6, name: 'PD4', primaryFunction: 'gpio', allFunctions: ['gpio'], description: 'General purpose I/O with timer clock input.', alternateFunctions: ['T0 (Timer0 External Clock)', 'XCK (USART External Clock)', 'GPIO (Port D, Pin 4)'] },
  { number: 7, name: 'VCC', primaryFunction: 'power', allFunctions: ['power'], description: 'Digital supply voltage. Connect to +5V (or +3.3V for low-voltage operation).', alternateFunctions: ['Digital Power Supply (+5V)'] },
  { number: 8, name: 'GND', primaryFunction: 'gnd', allFunctions: ['gnd'], description: 'Ground reference. Must be connected to circuit ground.', alternateFunctions: ['Ground (0V)'] },
  { number: 9, name: 'PB6', primaryFunction: 'clock', allFunctions: ['clock', 'gpio'], description: 'Crystal oscillator input or timer oscillator input.', alternateFunctions: ['XTAL1 (Crystal Oscillator Pin 1)', 'TOSC1 (Timer Oscillator Pin 1)', 'GPIO (Port B, Pin 6)'] },
  { number: 10, name: 'PB7', primaryFunction: 'clock', allFunctions: ['clock', 'gpio'], description: 'Crystal oscillator output or timer oscillator output.', alternateFunctions: ['XTAL2 (Crystal Oscillator Pin 2)', 'TOSC2 (Timer Oscillator Pin 2)', 'GPIO (Port B, Pin 7)'] },
  { number: 11, name: 'PD5', primaryFunction: 'pwm', allFunctions: ['pwm', 'gpio'], description: 'PWM output pin with timer counter input.', alternateFunctions: ['T1 (Timer1 External Clock)', 'OC0B (Timer0 Output Compare B)', 'GPIO (Port D, Pin 5)'] },
  { number: 12, name: 'PD6', primaryFunction: 'pwm', allFunctions: ['pwm', 'gpio'], description: 'PWM output pin with analog comparator input.', alternateFunctions: ['AIN0 (Analog Comparator +)', 'OC0A (Timer0 Output Compare A)', 'GPIO (Port D, Pin 6)'] },
  { number: 13, name: 'PD7', primaryFunction: 'gpio', allFunctions: ['gpio'], description: 'General purpose I/O with analog comparator input.', alternateFunctions: ['AIN1 (Analog Comparator -)', 'GPIO (Port D, Pin 7)'] },
  { number: 14, name: 'PB0', primaryFunction: 'gpio', allFunctions: ['gpio'], description: 'General purpose I/O with input capture and clock output.', alternateFunctions: ['ICP1 (Timer1 Input Capture)', 'CLKO (System Clock Output)', 'GPIO (Port B, Pin 0)'] },
  { number: 15, name: 'PB1', primaryFunction: 'pwm', allFunctions: ['pwm', 'gpio'], description: 'PWM output pin for Timer1.', alternateFunctions: ['OC1A (Timer1 Output Compare A)', 'GPIO (Port B, Pin 1)'] },
  { number: 16, name: 'PB2', primaryFunction: 'pwm', allFunctions: ['pwm', 'spi', 'gpio'], description: 'PWM output, SPI slave select, or general I/O.', alternateFunctions: ['OC1B (Timer1 Output Compare B)', 'SS (SPI Slave Select)', 'GPIO (Port B, Pin 2)'] },
  { number: 17, name: 'PB3', primaryFunction: 'spi', allFunctions: ['spi', 'pwm', 'gpio'], description: 'SPI master-out pin with PWM capability.', alternateFunctions: ['MOSI (SPI Master Out)', 'OC2A (Timer2 Output Compare A)', 'GPIO (Port B, Pin 3)'] },
  { number: 18, name: 'PB4', primaryFunction: 'spi', allFunctions: ['spi', 'gpio'], description: 'SPI master-in pin.', alternateFunctions: ['MISO (SPI Master In)', 'GPIO (Port B, Pin 4)'] },
  { number: 19, name: 'PB5', primaryFunction: 'spi', allFunctions: ['spi', 'gpio'], description: 'SPI clock pin.', alternateFunctions: ['SCK (SPI Clock)', 'GPIO (Port B, Pin 5)'] },
  { number: 20, name: 'AVCC', primaryFunction: 'power', allFunctions: ['power'], description: 'Analog supply voltage. Must be connected even if ADC is not used.', alternateFunctions: ['Analog Power Supply (+5V)'] },
  { number: 21, name: 'AREF', primaryFunction: 'aref', allFunctions: ['aref'], description: 'Analog reference pin. Connect a decoupling capacitor to GND for stable ADC readings.', alternateFunctions: ['ADC Reference Voltage'] },
  { number: 22, name: 'GND', primaryFunction: 'gnd', allFunctions: ['gnd'], description: 'Ground reference (analog section). Must be connected to circuit ground.', alternateFunctions: ['Ground (0V)'] },
  { number: 23, name: 'PC0', primaryFunction: 'adc', allFunctions: ['adc', 'gpio'], description: 'ADC Channel 0. Also usable as general purpose I/O.', alternateFunctions: ['ADC0 (Analog-to-Digital Channel 0)', 'GPIO (Port C, Pin 0)'] },
  { number: 24, name: 'PC1', primaryFunction: 'adc', allFunctions: ['adc', 'gpio'], description: 'ADC Channel 1. Also usable as general purpose I/O.', alternateFunctions: ['ADC1 (Analog-to-Digital Channel 1)', 'GPIO (Port C, Pin 1)'] },
  { number: 25, name: 'PC2', primaryFunction: 'adc', allFunctions: ['adc', 'gpio'], description: 'ADC Channel 2. Also usable as general purpose I/O.', alternateFunctions: ['ADC2 (Analog-to-Digital Channel 2)', 'GPIO (Port C, Pin 2)'] },
  { number: 26, name: 'PC3', primaryFunction: 'adc', allFunctions: ['adc', 'gpio'], description: 'ADC Channel 3. Also usable as general purpose I/O.', alternateFunctions: ['ADC3 (Analog-to-Digital Channel 3)', 'GPIO (Port C, Pin 3)'] },
  { number: 27, name: 'PC4', primaryFunction: 'i2c', allFunctions: ['i2c', 'adc', 'gpio'], description: 'I2C data line and ADC Channel 4.', alternateFunctions: ['SDA (I2C Data)', 'ADC4 (Analog-to-Digital Channel 4)', 'GPIO (Port C, Pin 4)'] },
  { number: 28, name: 'PC5', primaryFunction: 'i2c', allFunctions: ['i2c', 'adc', 'gpio'], description: 'I2C clock line and ADC Channel 5.', alternateFunctions: ['SCL (I2C Clock)', 'ADC5 (Analog-to-Digital Channel 5)', 'GPIO (Port C, Pin 5)'] },
]

export function EmbeddedPinViz() {
  const [hoveredPin, setHoveredPin] = useState<number | null>(null)
  const [selectedPin, setSelectedPin] = useState<number | null>(null)

  const selectedPinInfo = selectedPin !== null ? PINS.find((p) => p.number === selectedPin) : null
  const hoveredPinInfo = hoveredPin !== null ? PINS.find((p) => p.number === hoveredPin) : null

  // SVG layout dimensions
  const chipWidth = 160
  const chipHeight = 460
  const chipX = 200
  const chipY = 40
  const pinLength = 50
  const pinSpacing = chipHeight / 14
  const pinWidth = 12

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">AVR ATmega328P Pin Diagram</CardTitle>
          <CardDescription>
            Hover over pins to see alternate functions. Click a pin for detailed information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            {/* SVG Pin Diagram */}
            <div className="w-full max-w-[500px] overflow-x-auto">
              <svg
                viewBox="0 0 460 540"
                className="w-full h-auto min-w-[400px]"
              >
                {/* Chip body */}
                <rect
                  x={chipX}
                  y={chipY}
                  width={chipWidth}
                  height={chipHeight}
                  rx={6}
                  fill="hsl(var(--card))"
                  stroke="hsl(var(--border))"
                  strokeWidth={2}
                />

                {/* Notch indicator */}
                <circle
                  cx={chipX + chipWidth / 2}
                  cy={chipY + 25}
                  r={10}
                  fill="none"
                  stroke="hsl(var(--muted-foreground))"
                  strokeWidth={1.5}
                />

                {/* Chip label */}
                <text
                  x={chipX + chipWidth / 2}
                  y={chipY + chipHeight / 2 - 15}
                  textAnchor="middle"
                  fill="hsl(var(--foreground))"
                  fontSize="13"
                  fontWeight="bold"
                >
                  ATmega328P
                </text>
                <text
                  x={chipX + chipWidth / 2}
                  y={chipY + chipHeight / 2 + 8}
                  textAnchor="middle"
                  fill="hsl(var(--muted-foreground))"
                  fontSize="10"
                >
                  28-Pin DIP
                </text>

                {/* Left side pins (1-14) */}
                {PINS.slice(0, 14).map((pin, idx) => {
                  const py = chipY + idx * pinSpacing + pinSpacing / 2
                  const isHovered = hoveredPin === pin.number
                  const isSelected = selectedPin === pin.number
                  const color = FUNCTION_COLORS[pin.primaryFunction]

                  return (
                    <g
                      key={pin.number}
                      onMouseEnter={() => setHoveredPin(pin.number)}
                      onMouseLeave={() => setHoveredPin(null)}
                      onClick={() => setSelectedPin(selectedPin === pin.number ? null : pin.number)}
                      className="cursor-pointer"
                    >
                      {/* Pin leg */}
                      <rect
                        x={chipX - pinLength}
                        y={py - pinWidth / 2}
                        width={pinLength}
                        height={pinWidth}
                        rx={2}
                        fill={isHovered || isSelected ? color : color}
                        opacity={isHovered || isSelected ? 1 : 0.7}
                        stroke={isSelected ? color : 'none'}
                        strokeWidth={isSelected ? 2 : 0}
                      />
                      {/* Pin number */}
                      <text
                        x={chipX - pinLength - 6}
                        y={py + 4}
                        textAnchor="end"
                        fill="hsl(var(--muted-foreground))"
                        fontSize="10"
                      >
                        {pin.number}
                      </text>
                      {/* Pin name inside chip */}
                      <text
                        x={chipX + 10}
                        y={py + 4}
                        fill="hsl(var(--foreground))"
                        fontSize="10"
                        fontWeight={isHovered || isSelected ? 'bold' : 'normal'}
                      >
                        {pin.name}
                      </text>
                    </g>
                  )
                })}

                {/* Right side pins (28-15, bottom to top) */}
                {PINS.slice(14).reverse().map((pin, idx) => {
                  const py = chipY + idx * pinSpacing + pinSpacing / 2
                  const isHovered = hoveredPin === pin.number
                  const isSelected = selectedPin === pin.number
                  const color = FUNCTION_COLORS[pin.primaryFunction]

                  return (
                    <g
                      key={pin.number}
                      onMouseEnter={() => setHoveredPin(pin.number)}
                      onMouseLeave={() => setHoveredPin(null)}
                      onClick={() => setSelectedPin(selectedPin === pin.number ? null : pin.number)}
                      className="cursor-pointer"
                    >
                      {/* Pin leg */}
                      <rect
                        x={chipX + chipWidth}
                        y={py - pinWidth / 2}
                        width={pinLength}
                        height={pinWidth}
                        rx={2}
                        fill={color}
                        opacity={isHovered || isSelected ? 1 : 0.7}
                        stroke={isSelected ? color : 'none'}
                        strokeWidth={isSelected ? 2 : 0}
                      />
                      {/* Pin number */}
                      <text
                        x={chipX + chipWidth + pinLength + 6}
                        y={py + 4}
                        textAnchor="start"
                        fill="hsl(var(--muted-foreground))"
                        fontSize="10"
                      >
                        {pin.number}
                      </text>
                      {/* Pin name inside chip */}
                      <text
                        x={chipX + chipWidth - 10}
                        y={py + 4}
                        textAnchor="end"
                        fill="hsl(var(--foreground))"
                        fontSize="10"
                        fontWeight={isHovered || isSelected ? 'bold' : 'normal'}
                      >
                        {pin.name}
                      </text>
                    </g>
                  )
                })}

                {/* Hover tooltip */}
                {hoveredPinInfo && hoveredPin !== selectedPin && (
                  <g>
                    <rect
                      x={10}
                      y={chipY + chipHeight + 16}
                      width={440}
                      height={30}
                      rx={4}
                      fill="hsl(var(--popover))"
                      stroke="hsl(var(--border))"
                      strokeWidth={1}
                    />
                    <text
                      x={20}
                      y={chipY + chipHeight + 36}
                      fill="hsl(var(--popover-foreground))"
                      fontSize="11"
                    >
                      Pin {hoveredPinInfo.number} ({hoveredPinInfo.name}): {hoveredPinInfo.alternateFunctions.join(' | ')}
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {Object.entries(FUNCTION_LABELS).map(([key, label]) => (
                <div key={key} className="flex items-center gap-1.5">
                  <div
                    className="h-4 w-4 rounded border"
                    style={{ backgroundColor: FUNCTION_COLORS[key as PinFunction], borderColor: FUNCTION_COLORS[key as PinFunction] }}
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {/* Selected Pin Detail */}
            {selectedPinInfo && (
              <Card className="w-full border-2" style={{ borderColor: FUNCTION_COLORS[selectedPinInfo.primaryFunction] }}>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: FUNCTION_COLORS[selectedPinInfo.primaryFunction] }}
                    >
                      {selectedPinInfo.number}
                    </div>
                    <div>
                      <h4 className="font-semibold">{selectedPinInfo.name}</h4>
                      <div className="flex gap-1 mt-1">
                        {selectedPinInfo.allFunctions.map((fn) => (
                          <Badge
                            key={fn}
                            variant="outline"
                            className="text-[10px]"
                            style={{
                              borderColor: FUNCTION_COLORS[fn],
                              color: FUNCTION_COLORS[fn],
                            }}
                          >
                            {FUNCTION_LABELS[fn]}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedPinInfo.description}</p>
                  <div>
                    <h5 className="text-xs font-semibold mb-1.5">Alternate Functions:</h5>
                    <ul className="space-y-1">
                      {selectedPinInfo.alternateFunctions.map((af, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                          <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {af}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
