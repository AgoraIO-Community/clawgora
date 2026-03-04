import { StartAgentResponse } from "../types/agent";

// Helper to create base64 credentials for Agora API
function getAuthHeader(customerId?: string, customerSecret?: string): string {
  const id = customerId || process.env.AGORA_CUSTOMER_ID;
  const secret = customerSecret || process.env.AGORA_CUSTOMER_SECRET;
  
  if (!id || !secret) {
    throw new Error(
      "Missing Agora credentials. Please set AGORA_CUSTOMER_ID and AGORA_CUSTOMER_SECRET in .env.local or provide them in the configuration modal."
    );
  }
  
  const credentials = Buffer.from(`${id}:${secret}`).toString("base64");
  return `Basic ${credentials}`;
}

export interface AgentJoinConfig {
  channel: string;
  token: string;
  userUid: string;
  systemMessage?: string;
  greetingMessage?: string;
  // Optional runtime config (overrides env vars)
  appId?: string;
  agoraCustomerId?: string;
  agoraCustomerSecret?: string;
  customLlmUrl?: string;
  customLlmModel?: string;
  customLlmApiKey?: string;
  deepgramApiKey?: string;
  elevenLabsApiKey?: string;
  elevenLabsVoiceId?: string;
}

export async function startConversationalAgent(
  config: AgentJoinConfig
): Promise<StartAgentResponse> {
  // Use runtime config or fall back to env vars
  const appId = config.appId || process.env.NEXT_PUBLIC_AGORA_APP_ID;
  const customLlmUrl = config.customLlmUrl || process.env.CUSTOM_LLM_URL;
  const customLlmModel = config.customLlmModel || process.env.CUSTOM_LLM_MODEL;
  const customLlmApiKey = config.customLlmApiKey || process.env.CUSTOM_LLM_API_KEY;
  const deepgramApiKey = config.deepgramApiKey || process.env.DEEPGRAM_API_KEY;
  const elevenLabsApiKey = config.elevenLabsApiKey || process.env.ELEVENLABS_API_KEY;
  const elevenLabsVoiceId = config.elevenLabsVoiceId || process.env.ELEVENLABS_VOICE_ID;
  
  if (!appId) {
    throw new Error("Agora App ID is not configured");
  }

  // Validate all required configuration
  const missingKeys = [];
  
  if (!customLlmUrl) missingKeys.push("CUSTOM_LLM_URL");
  if (!deepgramApiKey) missingKeys.push("DEEPGRAM_API_KEY");
  if (!elevenLabsApiKey) missingKeys.push("ELEVENLABS_API_KEY");
  
  if (missingKeys.length > 0) {
    throw new Error(
      `Missing required configuration: ${missingKeys.join(", ")}. Please check your .env.local file or add them via the Configuration modal.`
    );
  }

  const url = `https://api.agora.io/api/conversational-ai-agent/v2/projects/${appId}/join`;

  // Convert userUid to string (API expects strings even when enable_string_uid is false)
  const userUidStr = String(config.userUid);
  
  const requestBody = {
    name: `agent_${Date.now()}`,
    properties: {
      channel: config.channel,
      token: config.token,
      agent_rtc_uid: "0", // String "0" means random UID
      remote_rtc_uids: [userUidStr], // Array of strings
      enable_string_uid: false, // false = UIDs are integers, but still passed as strings in JSON
      idle_timeout: 60, // 1 minute - agent will auto-stop if user leaves
      llm: {
        url: customLlmUrl,
        api_key: customLlmApiKey || "",
        vendor: "custom", // Enables turn_id and timestamp in requests
        system_messages: [
          {
            role: "system",
            content: config.systemMessage || "You are a helpful AI assistant. Keep responses concise and conversational.",
          },
        ],
        greeting_message: config.greetingMessage || "I'm Clawgora, an OpenClaw agent powered by Agora's voice ai.",
        failure_message: "I apologize, I'm having trouble processing that. Could you try again?",
        max_history: 20,
        params: {
          model: customLlmModel || "default",
          temperature: 0.7,
        },
      },
      asr: {
        vendor: "deepgram",
        language: "en-US",
        params: {
          api_key: deepgramApiKey,
          model: "nova-2",
        },
      },
      tts: {
        vendor: "elevenlabs",
        params: {
          key: elevenLabsApiKey, // Note: "key" not "api_key" for ElevenLabs
          voice_id: elevenLabsVoiceId || "cjVigY5qzO86Huf0OWal",
          model_id: "eleven_flash_v2_5", // Recommended for speed
          sample_rate: 24000,
        },
      },
    },
  };

  console.log("Agent request config:", {
    channel: config.channel,
    userUid: config.userUid,
    userUidStr: userUidStr,
    agent_rtc_uid: "0",
    remote_rtc_uids: [userUidStr],
    enable_string_uid: false,
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: getAuthHeader(config.agoraCustomerId, config.agoraCustomerSecret),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Agora API Error Response:", errorText);
    console.error("Request was:", JSON.stringify(requestBody, null, 2));
    throw new Error(`Failed to start agent: ${response.status} - ${errorText}`);
  }

  const result = await response.json();
  console.log("Agent started successfully:", result);
  return result;
}

export interface AgentStopConfig {
  agentId: string;
  appId?: string;
  agoraCustomerId?: string;
  agoraCustomerSecret?: string;
}

export async function stopConversationalAgent(config: AgentStopConfig): Promise<void> {
  const appId = config.appId || process.env.NEXT_PUBLIC_AGORA_APP_ID;
  
  if (!appId) {
    throw new Error("Agora App ID is not configured");
  }

  const url = `https://api.agora.io/api/conversational-ai-agent/v2/projects/${appId}/agents/${config.agentId}/leave`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: getAuthHeader(config.agoraCustomerId, config.agoraCustomerSecret),
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    // Ignore "already shutting down" error since agent is stopping anyway
    if (response.status === 400 && errorText.includes("already in the process of shutting down")) {
      console.log("Agent already shutting down, ignoring error");
      return;
    }
    throw new Error(`Failed to stop agent: ${response.status} - ${errorText}`);
  }
}

export interface AgentListConfig {
  channel?: string;
  state?: string;
  appId?: string;
  agoraCustomerId?: string;
  agoraCustomerSecret?: string;
}

// List agents (optionally filter by channel)
export async function listAgents(config: AgentListConfig = {}) {
  const appId = config.appId || process.env.NEXT_PUBLIC_AGORA_APP_ID;
  
  if (!appId) {
    throw new Error("Agora App ID is not configured");
  }

  const params = new URLSearchParams();
  if (config.channel) params.append("channel", config.channel);
  if (config.state) params.append("state", config.state);
  params.append("limit", "100"); // Get up to 100 agents

  const url = `https://api.agora.io/api/conversational-ai-agent/v2/projects/${appId}/agents?${params}`;

  const response = await fetch(url, {
    headers: {
      Authorization: getAuthHeader(config.agoraCustomerId, config.agoraCustomerSecret),
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to list agents: ${response.status} - ${errorText}`);
  }

  return await response.json();
}

// Helper to stop all agents (optionally filter by channel)
export async function stopAllAgents(config: AgentListConfig = {}): Promise<number> {
  const appId = config.appId || process.env.NEXT_PUBLIC_AGORA_APP_ID;
  
  if (!appId) {
    throw new Error("Agora App ID is not configured");
  }

  try {
    // List all agents
    const result = await listAgents({ ...config, state: "RUNNING" });
    console.log("Found agents:", result);

    let stoppedCount = 0;

    // Stop each agent
    if (result.data?.list && Array.isArray(result.data.list)) {
      for (const agent of result.data.list) {
        if (agent.agent_id) {
          try {
            await stopConversationalAgent({
              agentId: agent.agent_id,
              appId: config.appId,
              agoraCustomerId: config.agoraCustomerId,
              agoraCustomerSecret: config.agoraCustomerSecret,
            });
            console.log("Stopped agent:", agent.agent_id);
            stoppedCount++;
          } catch (error) {
            console.error("Error stopping agent:", agent.agent_id, error);
          }
        }
      }
    }

    return stoppedCount;
  } catch (error) {
    console.error("Error in stopAllAgents:", error);
    throw error;
  }
}
