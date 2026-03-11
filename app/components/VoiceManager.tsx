"use client";

import React from "react";
import VoiceCallContent from "./VoiceCallContent";
import SteelSessionViewer from "./SteelSessionViewer";
import { useAgoraVoice } from "../hooks/useAgoraVoice";
import { agoraConfig } from "../lib/configManager";

interface VoiceManagerProps {
  steelSession: any;
  hasSession: boolean;
  clearSession: () => void;
}

export default function VoiceManager({
  steelSession,
  hasSession,
  clearSession,
}: VoiceManagerProps) {
  const {
    toggleMic,
    micEnabled,
    isActive,
    isConnected,
    remoteUsers,
    agentId,
    agentError,
    startCall,
    endCall,
  } = useAgoraVoice(agoraConfig);

  return (
    <>
      {/* Main Voice Container */}
      <div className="pixel-container mb-8">
        <VoiceCallContent
          isActive={isActive}
          isConnected={isConnected}
          remoteUsers={remoteUsers}
          agentId={agentId}
          agentError={agentError}
          startCall={startCall}
          endCall={endCall}
        />
      </div>

      {/* Steel Session Viewer */}
      {hasSession && steelSession && (
        <SteelSessionViewer
          interactiveUrl={steelSession.interactiveUrl}
          sessionId={steelSession.sessionId}
          onClose={clearSession}
          onToggleMic={toggleMic}
          micEnabled={micEnabled}
          isVoiceActive={isActive}
        />
      )}
    </>
  );
}
