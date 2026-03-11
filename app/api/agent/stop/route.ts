import { NextRequest, NextResponse } from "next/server";
import { stopConversationalAgent } from "@/app/lib/agoraAgent";
import { StopAgentRequest } from "@/app/types/agent";

export async function POST(request: NextRequest) {
  try {
    const body: StopAgentRequest = await request.json();

    const { agentId, appId, agoraCustomerId, agoraCustomerSecret } = body;

    if (!agentId) {
      return NextResponse.json(
        { error: "Missing required field: agentId" },
        { status: 400 }
      );
    }

    await stopConversationalAgent({
      agentId,
      appId,
      agoraCustomerId,
      agoraCustomerSecret,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error stopping agent:", error);
    return NextResponse.json(
      {
        error: "Failed to stop agent",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
