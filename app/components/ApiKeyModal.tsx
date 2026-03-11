"use client";

import { useState, useEffect } from "react";
import { PiX } from "react-icons/pi";
import { getConfig, saveConfig, type RuntimeConfig } from "../lib/configManager";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApiKeyModal({ isOpen, onClose }: ApiKeyModalProps) {
  const [config, setConfig] = useState<RuntimeConfig>({
    agoraAppId: "",
    agoraChannel: "",
    agoraToken: "",
    agoraCustomerId: "",
    agoraCustomerSecret: "",
    elevenLabsApiKey: "",
    elevenLabsVoiceId: "",
    openClawUrl: "",
    openClawModel: "",
    openClawApiKey: "",
    deepgramApiKey: "",
  });

  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

  // Load config when modal opens
  useEffect(() => {
    if (isOpen) {
      const currentConfig = getConfig();
      setConfig(currentConfig);
    }
  }, [isOpen]);

  const handleChange = (field: keyof RuntimeConfig, value: string) => {
    setConfig((prev) => ({ ...prev, [field]: value }));
  };

  const toggleShowPassword = (field: string) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSave = () => {
    saveConfig(config);
    alert("Configuration saved! Please refresh the page for changes to take effect.");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="glassmorphic-modal max-w-2xl w-full animate-scale-in max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 sticky top-0 bg-[rgba(26,26,26,0.95)] backdrop-blur-md z-10 pb-4">
            <h2 className="pixel-text text-2xl text-[#fe532c]">
              [ CONFIGURATION ]
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-[#fe532c] transition-colors p-1"
              aria-label="Close modal"
            >
              <PiX className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-6 mb-6">
            {/* Agora RTC Section */}
            <div>
              <h3 className="pixel-text text-sm text-[#fe532c] mb-3">AGORA RTC</h3>
              <div className="space-y-3">
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    APP ID
                  </label>
                  <input
                    type="text"
                    value={config.agoraAppId}
                    onChange={(e) => handleChange("agoraAppId", e.target.value)}
                    placeholder="Enter Agora App ID"
                    className="pixel-input w-full"
                  />
                </div>
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    CHANNEL
                  </label>
                  <input
                    type="text"
                    value={config.agoraChannel}
                    onChange={(e) => handleChange("agoraChannel", e.target.value)}
                    placeholder="Enter Channel Name"
                    className="pixel-input w-full"
                  />
                </div>
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    TOKEN
                  </label>
                  <input
                    type={showPassword.agoraToken ? "text" : "password"}
                    value={config.agoraToken}
                    onChange={(e) => handleChange("agoraToken", e.target.value)}
                    placeholder="Enter RTC Token"
                    className="pixel-input w-full"
                  />
                </div>
              </div>
            </div>

            {/* Agora API Section */}
            <div>
              <h3 className="pixel-text text-sm text-[#fe532c] mb-3">AGORA API (CONVERSATIONAL AI)</h3>
              <div className="space-y-3">
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    CUSTOMER ID
                  </label>
                  <input
                    type="text"
                    value={config.agoraCustomerId}
                    onChange={(e) => handleChange("agoraCustomerId", e.target.value)}
                    placeholder="Enter Agora Customer ID"
                    className="pixel-input w-full"
                  />
                </div>
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    CUSTOMER SECRET
                  </label>
                  <input
                    type={showPassword.agoraCustomerSecret ? "text" : "password"}
                    value={config.agoraCustomerSecret}
                    onChange={(e) => handleChange("agoraCustomerSecret", e.target.value)}
                    placeholder="Enter Agora Customer Secret"
                    className="pixel-input w-full"
                  />
                </div>
              </div>
            </div>

            {/* OpenClaw Section */}
            <div>
              <h3 className="pixel-text text-sm text-[#fe532c] mb-3">OPENCLAW (CUSTOM LLM)</h3>
              <div className="space-y-3">
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    LLM URL
                  </label>
                  <input
                    type="text"
                    value={config.openClawUrl}
                    onChange={(e) => handleChange("openClawUrl", e.target.value)}
                    placeholder="e.g., http://localhost:11434/v1/chat/completions"
                    className="pixel-input w-full"
                  />
                </div>
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    MODEL NAME
                  </label>
                  <input
                    type="text"
                    value={config.openClawModel}
                    onChange={(e) => handleChange("openClawModel", e.target.value)}
                    placeholder="e.g., llama3.2"
                    className="pixel-input w-full"
                  />
                </div>
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    API KEY (optional)
                  </label>
                  <input
                    type={showPassword.openClawApiKey ? "text" : "password"}
                    value={config.openClawApiKey}
                    onChange={(e) => handleChange("openClawApiKey", e.target.value)}
                    placeholder="Enter API Key if required"
                    className="pixel-input w-full"
                  />
                </div>
              </div>
            </div>

            {/* ElevenLabs Section */}
            <div>
              <h3 className="pixel-text text-sm text-[#fe532c] mb-3">ELEVENLABS (TTS)</h3>
              <div className="space-y-3">
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    API KEY
                  </label>
                  <input
                    type={showPassword.elevenLabsApiKey ? "text" : "password"}
                    value={config.elevenLabsApiKey}
                    onChange={(e) => handleChange("elevenLabsApiKey", e.target.value)}
                    placeholder="Enter ElevenLabs API Key"
                    className="pixel-input w-full"
                  />
                </div>
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    VOICE ID
                  </label>
                  <input
                    type="text"
                    value={config.elevenLabsVoiceId}
                    onChange={(e) => handleChange("elevenLabsVoiceId", e.target.value)}
                    placeholder="Enter Voice ID"
                    className="pixel-input w-full"
                  />
                </div>
              </div>
            </div>

            {/* Deepgram Section */}
            <div>
              <h3 className="pixel-text text-sm text-[#fe532c] mb-3">DEEPGRAM (ASR)</h3>
              <div className="space-y-3">
                <div className="api-key-field">
                  <label className="pixel-text text-xs text-gray-400 mb-2 block">
                    API KEY
                  </label>
                  <input
                    type={showPassword.deepgramApiKey ? "text" : "password"}
                    value={config.deepgramApiKey}
                    onChange={(e) => handleChange("deepgramApiKey", e.target.value)}
                    placeholder="Enter Deepgram API Key"
                    className="pixel-input w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 justify-end sticky bottom-0 bg-[rgba(26,26,26,0.95)] backdrop-blur-md pt-4">
            <button
              onClick={onClose}
              className="pixel-button-secondary"
            >
              CANCEL
            </button>
            <button
              onClick={handleSave}
              className="pixel-button-primary"
            >
              SAVE CONFIG
            </button>
          </div>
        </div>
      </div>
    </>
  );
}