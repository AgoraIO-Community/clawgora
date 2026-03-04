"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { PiMicrophoneDuotone } from "react-icons/pi";
import ApiKeyModal from "./components/ApiKeyModal";
import SystemStatusBar from "./components/SystemStatusBar";
import DebugPanel from "./components/DebugPanel";
import NotesPanel from "./components/NotesPanel";
import { agoraConfig } from "./lib/configManager";
import { useSteelSession } from "./hooks/useSteelSession";
import { useAppleNotes } from "./hooks/useAppleNotes";

// Dynamically import Agora components with no SSR
const AgoraVoiceProvider = dynamic(
  () => import("./components/AgoraVoiceProvider"),
  { ssr: false }
);

const VoiceManager = dynamic(
  () => import("./components/VoiceManager"),
  { ssr: false }
);

function HomeContent() {
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const { session, hasSession, clearSession } = useSteelSession();
  const { notes, deleteNote } = useAppleNotes();

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex flex-col items-center justify-center p-8 pixel-dots">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="pixel-text text-5xl md:text-6xl mb-4 text-[#fe532c] pixel-shadow">
            Clawgora
          </h1>
          <h1 className="pixel-text text-md md:text-md mb-4 text-[#fe532c] pixel-shadow">
            Formerly Moltgora
          </h1>
          <SystemStatusBar onOpenApiKeys={() => setIsApiKeyModalOpen(true)} />
        </div>
        
        {/* Voice Manager (includes voice controls and Steel session viewer) */}
        <VoiceManager
          steelSession={session}
          hasSession={hasSession}
          clearSession={clearSession}
        />

        {/* Notes Panel */}
        {/* <div className="mb-8">
          <NotesPanel notes={notes} onDeleteNote={deleteNote} />
        </div> */}
      </div>

      {/* Corner Decorations */}
      <div className="corner-decoration top-left"></div>
      <div className="corner-decoration bottom-left"></div>
      <div className="corner-decoration top-right"></div>
      <div className="corner-decoration bottom-right"></div>

      {/* API Key Modal */}
      <ApiKeyModal 
        isOpen={isApiKeyModalOpen} 
        onClose={() => setIsApiKeyModalOpen(false)} 
      />

      {/* Debug Panel */}
      <DebugPanel channel={agoraConfig.channel} />
    </div>
  );
}

export default function Home() {
  return (
    <AgoraVoiceProvider>
      <HomeContent />
    </AgoraVoiceProvider>
  );
}
