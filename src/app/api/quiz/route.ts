import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, topicId, score, totalQuestions, answers } = body
    
    if (!sessionId || !topicId) {
      return NextResponse.json({ error: 'sessionId and topicId required' }, { status: 400 })
    }
    
    const result = await db.quizResult.create({
      data: {
        sessionId,
        topicId,
        score: score || 0,
        totalQuestions: totalQuestions || 0,
        answers: JSON.stringify(answers || {}),
      }
    })
    
    return NextResponse.json({ success: true, result })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save quiz result' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get('sessionId')
    const topicId = request.nextUrl.searchParams.get('topicId')
    
    if (!sessionId) {
      return NextResponse.json({ error: 'sessionId required' }, { status: 400 })
    }
    
    const results = await db.quizResult.findMany({
      where: { 
        sessionId,
        ...(topicId ? { topicId } : {})
      },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json({ results })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch quiz results' }, { status: 500 })
  }
}
