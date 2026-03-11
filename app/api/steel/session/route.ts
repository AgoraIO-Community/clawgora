import { NextRequest, NextResponse } from 'next/server';

interface SteelSessionPayload {
  type: "steel_session_started";
  sessionId: string;
  status: string;
  debugUrl: string;
  interactiveUrl: string;
  viewerUrl: string;
  embedUrl: string;
  timestamp: string;
}

// In-memory store for the latest session
// In production, you'd use Redis, database, or WebSocket
let latestSession: SteelSessionPayload | null = null;

export async function POST(request: NextRequest) {
  try {
    const payload: SteelSessionPayload = await request.json();
    
    console.log('🤖 Steel session started:', {
      sessionId: payload.sessionId,
      status: payload.status,
      debugUrl: payload.debugUrl,
      interactiveUrl: payload.interactiveUrl,
      viewerUrl: payload.viewerUrl,
      embedUrl: payload.embedUrl,
      timestamp: payload.timestamp
    });
    
    // Store the latest session
    latestSession = payload;
    
    return NextResponse.json({ 
      success: true, 
      message: 'Session received' 
    });
  } catch (error) {
    console.error('❌ Error handling Steel session:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process session' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    session: latestSession,
    hasSession: latestSession !== null
  });
}
