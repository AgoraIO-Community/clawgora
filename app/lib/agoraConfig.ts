// Agora configuration
// Add these to your .env.local file (see ENV_SETUP.md)
export const agoraConfig = {
  appId: process.env.NEXT_PUBLIC_AGORA_APP_ID || "",
  channel: process.env.NEXT_PUBLIC_AGORA_CHANNEL || "clawgora-default",
  token: process.env.NEXT_PUBLIC_AGORA_TOKEN || null,
};

// Helper to check if Agora is configured
export const isAgoraConfigured = () => {
  return !!agoraConfig.appId;
};
