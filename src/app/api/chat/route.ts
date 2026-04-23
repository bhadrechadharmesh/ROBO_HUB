import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `You are RoboLearn AI, an expert tutor specializing in Automation and Robotics. You help students understand concepts related to:
- Introduction to Automation and Robotics (applications, classification by coordinate system)
- Components of Industrial Robotics (function line diagrams, robot arms, end effectors, locomotion devices)
- Motion Analysis (homogeneous transformations, rotation and translation)
- Manipulator Kinematics (D-H notation, forward and inverse kinematics)
- Trajectory Planning (path planning, obstacle avoidance)
- Robot Actuators and Feedback Components (position sensors, velocity sensors)
- Embedded Systems (AVR microcontrollers, interfacing, communication protocols, PWM)

Your responses should be:
1. Clear and educational
2. Include formulas where relevant
3. Provide practical examples
4. Use step-by-step explanations for numerical problems
5. Keep answers concise but thorough (2-3 paragraphs max unless solving problems)`

// Simple in-memory conversation store
const conversations = new Map<string, Array<{role: string; content: string}>>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, message, topicContext } = body
    
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Build system prompt with optional topic context
    let systemPrompt = SYSTEM_PROMPT
    if (topicContext) {
      systemPrompt = `The student is currently studying: ${topicContext}. Please provide relevant answers about this topic.

${SYSTEM_PROMPT}`
    }

    // Get or create conversation history
    let history = conversations.get(sessionId || 'default') || [
      { role: 'assistant', content: systemPrompt }
    ]

    // Add user message
    history.push({ role: 'user', content: message })

    // Keep conversation manageable
    if (history.length > 20) {
      history = [history[0], ...history.slice(-19)]
    }

    // Use z-ai-web-dev-sdk
    const ZAI = (await import('z-ai-web-dev-sdk')).default
    const zai = await ZAI.create()

    const completion = await zai.chat.completions.create({
      messages: history.map(m => ({ role: m.role as 'assistant' | 'user', content: m.content })),
      thinking: { type: 'disabled' }
    })

    const aiResponse = completion.choices[0]?.message?.content || 'I apologize, I could not generate a response. Please try again.'

    // Save to history
    history.push({ role: 'assistant', content: aiResponse })
    conversations.set(sessionId || 'default', history)

    return NextResponse.json({ 
      success: true, 
      response: aiResponse,
      messageCount: history.length - 1
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ 
      error: 'Failed to generate response',
      response: 'I\'m having trouble connecting right now. Please try again in a moment.'
    }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get('sessionId')
    if (sessionId) {
      conversations.delete(sessionId)
    }
    return NextResponse.json({ success: true, message: 'Conversation cleared' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to clear conversation' }, { status: 500 })
  }
}
