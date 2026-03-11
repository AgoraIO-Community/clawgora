"use client";

import { useState, useEffect, useRef } from 'react';

interface SteelSession {
  sessionId: string;
  status: string;
  interactiveUrl: string;
  debugUrl: string;
  timestamp: string;
}

export function useSteelSession() {
  const [session, setSession] = useState<SteelSession | null>(null);
  const [isPolling, setIsPolling] = useState(true);
  const dismissedSessionsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!isPolling) return;

    const pollSession = async () => {
      try {
        const response = await fetch('/api/steel/session');
        const data = await response.json();
        
        if (data.hasSession && data.session) {
          const sessionId = data.session.sessionId;
          
          // Only show session if it hasn't been dismissed
          if (!dismissedSessionsRef.current.has(sessionId)) {
            setSession(data.session);
          }
        }
      } catch (error) {
        console.error('Error polling Steel session:', error);
      }
    };

    // Poll every 2 seconds
    const interval = setInterval(pollSession, 2000);
    
    // Initial poll
    pollSession();

    return () => clearInterval(interval);
  }, [isPolling]);

  const clearSession = () => {
    if (session) {
      // Add to dismissed list so it doesn't reappear
      dismissedSessionsRef.current.add(session.sessionId);
    }
    setSession(null);
  };

  const pausePolling = () => setIsPolling(false);
  const resumePolling = () => setIsPolling(true);

  return {
    session,
    hasSession: session !== null,
    clearSession,
    pausePolling,
    resumePolling
  };
}
