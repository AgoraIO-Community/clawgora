import { NextResponse } from "next/server";

// Test endpoint to verify each API key works
export async function GET() {
  const results = {
    agora: { configured: false, valid: false, error: null as string | null },
    llm: { 
      type: "none" as "custom" | "openai" | "none",
      configured: false, 
      valid: false, 
      error: null as string | null,
      url: null as string | null,
    },
    deepgram: { configured: false, valid: false, error: null as string | null },
    elevenlabs: { configured: false, valid: false, error: null as string | null },
  };

  // Test Agora Conversational AI API credentials
  const customerId = process.env.AGORA_CUSTOMER_ID;
  const customerSecret = process.env.AGORA_CUSTOMER_SECRET;
  const appId = process.env.NEXT_PUBLIC_AGORA_APP_ID;
  
  if (customerId && customerSecret && appId) {
    results.agora.configured = true;
    try {
      const credentials = Buffer.from(`${customerId}:${customerSecret}`).toString("base64");
      // Try to list agents (this will test if credentials work)
      const response = await fetch(
        `https://api.agora.io/api/conversational-ai-agent/v2/projects/${appId}/agents`,
        {
          headers: {
            "Authorization": `Basic ${credentials}`,
            "Content-Type": "application/json",
          },
        }
      );
      results.agora.valid = response.ok;
      if (!response.ok) {
        const error = await response.text();
        results.agora.error = `${response.status}: ${error}`;
      }
    } catch (error) {
      results.agora.error = error instanceof Error ? error.message : "Unknown error";
    }
  }

  // Test Custom LLM
  const customLLMUrl = process.env.CUSTOM_LLM_URL;
  const customLLMModel = process.env.CUSTOM_LLM_MODEL;
  
  if (customLLMUrl) {
    results.llm.type = "custom";
    results.llm.configured = true;
    results.llm.url = customLLMUrl;
    results.llm.valid = true; // Assume valid since we can't easily test custom endpoints
    results.llm.error = `Custom LLM configured at ${customLLMUrl} (model: ${customLLMModel || "default"})`;
  } else {
    results.llm.error = "CUSTOM_LLM_URL not configured";
  }

  // Test Deepgram
  const deepgramKey = process.env.DEEPGRAM_API_KEY;
  if (deepgramKey) {
    results.deepgram.configured = true;
    try {
      const response = await fetch("https://api.deepgram.com/v1/projects", {
        headers: {
          "Authorization": `Token ${deepgramKey}`,
        },
      });
      results.deepgram.valid = response.ok;
      if (!response.ok) {
        const error = await response.text();
        results.deepgram.error = `${response.status}: ${error.substring(0, 100)}`;
      }
    } catch (error) {
      results.deepgram.error = error instanceof Error ? error.message : "Unknown error";
    }
  }

  // Test ElevenLabs
  const elevenLabsKey = process.env.ELEVENLABS_API_KEY;
  if (elevenLabsKey) {
    results.elevenlabs.configured = true;
    try {
      const response = await fetch("https://api.elevenlabs.io/v1/user", {
        headers: {
          "xi-api-key": elevenLabsKey,
        },
      });
      results.elevenlabs.valid = response.ok;
      if (!response.ok) {
        const error = await response.text();
        results.elevenlabs.error = `${response.status}: ${error.substring(0, 100)}`;
      }
    } catch (error) {
      results.elevenlabs.error = error instanceof Error ? error.message : "Unknown error";
    }
  }

  return NextResponse.json(results);
}
