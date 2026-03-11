import { StartAgentRequest, StartAgentResponse, StopAgentRequest } from "../types/agent";

export async function startAgent(
  config: StartAgentRequest
): Promise<StartAgentResponse> {
  const response = await fetch("/api/agent/start", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(config),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to start agent");
  }

  return await response.json();
}

export async function stopAgent(agentId: string): Promise<void> {
  const response = await fetch("/api/agent/stop", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ agentId } as StopAgentRequest),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to stop agent");
  }
}
