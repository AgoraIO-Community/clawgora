export interface AgentConfig {
  channel: string;
  token: string;
  agentRtcUid?: string;
  remoteRtcUids?: string[];
  systemMessage?: string;
  greetingMessage?: string;
  failureMessage?: string;
}

export interface StartAgentRequest {
  channel: string;
  token: string;
  userUid: string;
  systemMessage?: string;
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

export interface StartAgentResponse {
  agent_id: string;
  create_ts: number;
  status: string;
}

export interface StopAgentRequest {
  agentId: string;
  // Optional runtime config (overrides env vars)
  appId?: string;
  agoraCustomerId?: string;
  agoraCustomerSecret?: string;
}

export interface AgentError {
  error: string;
  message: string;
}
