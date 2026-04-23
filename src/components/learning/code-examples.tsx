'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Copy, Check, Code, ChevronDown, ChevronRight, Terminal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface CodeExample {
  title: string
  description: string
  code: string
  language: string
  filename: string
}

const codeExamplesByTopic: Record<string, CodeExample[]> = {
  'embedded-avr': [
    {
      title: 'LED Blinking',
      description: 'Toggle an LED connected to PB0 with a delay loop',
      language: 'AVR C',
      filename: 'led_blink.c',
      code: `#include <avr/io.h>
#include <util/delay.h>

int main(void) {
    // Set PB0 as output
    DDRB |= (1 << PB0);

    while (1) {
        // Toggle LED
        PORTB ^= (1 << PB0);
        _delay_ms(500);
    }
    return 0;
}`,
    },
    {
      title: 'Switch Input with Debounce',
      description: 'Read a push button on PD2 with software debouncing',
      language: 'AVR C',
      filename: 'switch_debounce.c',
      code: `#include <avr/io.h>
#include <util/delay.h>

int main(void) {
    // Set PB0 as output (LED), PD2 as input (Switch)
    DDRB |= (1 << PB0);
    DDRD &= ~(1 << PD2);
    // Enable internal pull-up on PD2
    PORTD |= (1 << PD2);

    while (1) {
        if (!(PIND & (1 << PD2))) {
            _delay_ms(20);  // Debounce delay
            if (!(PIND & (1 << PD2))) {
                PORTB |= (1 << PB0);  // LED ON
            }
        } else {
            PORTB &= ~(1 << PB0);     // LED OFF
        }
    }
    return 0;
}`,
    },
  ],
  'embedded-interfacing': [
    {
      title: 'PWM Generation (Timer0 Fast PWM)',
      description: 'Generate PWM signal on OC0A (PB3) to control LED brightness',
      language: 'AVR C',
      filename: 'pwm_timer0.c',
      code: `#include <avr/io.h>

int main(void) {
    // Set PB3 (OC0A) as output
    DDRB |= (1 << PB3);

    // Fast PWM mode, non-inverting on OC0A
    TCCR0A = (1 << COM0A1) | (1 << WGM01) | (1 << WGM00);
    // Prescaler = 64
    TCCR0B = (1 << CS01) | (1 << CS00);

    while (1) {
        // Set duty cycle (0-255)
        OCR0A = 128;  // 50% duty cycle
    }
    return 0;
}`,
    },
    {
      title: 'ADC Reading (Single Conversion)',
      description: 'Read analog voltage on ADC0 (PC0) with 10-bit resolution',
      language: 'AVR C',
      filename: 'adc_read.c',
      code: `#include <avr/io.h>

void ADC_init(void) {
    // Reference voltage = AVcc, right-adjust result
    ADMUX = (1 << REFS0);
    // Enable ADC, prescaler = 128 (125kHz @ 16MHz)
    ADCSRA = (1 << ADEN) | (1 << ADPS2) | (1 << ADPS1) | (1 << ADPS0);
}

uint16_t ADC_read(uint8_t channel) {
    // Select ADC channel (0-7)
    ADMUX = (ADMUX & 0xF8) | (channel & 0x07);
    // Start conversion
    ADCSRA |= (1 << ADSC);
    // Wait for conversion to complete
    while (ADCSRA & (1 << ADSC));
    return ADC;
}

int main(void) {
    ADC_init();
    uint16_t adcValue;

    while (1) {
        adcValue = ADC_read(0);  // Read channel 0
        // Use adcValue (0-1023)
    }
    return 0;
}`,
    },
    {
      title: 'Stepper Motor Control (Half-Step)',
      description: 'Drive a unipolar stepper motor using 4-wire half-step sequence',
      language: 'AVR C',
      filename: 'stepper_motor.c',
      code: `#include <avr/io.h>
#include <util/delay.h>

// Stepper half-step sequence
const uint8_t steps[] = {0x01, 0x03, 0x02, 0x06,
                         0x04, 0x0C, 0x08, 0x09};
const int numSteps = 8;

int main(void) {
    // Set PD0-PD3 as output for stepper driver
    DDRD |= 0x0F;
    int stepIdx = 0;

    while (1) {
        // Output step pattern
        PORTD = (PORTD & 0xF0) | steps[stepIdx];
        stepIdx = (stepIdx + 1) % numSteps;
        _delay_ms(10);  // Rotation speed
    }
    return 0;
}`,
    },
    {
      title: '16x2 LCD Display (4-bit mode)',
      description: 'Initialize and write text to a 16x2 HD44780 LCD',
      language: 'AVR C',
      filename: 'lcd_4bit.c',
      code: `#include <avr/io.h>
#include <util/delay.h>

#define LCD_PORT PORTD
#define LCD_DDR  DDRD
#define RS 5
#define EN 6

void LCD_command(uint8_t cmd) {
    LCD_PORT = (LCD_PORT & 0x0F) | (cmd & 0xF0);
    LCD_PORT &= ~(1 << RS);
    LCD_PORT |= (1 << EN);
    _delay_us(1);
    LCD_PORT &= ~(1 << EN);
    _delay_us(200);
    LCD_PORT = (LCD_PORT & 0x0F) | (cmd << 4);
    LCD_PORT |= (1 << EN);
    _delay_us(1);
    LCD_PORT &= ~(1 << EN);
    _delay_ms(2);
}

void LCD_data(uint8_t data) {
    LCD_PORT = (LCD_PORT & 0x0F) | (data & 0xF0);
    LCD_PORT |= (1 << RS);
    LCD_PORT |= (1 << EN);
    _delay_us(1);
    LCD_PORT &= ~(1 << EN);
    _delay_us(200);
    LCD_PORT = (LCD_PORT & 0x0F) | (data << 4);
    LCD_PORT |= (1 << EN);
    _delay_us(1);
    LCD_PORT &= ~(1 << EN);
    _delay_ms(2);
}

void LCD_init(void) {
    LCD_DDR |= 0xF0 | (1 << RS) | (1 << EN);
    _delay_ms(20);
    LCD_command(0x02);  // 4-bit mode
    LCD_command(0x28);  // 2 lines, 5x8 font
    LCD_command(0x0C);  // Display ON, cursor OFF
    LCD_command(0x06);  // Auto-increment
    LCD_command(0x01);  // Clear display
    _delay_ms(2);
}

void LCD_print(const char *str) {
    while (*str) LCD_data(*str++);
}

int main(void) {
    LCD_init();
    LCD_command(0x80);  // Row 1, Col 0
    LCD_print("RoboLearn");
    LCD_command(0xC0);  // Row 2, Col 0
    LCD_print("Robotics!");
    while (1);
    return 0;
}`,
    },
  ],
  'embedded-communication': [
    {
      title: 'UART Serial Communication',
      description: 'Initialize UART at 9600 baud and transmit/receive characters',
      language: 'AVR C',
      filename: 'uart_serial.c',
      code: `#include <avr/io.h>
#define BAUD 9600
#define F_CPU 16000000UL
#include <util/setbaud.h>

void UART_init(void) {
    // Set baud rate
    UBRR0H = UBRRH_VALUE;
    UBRR0L = UBRRL_VALUE;
    // Enable TX and RX
    UCSR0B = (1 << TXEN0) | (1 << RXEN0);
    // 8 data bits, 1 stop bit, no parity
    UCSR0C = (1 << UCSZ01) | (1 << UCSZ00);
}

void UART_tx(char data) {
    // Wait for empty transmit buffer
    while (!(UCSR0A & (1 << UDRE0)));
    UDR0 = data;
}

char UART_rx(void) {
    // Wait for data to be received
    while (!(UCSR0A & (1 << RXC0)));
    return UDR0;
}

void UART_print(const char *str) {
    while (*str) UART_tx(*str++);
}

int main(void) {
    UART_init();
    UART_print("Hello from ATmega328P!\\r\\n");

    while (1) {
        char c = UART_rx();
        UART_tx(c);  // Echo back
    }
    return 0;
}`,
    },
    {
      title: 'I2C Master Communication',
      description: 'Initialize TWI (I2C) as master and write to a slave device',
      language: 'AVR C',
      filename: 'i2c_master.c',
      code: `#include <avr/io.h>
#define F_CPU 16000000UL
#define F_SCL 100000UL  // 100kHz I2C clock

void I2C_init(void) {
    // Set SCL frequency
    TWBR = ((F_CPU / F_SCL) - 16) / 2;
    TWSR = 0;  // Prescaler = 1
}

void I2C_start(void) {
    TWCR = (1 << TWINT) | (1 << TWSTA) | (1 << TWEN);
    while (!(TWCR & (1 << TWINT)));
}

void I2C_stop(void) {
    TWCR = (1 << TWINT) | (1 << TWSTO) | (1 << TWEN);
}

void I2C_write(uint8_t data) {
    TWDR = data;
    TWCR = (1 << TWINT) | (1 << TWEN);
    while (!(TWCR & (1 << TWINT)));
}

uint8_t I2C_read_ack(void) {
    TWCR = (1 << TWINT) | (1 << TWEN) | (1 << TWEA);
    while (!(TWCR & (1 << TWINT)));
    return TWDR;
}

int main(void) {
    I2C_init();

    // Write to slave at address 0x68
    I2C_start();
    I2C_write(0x68 << 1);   // Slave addr + Write
    I2C_write(0x00);        // Register address
    I2C_write(0x25);        // Data byte
    I2C_stop();

    while (1);
    return 0;
}`,
    },
  ],
  'embedded-pwm': [
    {
      title: 'PWM Generation (Timer1 Fast PWM, 10-bit)',
      description: 'Generate high-resolution PWM on OC1A (PB1) using Timer1',
      language: 'AVR C',
      filename: 'pwm_timer1.c',
      code: `#include <avr/io.h>

int main(void) {
    // Set PB1 (OC1A) as output
    DDRB |= (1 << PB1);

    // Fast PWM, 10-bit mode, non-inverting on OC1A
    TCCR1A = (1 << COM1A1) | (1 << WGM11) | (1 << WGM10);
    // Prescaler = 64
    TCCR1B = (1 << WGM12) | (1 << CS11) | (1 << CS10);

    while (1) {
        // Duty cycle: 0-1023 (10-bit)
        OCR1A = 512;  // 50% duty cycle
    }
    return 0;
}`,
    },
    {
      title: 'Servo Motor Control (Timer1)',
      description: 'Control a servo motor using Timer1 in Fast PWM mode (50Hz)',
      language: 'AVR C',
      filename: 'servo_control.c',
      code: `#include <avr/io.h>
#include <util/delay.h>

void servo_set_angle(uint8_t angle) {
    // Map 0-180 degrees to pulse width
    // 1ms (0 deg) to 2ms (180 deg)
    // At prescaler 8, ICR1 = 40000 for 50Hz
    uint16_t pulse = 1000 + ((uint32_t)angle * 1000) / 180;
    OCR1A = pulse;
}

int main(void) {
    // Set PB1 (OC1A) as output
    DDRB |= (1 << PB1);

    // Fast PWM mode 14 (ICR1 as TOP)
    TCCR1A = (1 << COM1A1) | (1 << WGM11);
    TCCR1B = (1 << WGM13) | (1 << WGM12) | (1 << CS11);
    // 50Hz: 16MHz / 8 / 40000 = 50Hz
    ICR1 = 40000;

    while (1) {
        servo_set_angle(0);     // 0 degrees
        _delay_ms(1000);
        servo_set_angle(90);    // 90 degrees
        _delay_ms(1000);
        servo_set_angle(180);   // 180 degrees
        _delay_ms(1000);
    }
    return 0;
}`,
    },
    {
      title: 'DC Motor Speed Control (PWM + Direction)',
      description: 'Control DC motor speed and direction using L293D driver',
      language: 'AVR C',
      filename: 'dc_motor.c',
      code: `#include <avr/io.h>
#include <util/delay.h>

// Motor driver pins on PORTD
#define IN1 PD4
#define IN2 PD5
#define EN  PD6  // OC0A for PWM

void motor_set_speed(uint8_t speed) {
    OCR0A = speed;  // PWM duty cycle 0-255
}

void motor_forward(void) {
    PORTD |= (1 << IN1);
    PORTD &= ~(1 << IN2);
}

void motor_reverse(void) {
    PORTD &= ~(1 << IN1);
    PORTD |= (1 << IN2);
}

void motor_stop(void) {
    PORTD &= ~((1 << IN1) | (1 << IN2));
}

int main(void) {
    // Set motor control pins as output
    DDRD |= (1 << IN1) | (1 << IN2) | (1 << EN);

    // Fast PWM on OC0A
    TCCR0A = (1 << COM0A1) | (1 << WGM01) | (1 << WGM00);
    TCCR0B = (1 << CS01);  // Prescaler = 8

    while (1) {
        motor_forward();
        motor_set_speed(128);  // Half speed
        _delay_ms(2000);
        motor_set_speed(255);  // Full speed
        _delay_ms(2000);
        motor_stop();
        _delay_ms(500);
        motor_reverse();
        motor_set_speed(128);
        _delay_ms(2000);
    }
    return 0;
}`,
    },
  ],
}

// Simple CSS-based syntax highlighting
function highlightAVR(code: string, hoveredLine: number | null, onLineHover: (line: number | null) => void): React.ReactNode[] {
  const lines = code.split('\n')

  // Color tokens
  const keywords = /\b(int|void|while|if|else|return|const|uint8_t|uint16_t|uint32_t|char)\b/g
  const preprocessor = /(#include|#define)/g
  const types = /\b(volatile|static|unsigned|signed)\b/g
  const registers = /\b(DDRB|DDRD|PORTB|PORTD|PINB|PIND|ADMUX|ADCSRA|ADCL|ADCH|ADC|UBRR0H|UBRR0L|UCSR0A|UCSR0B|UCSR0C|UDR0|TCCR0A|TCCR0B|TCCR1A|TCCR1B|OCR0A|OCR1A|ICR1|TWBR|TWSR|TWCR|TWDR|TWEA)\b/g
  const numbers = /\b(0x[0-9A-Fa-f]+|\d+)\b/g
  const strings = /"([^"]*)"/g
  const comments = /(\/\/.*)/g

  return lines.map((line, i) => {
    // Process line with highlighting
    let processed: React.ReactNode[] = []
    const commentMatch = line.match(comments)
    if (commentMatch) {
      const commentIdx = line.indexOf('//')
      const before = line.slice(0, commentIdx)
      const comment = line.slice(commentIdx)
      // Process the before part, then add comment
      processed = processSegment(before, keywords, preprocessor, types, registers, numbers, strings)
      processed.push(<span key={`c-${i}`} className="text-gray-500 italic">{comment}</span>)
    } else {
      processed = processSegment(line, keywords, preprocessor, types, registers, numbers, strings)
    }

    const isHovered = hoveredLine === i

    return (
      <div
        key={i}
        className={`table-row transition-colors duration-150 ${isHovered ? 'bg-white/5' : ''}`}
        onMouseEnter={() => onLineHover(i)}
        onMouseLeave={() => onLineHover(null)}
      >
        <span className={`table-cell pr-4 text-right select-none w-10 text-[10px] transition-colors duration-150 ${
          isHovered ? 'text-gray-300' : 'text-gray-600'
        }`}>{i + 1}</span>
        <span className="table-cell">{processed}</span>
      </div>
    )
  })
}

function processSegment(
  text: string,
  keywords: RegExp,
  preprocessor: RegExp,
  types: RegExp,
  registers: RegExp,
  numbers: RegExp,
  strings: RegExp
): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  // Simple approach: apply regex replacements sequentially
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Apply highlighting with markers
  html = html.replace(preprocessor, '<KPRE>$1</KPRE>')
  html = html.replace(keywords, '<KWD>$1</KWD>')
  html = html.replace(types, '<TYP>$1</TYP>')
  html = html.replace(registers, '<REG>$1</REG>')
  html = html.replace(strings, '<STR>$1</STR>')
  html = html.replace(numbers, '<NUM>$1</NUM>')

  // Split by markers and create spans
  const tokens = html.split(/(<\/?(?:KPRE|KWD|TYP|REG|STR|NUM)>)/)
  let key = 0
  let currentTag = ''

  for (const token of tokens) {
    if (token === '<KPRE>' || token === '<KWD>' || token === '<TYP>' || token === '<REG>' || token === '<STR>' || token === '<NUM>') {
      currentTag = token.replace(/[<>\/]/g, '')
      continue
    }
    if (token === '</KPRE>' || token === '</KWD>' || token === '</TYP>' || token === '</REG>' || token === '</STR>' || token === '</NUM>') {
      currentTag = ''
      continue
    }

    if (currentTag === 'KPRE') {
      parts.push(<span key={key++} className="text-rose-400">{token}</span>)
    } else if (currentTag === 'KWD') {
      parts.push(<span key={key++} className="text-purple-400 font-semibold">{token}</span>)
    } else if (currentTag === 'TYP') {
      parts.push(<span key={key++} className="text-cyan-400">{token}</span>)
    } else if (currentTag === 'REG') {
      parts.push(<span key={key++} className="text-emerald-400">{token}</span>)
    } else if (currentTag === 'STR') {
      parts.push(<span key={key++} className="text-amber-400">{token}</span>)
    } else if (currentTag === 'NUM') {
      parts.push(<span key={key++} className="text-orange-400">{token}</span>)
    } else {
      parts.push(<span key={key++}>{token}</span>)
    }
  }

  return parts
}

export function CodeExamples({ topicId }: { topicId: string }) {
  const examples = codeExamplesByTopic[topicId]
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)
  const [hoveredLine, setHoveredLine] = useState<number | null>(null)
  const [collapsedExamples, setCollapsedExamples] = useState<Set<number>>(new Set())

  if (!examples || examples.length === 0) return null

  const handleCopy = (code: string, idx: number) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx(null), 2000)
    })
  }

  const toggleCollapse = (idx: number) => {
    setCollapsedExamples(prev => {
      const next = new Set(prev)
      if (next.has(idx)) {
        next.delete(idx)
      } else {
        next.add(idx)
      }
      return next
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Code className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold">Code Examples</h2>
        <Badge variant="outline" className="text-[9px] ml-1">
          {examples.length} example{examples.length !== 1 ? 's' : ''}
        </Badge>
      </div>
      {examples.map((example, idx) => {
        const isCollapsed = collapsedExamples.has(idx)

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="overflow-hidden border-border/60">
              {/* Terminal-style header with dots and filename */}
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900 px-4 py-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Terminal dots */}
                    <div className="flex items-center gap-1.5">
                      <div className="h-3 w-3 rounded-full bg-red-500/80 shadow-sm shadow-red-500/30" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500/80 shadow-sm shadow-yellow-500/30" />
                      <div className="h-3 w-3 rounded-full bg-green-500/80 shadow-sm shadow-green-500/30" />
                    </div>
                    {/* Filename */}
                    <div className="flex items-center gap-1.5">
                      <Terminal className="h-3.5 w-3.5 text-gray-400" />
                      <span className="text-xs text-gray-300 font-mono">{example.filename}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[9px] text-gray-300 border-gray-600 bg-gray-800/50">
                      {example.language}
                    </Badge>
                    {/* Collapse/expand toggle */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleCollapse(idx)}
                      className="h-6 w-6 rounded flex items-center justify-center text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 transition-colors"
                      aria-label={isCollapsed ? 'Expand code' : 'Collapse code'}
                    >
                      {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </motion.button>
                    {/* Copy button with checkmark animation */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`h-6 w-6 rounded flex items-center justify-center transition-colors ${
                        copiedIdx === idx
                          ? 'text-emerald-400 bg-emerald-500/10'
                          : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/50'
                      }`}
                      onClick={() => handleCopy(example.code, idx)}
                      aria-label="Copy code"
                    >
                      <AnimatePresence mode="wait">
                        {copiedIdx === idx ? (
                          <motion.div
                            key="check"
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 90 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                          >
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="copy"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </div>
                {/* Description */}
                <p className="text-[10px] text-gray-500 mt-1.5 ml-[52px]">{example.description}</p>
              </div>

              {/* Code content with smooth collapse */}
              <AnimatePresence initial={false}>
                {!isCollapsed && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <CardContent className="p-0 bg-gray-900 dark:bg-gray-950">
                      <div className="overflow-x-auto">
                        <pre className="text-xs leading-relaxed font-mono p-4 table w-full">
                          {highlightAVR(example.code, hoveredLine, setHoveredLine)}
                        </pre>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}
