import { useState, useCallback, useEffect } from "react";
import {
  useJoin,
  useLocalMicrophoneTrack,
  usePublish,
  useRemoteUsers,
  useIsConnected,
  useRTCClient,
} from "agora-rtc-react";
import { startAgent, stopAgent } from "../services/agentService";
import { getConfig } from "../lib/configManager";

async function stopAllAgentsInChannel(channel: string): Promise<void> {
  try {
    // Get runtime config
    const runtimeConfig = getConfig();
    
    const response = await fetch("/api/agent/cleanup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        channel,
        appId: runtimeConfig.agoraAppId,
        agoraCustomerId: runtimeConfig.agoraCustomerId,
        agoraCustomerSecret: runtimeConfig.agoraCustomerSecret,
      }),
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log("Cleanup result:", data.message);
    }
  } catch (error) {
    console.error("Failed to cleanup agents:", error);
  }
}

interface AgoraConfig {
  appId: string;
  channel: string;
  token: string | null;
}

export function useAgoraVoice(config: AgoraConfig) {
  const [isActive, setIsActive] = useState(false);
  const [micEnabled, setMicEnabled] = useState(true);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [agentError, setAgentError] = useState<string | null>(null);

  const client = useRTCClient();

  // Get microphone track
  const { localMicrophoneTrack } = useLocalMicrophoneTrack(micEnabled);

  // Join the channel with a fixed UID
  useJoin(
    {
      appid: config.appId,
      channel: config.channel,
      token: config.token,
      uid: 1002, // Fixed UID - generate your token with this UID
    },
    isActive
  );

  // Publish local track
  usePublish([localMicrophoneTrack]);

  // Get remote users
  const remoteUsers = useRemoteUsers();
  const isConnected = useIsConnected();

  // Start voice call
  const startCall = useCallback(() => {
    setIsActive(true);
    setMicEnabled(true);
    setAgentError(null);
  }, []);

  // Start AI agent once connected
  useEffect(() => {
    if (isConnected && isActive && !agentId && !agentError) {
      const startAIAgent = async () => {
        try {
          // Get user's UID
          const userUid = client.uid?.toString();
          
          if (!userUid || userUid === "0") {
            throw new Error("Invalid user UID. Please try reconnecting.");
          }

          console.log("Starting AI agent for user UID:", userUid);

          // Get runtime config
          const runtimeConfig = getConfig();

          // Start the AI agent with runtime config
          const response = await startAgent({
            channel: config.channel,
            token: config.token || "",
            userUid,
            systemMessage: "You are MOLTGORA, a helpful AI assistant with a friendly personality. Keep responses concise and conversational.",
            // Pass runtime config to override env vars
            appId: runtimeConfig.agoraAppId,
            agoraCustomerId: runtimeConfig.agoraCustomerId,
            agoraCustomerSecret: runtimeConfig.agoraCustomerSecret,
            customLlmUrl: runtimeConfig.openClawUrl,
            customLlmModel: runtimeConfig.openClawModel,
            customLlmApiKey: runtimeConfig.openClawApiKey,
            deepgramApiKey: runtimeConfig.deepgramApiKey,
            elevenLabsApiKey: runtimeConfig.elevenLabsApiKey,
            elevenLabsVoiceId: runtimeConfig.elevenLabsVoiceId,
          });

          setAgentId(response.agent_id);
          console.log("AI Agent started successfully:", response.agent_id);
        } catch (error) {
          console.error("Failed to start AI agent:", error);
          setAgentError(error instanceof Error ? error.message : "Failed to start AI agent");
        }
      };

      startAIAgent();
    }
  }, [isConnected, isActive, agentId, agentError, config.channel, config.token, client]);

  // End voice call and stop all AI agents in channel
  const endCall = useCallback(async () => {
    console.log("Ending call and cleaning up all agents...");
    
    setIsActive(false);
    setMicEnabled(false);
    
    // Stop all agents in the channel (including ours)
    try {
      await stopAllAgentsInChannel(config.channel);
      console.log("All agents in channel stopped");
    } catch (error) {
      console.error("Failed to cleanup all agents:", error);
    }
    
    // Clear local state
    setAgentId(null);
    setAgentError(null);
  }, [config.channel]);

  // Toggle microphone
  const toggleMic = useCallback(() => {
    setMicEnabled((prev) => !prev);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (agentId) {
        stopAgent(agentId).catch(console.error);
      }
    };
  }, [agentId]);

  return {
    isActive,
    isConnected,
    micEnabled,
    localMicrophoneTrack,
    remoteUsers,
    agentId,
    agentError,
    startCall,
    endCall,
    toggleMic,
  };
}
