"use client";

import React from "react";
import { PiMicrophoneDuotone } from "react-icons/pi";
import VoiceStatus from "./VoiceStatus";
import { isAgoraConfigured } from "../lib/configManager";
import type { IAgoraRTCRemoteUser } from "agora-rtc-react";

interface VoiceCallContentProps {
  isActive: boolean;
  isConnected: boolean;
  remoteUsers: IAgoraRTCRemoteUser[];
  agentId: string | null;
  agentError: string | null;
  startCall: () => void;
  endCall: () => void;
}

export default function VoiceCallContent({
  isActive,
  isConnected,
  remoteUsers,
  agentId,
  agentError,
  startCall,
  endCall,
}: VoiceCallContentProps) {
  const handleMicClick = () => {
    if (!isAgoraConfigured()) {
      alert("Please configure Agora credentials in .env.local (see ENV_SETUP.md)");
      return;
    }

    if (isActive) {
      endCall();
    } else {
      startCall();
    }
  };

  return (
    <>
      {/* Microphone Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={handleMicClick}
          className={`mic-button ${isActive ? 'listening' : ''}`}
          aria-label="Microphone"
        >
          <PiMicrophoneDuotone className="mic-icon" />
        </button>
      </div>

      {/* Status Text */}
      <div className="text-center">
        <p className="pixel-text text-xl md:text-2xl text-[#fe532c] mb-2">
          {isActive && isConnected && agentId
            ? '[ AI AGENT ACTIVE ]' 
            : isActive && isConnected 
            ? '[ CONNECTED ]' 
            : isActive 
            ? '[ CONNECTING... ]' 
            : '[ CLICK TO JOIN ]'}
        </p>
        <p className="pixel-text text-xs text-gray-500">
          {agentError ? (
            <span className="text-red-400">⚠ {agentError}</span>
          ) : isActive && isConnected && agentId ? (
            `AI agent ready • ${remoteUsers.length} users in channel`
          ) : isActive && isConnected ? (
            'Starting AI agent...'
          ) : isActive ? (
            'Connecting to voice channel...'
          ) : (
            'Tap microphone to talk with AI assistant'
          )}
        </p>
      </div>

      {/* Voice Status */}
      <VoiceStatus isConnected={isConnected} remoteUsers={remoteUsers} />
    </>
  );
}
