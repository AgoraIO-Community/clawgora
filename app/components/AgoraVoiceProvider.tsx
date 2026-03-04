"use client";

import { ReactNode, useMemo } from "react";
import AgoraRTC, { AgoraRTCProvider } from "agora-rtc-react";

interface AgoraVoiceProviderProps {
  children: ReactNode;
}

export default function AgoraVoiceProvider({ children }: AgoraVoiceProviderProps) {
  // Create Agora client once and memoize it
  const client = useMemo(() => {
    return AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
  }, []);

  return (
    <AgoraRTCProvider client={client}>
      {children}
    </AgoraRTCProvider>
  );
}
