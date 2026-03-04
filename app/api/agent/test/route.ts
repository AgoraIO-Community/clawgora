import { NextResponse } from "next/server";

// Test endpoint to verify environment variables are loaded
export async function GET() {
  const config = {
    hasAppId: !!process.env.NEXT_PUBLIC_AGORA_APP_ID,
    hasCustomerId: !!process.env.AGORA_CUSTOMER_ID,
    hasCustomerSecret: !!process.env.AGORA_CUSTOMER_SECRET,
    hasOpenAI: !!process.env.OPENAI_API_KEY,
    hasDeepgram: !!process.env.DEEPGRAM_API_KEY,
    hasElevenLabs: !!process.env.ELEVENLABS_API_KEY,
    
    // Show first few chars for debugging (never show full keys!)
    appIdPrefix: process.env.NEXT_PUBLIC_AGORA_APP_ID?.substring(0, 5) || "missing",
    customerIdPrefix: process.env.AGORA_CUSTOMER_ID?.substring(0, 5) || "missing",
  };

  const missingKeys = Object.entries(config)
    .filter(([key, value]) => key.startsWith("has") && value === false)
    .map(([key]) => key.replace("has", ""));

  return NextResponse.json({
    config,
    allConfigured: missingKeys.length === 0,
    missingKeys,
    message: missingKeys.length === 0 
      ? "All environment variables are configured!" 
      : `Missing: ${missingKeys.join(", ")}`,
  });
}
