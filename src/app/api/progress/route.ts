import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get('sessionId')
    if (!sessionId) {
      return NextResponse.json({ error: 'sessionId required' }, { status: 400 })
    }
    
    const progress = await db.userProgress.findUnique({
      where: { sessionId }
    })
    
    if (!progress) {
      return NextResponse.json({ 
        currentTopic: 'intro', 
        completedTopics: [],
        quizScores: {},
        bookmarks: []
      })
    }
    
    return NextResponse.json({
      currentTopic: progress.currentTopic,
      completedTopics: JSON.parse(progress.completedTopics),
      quizScores: JSON.parse(progress.quizScores),
      bookmarks: JSON.parse(progress.bookmarks)
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, currentTopic, completedTopics, quizScores, bookmarks } = body
    
    if (!sessionId) {
      return NextResponse.json({ error: 'sessionId required' }, { status: 400 })
    }
    
    const progress = await db.userProgress.upsert({
      where: { sessionId },
      update: {
        currentTopic: currentTopic || undefined,
        completedTopics: completedTopics ? JSON.stringify(completedTopics) : undefined,
        quizScores: quizScores ? JSON.stringify(quizScores) : undefined,
        bookmarks: bookmarks ? JSON.stringify(bookmarks) : undefined,
      },
      create: {
        sessionId,
        currentTopic: currentTopic || 'intro',
        completedTopics: JSON.stringify(completedTopics || []),
        quizScores: JSON.stringify(quizScores || {}),
        bookmarks: JSON.stringify(bookmarks || []),
      }
    })
    
    return NextResponse.json({ success: true, progress })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 })
  }
}
