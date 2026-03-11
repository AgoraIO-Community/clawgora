"use client";

import React from 'react';
import { FiMic, FiMicOff } from 'react-icons/fi';

interface SteelSessionViewerProps {
  interactiveUrl: string;
  sessionId: string;
  onClose: () => void;
  onToggleMic: () => void;
  micEnabled: boolean;
  isVoiceActive: boolean;
}

export default function SteelSessionViewer({ 
  interactiveUrl,
  sessionId,
  onClose,
  onToggleMic,
  micEnabled,
  isVoiceActive
}: SteelSessionViewerProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-6xl h-[90vh] flex flex-col pixel-container">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#fe532c]/30">
          <div>
            <h2 className="pixel-text text-xl text-[#fe532c] mb-1">
              🤖 STEEL BROWSER SESSION
            </h2>
            <p className="pixel-text text-xs text-gray-400">
              Session: {sessionId.slice(-8)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isVoiceActive && (
              <button
                onClick={onToggleMic}
                className={`flex items-center gap-2 px-3 py-2 rounded transition-all ${
                  micEnabled
                    ? 'bg-[#fe532c]/20 border border-[#fe532c]/40 text-[#fe532c] hover:bg-[#fe532c]/30'
                    : 'bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30'
                }`}
                aria-label={micEnabled ? 'Mute microphone' : 'Unmute microphone'}
              >
                {micEnabled ? (
                  <>
                    <FiMic className="w-4 h-4" />
                    <span className="pixel-text text-xs">MIC ON</span>
                  </>
                ) : (
                  <>
                    <FiMicOff className="w-4 h-4" />
                    <span className="pixel-text text-xs">MIC OFF</span>
                  </>
                )}
              </button>
            )}
            <button
              onClick={onClose}
              className="pixel-button-outlined"
              aria-label="Close"
            >
              ✕ CLOSE
            </button>
          </div>
        </div>

        {/* Status Banner */}
        <div className="mb-3 p-3 bg-[#fe532c]/10 border border-[#fe532c]/30">
          <p className="pixel-text text-xs text-[#fe532c] text-center mb-2">
            👆 CLICK INSIDE TO TAKE CONTROL • INTERACT WITH THE BROWSER
          </p>
          <p className="pixel-text text-[10px] text-gray-500 text-center break-all">
            URL: {interactiveUrl}
          </p>
        </div>

        {/* Iframe */}
        <div className="flex-1 bg-black border-2 border-[#2a2a2a] overflow-hidden">
          <iframe
            src={interactiveUrl}
            className="w-full h-full"
            title="Steel Browser Session"
            allow="clipboard-read; clipboard-write"
          />
        </div>
      </div>
    </div>
  );
}
