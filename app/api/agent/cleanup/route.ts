import { NextRequest, NextResponse } from "next/server";
import { stopAllAgents } from "@/app/lib/agoraAgent";

// Cleanup endpoint to stop all agents
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { 
      channel, 
      appId, 
      agoraCustomerId, 
      agoraCustomerSecret 
    } = body;
    
    const stoppedCount = await stopAllAgents({
      channel,
      appId,
      agoraCustomerId,
      agoraCustomerSecret,
    });
    
    return NextResponse.json({ 
      success: true, 
      message: `Stopped ${stoppedCount} agent${stoppedCount !== 1 ? 's' : ''}`,
      count: stoppedCount 
    });
  } catch (error) {
    console.error("Error in cleanup:", error);
    return NextResponse.json(
      {
        error: "Failed to cleanup agents",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
