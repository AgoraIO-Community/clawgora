"use client";

import { RemoteUser } from "agora-rtc-react";
import type { IAgoraRTCRemoteUser } from "agora-rtc-react";

interface VoiceStatusProps {
  isConnected: boolean;
  remoteUsers: IAgoraRTCRemoteUser[];
}

export default function VoiceStatus({ isConnected, remoteUsers }: VoiceStatusProps) {
  if (!isConnected) return null;

  return (
    <div className="mt-4">
      {/* Hidden remote user components - they handle audio playback */}
      {remoteUsers.map((user) => (
        <div key={user.uid} style={{ display: "none" }}>
          <RemoteUser user={user} />
        </div>
      ))}

      {/* Visual indicator */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 pixel-border px-4 py-2 bg-[#0f0f0f]">
          <div className="w-2 h-2 bg-[#00ff00] rounded-full" />
          <p className="pixel-text text-xs text-gray-300">
            {remoteUsers.length === 0 
              ? "WAITING FOR OTHERS..." 
              : `${remoteUsers.length} USER${remoteUsers.length > 1 ? "S" : ""} CONNECTED`
            }
          </p>
        </div>
      </div>
    </div>
  );
}
