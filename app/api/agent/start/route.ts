import { NextRequest, NextResponse } from "next/server";
import { startConversationalAgent } from "@/app/lib/agoraAgent";
import { StartAgentRequest } from "@/app/types/agent";

export async function POST(request: NextRequest) {
  try {
    const body: StartAgentRequest = await request.json();

    const { 
      channel, 
      token, 
      userUid, 
      systemMessage,
      // Runtime config
      appId,
      agoraCustomerId,
      agoraCustomerSecret,
      customLlmUrl,
      customLlmModel,
      customLlmApiKey,
      deepgramApiKey,
      elevenLabsApiKey,
      elevenLabsVoiceId,
    } = body;

    if (!channel || !token || !userUid) {
      return NextResponse.json(
        { error: "Missing required fields: channel, token, or userUid" },
        { status: 400 }
      );
    }

    // Validate UID
    if (userUid === "0") {
      return NextResponse.json(
        { error: "Invalid user UID. User must be connected to channel first." },
        { status: 400 }
      );
    }

    // Log for debugging (remove in production)
    console.log("Starting agent for channel:", channel, "userUid:", userUid, "typeof:", typeof userUid);

    const response = await startConversationalAgent({
      channel,
      token,
      userUid,
      systemMessage,
      greetingMessage: "Hello this is Clawgora, how can I help?",
      // Pass runtime config
      appId,
      agoraCustomerId,
      agoraCustomerSecret,
      customLlmUrl,
      customLlmModel,
      customLlmApiKey,
      deepgramApiKey,
      elevenLabsApiKey,
      elevenLabsVoiceId,
    });

    console.log("Agent started successfully:", response.agent_id);

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error starting agent:", error);
    
    // Return more specific error information
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    const statusCode = errorMessage.includes("credentials") || errorMessage.includes("API key") ? 401 : 500;
    
    return NextResponse.json(
      {
        error: "Failed to start agent",
        message: errorMessage,
      },
      { status: statusCode }
    );
  }
}
