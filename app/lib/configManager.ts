"use client";

// Configuration manager that handles runtime config with localStorage fallback to env vars
export interface RuntimeConfig {
  // Agora RTC
  agoraAppId: string;
  agoraChannel: string;
  agoraToken: string;
  
  // Agora API (for conversational AI)
  agoraCustomerId: string;
  agoraCustomerSecret: string;
  
  // ElevenLabs
  elevenLabsApiKey: string;
  elevenLabsVoiceId: string;
  
  // OpenClaw (Custom LLM)
  openClawUrl: string;
  openClawModel: string;
  openClawApiKey: string;
  
  // Deepgram
  deepgramApiKey: string;
}

const CONFIG_STORAGE_KEY = "clawgora_config";

// Get config from localStorage or environment variables
export function getConfig(): RuntimeConfig {
  // Check if we're on the client side
  if (typeof window === "undefined") {
    // Server-side: only use environment variables
    return getEnvConfig();
  }

  // Client-side: try localStorage first, then fall back to env vars
  const stored = localStorage.getItem(CONFIG_STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Merge with env vars (env vars as defaults for missing values)
      return { ...getEnvConfig(), ...parsed };
    } catch (error) {
      console.error("Failed to parse stored config:", error);
    }
  }

  return getEnvConfig();
}

// Get configuration from environment variables only
function getEnvConfig(): RuntimeConfig {
  return {
    // Client-side (NEXT_PUBLIC_ prefix) - RTC connection only
    agoraAppId: process.env.NEXT_PUBLIC_AGORA_APP_ID || "",
    agoraChannel: process.env.NEXT_PUBLIC_AGORA_CHANNEL || "clawgora-default",
    agoraToken: process.env.NEXT_PUBLIC_AGORA_TOKEN || "",
    
    // Server-side API keys - stored in localStorage for client use
    // These are NOT readable from env vars on client-side
    // If you want to use them without .env.local, enter them via the Configuration modal
    agoraCustomerId: "",
    agoraCustomerSecret: "",
    elevenLabsApiKey: "",
    elevenLabsVoiceId: "",
    openClawUrl: "",
    openClawModel: "",
    openClawApiKey: "",
    deepgramApiKey: "",
  };
}

// Save config to localStorage
export function saveConfig(config: Partial<RuntimeConfig>): void {
  if (typeof window === "undefined") return;

  const currentConfig = getConfig();
  const newConfig = { ...currentConfig, ...config };
  
  localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(newConfig));
}

// Clear stored config (useful for logout/reset)
export function clearStoredConfig(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CONFIG_STORAGE_KEY);
}

// Check if minimum required config is present for CLIENT-SIDE RTC connection
// Server-side API keys are checked separately when starting the agent
export function isConfigured(): boolean {
  const config = getConfig();
  return !!(
    config.agoraAppId &&
    config.agoraChannel &&
    config.agoraToken
  );
}

// Legacy compatibility - export the old agoraConfig format
export const agoraConfig = {
  get appId() {
    return getConfig().agoraAppId;
  },
  get channel() {
    return getConfig().agoraChannel;
  },
  get token() {
    return getConfig().agoraToken || null;
  },
};

export const isAgoraConfigured = isConfigured;
