"use client";

import { useState } from "react";
import { PiX, PiBug } from "react-icons/pi";
import { getConfig } from "../lib/configManager";

interface Agent {
  agent_id: string;
  status: string;
  start_ts: number;
}

interface DebugPanelProps {
  channel: string;
}

export default function DebugPanel({ channel }: DebugPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchAgents = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const response = await fetch(`/api/agent/list?channel=${channel}`);
      if (!response.ok) {
        throw new Error("Failed to fetch agents");
      }
      const data = await response.json();
      setAgents(data.data?.list || []);
      setMessage(`Found ${data.data?.count || 0} agents`);
    } catch (error) {
      console.error("Error fetching agents:", error);
      setMessage("Error fetching agents");
    } finally {
      setLoading(false);
    }
  };

  const stopAgent = async (agentId: string) => {
    setLoading(true);
    setMessage(null);
    try {
      const runtimeConfig = getConfig();
      const response = await fetch("/api/agent/stop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          agentId,
          appId: runtimeConfig.agoraAppId,
          agoraCustomerId: runtimeConfig.agoraCustomerId,
          agoraCustomerSecret: runtimeConfig.agoraCustomerSecret,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to stop agent");
      }
      setMessage(`Stopped agent ${agentId}`);
      // Refresh the list
      await fetchAgents();
    } catch (error) {
      console.error("Error stopping agent:", error);
      setMessage("Error stopping agent");
    } finally {
      setLoading(false);
    }
  };

  const stopAllAgents = async () => {
    if (!confirm("Stop all agents in this channel?")) return;
    
    setLoading(true);
    setMessage(null);
    try {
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
      if (!response.ok) {
        throw new Error("Failed to stop agents");
      }
      const data = await response.json();
      setMessage(data.message || "All agents stopped");
      // Refresh the list
      await fetchAgents();
    } catch (error) {
      console.error("Error stopping agents:", error);
      setMessage("Error stopping agents");
    } finally {
      setLoading(false);
    }
  };

  const formatTimestamp = (ts: number) => {
    return new Date(ts * 1000).toLocaleString();
  };

  return (
    <>
      {/* Debug Button */}
      <button
        onClick={() => {
          setIsOpen(true);
          fetchAgents();
        }}
        className="fixed bottom-4 right-4 z-30 p-3 bg-[#fe532c] hover:bg-[#cb4223] text-[#1a1a1a] rounded-full shadow-lg transition-colors"
        aria-label="Debug Panel"
      >
        <PiBug className="w-6 h-6" />
      </button>

      {/* Debug Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="glassmorphic-modal max-w-2xl w-full animate-scale-in max-h-[80vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="pixel-text text-xl text-[#fe532c]">
                  [ DEBUG: AGENT MANAGER ]
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-[#fe532c] transition-colors p-1"
                  aria-label="Close"
                >
                  <PiX className="w-6 h-6" />
                </button>
              </div>

              {/* Info */}
              <div className="mb-4 pixel-border px-4 py-2 bg-[#0f0f0f]">
                <p className="pixel-text text-xs text-gray-400">
                  Channel: <span className="text-[#00ff00]">{channel}</span>
                </p>
              </div>

              {/* Message */}
              {message && (
                <div className="mb-4 px-4 py-2 bg-[#2a2a2a] pixel-border">
                  <p className="pixel-text text-xs text-gray-300">{message}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={fetchAgents}
                  disabled={loading}
                  className="pixel-button-outlined flex-1"
                >
                  {loading ? "LOADING..." : "REFRESH"}
                </button>
                <button
                  onClick={stopAllAgents}
                  disabled={loading || agents.length === 0}
                  className="pixel-button-secondary"
                >
                  STOP ALL
                </button>
              </div>

              {/* Agent List */}
              <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2">
                {agents.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="pixel-text text-sm text-gray-500">
                      No agents found
                    </p>
                  </div>
                ) : (
                  agents.map((agent) => (
                    <div
                      key={agent.agent_id}
                      className="pixel-border p-3 bg-[#0f0f0f] space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="pixel-text text-xs text-gray-400 mb-1">
                            ID
                          </p>
                          <p className="pixel-text text-xs text-gray-300 font-mono break-all">
                            {agent.agent_id}
                          </p>
                        </div>
                        <button
                          onClick={() => stopAgent(agent.agent_id)}
                          disabled={loading}
                          className="pixel-text text-xs px-3 py-1 bg-[#fe532c] hover:bg-[#cb4223] text-[#1a1a1a] transition-colors"
                        >
                          STOP
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="pixel-text text-xs text-gray-400">Status</p>
                          <p className={`pixel-text text-xs ${
                            agent.status === "RUNNING" ? "text-[#00ff00]" : "text-gray-300"
                          }`}>
                            {agent.status}
                          </p>
                        </div>
                        <div>
                          <p className="pixel-text text-xs text-gray-400">Started</p>
                          <p className="pixel-text text-xs text-gray-300">
                            {formatTimestamp(agent.start_ts)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
