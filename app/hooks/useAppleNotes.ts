"use client";

import { useState, useEffect } from 'react';

interface AppleNote {
  id: string;
  title: string;
  content: string;
  folder: string;
  timestamp: string;
}

export function useAppleNotes() {
  const [notes, setNotes] = useState<AppleNote[]>([]);
  const [isPolling, setIsPolling] = useState(true);

  useEffect(() => {
    if (!isPolling) return;

    const pollNotes = async () => {
      try {
        const response = await fetch('/api/apple-notes/note');
        const data = await response.json();
        
        if (data.notes) {
          setNotes(data.notes);
        }
      } catch (error) {
        console.error('Error polling Apple Notes:', error);
      }
    };

    // Poll every 2 seconds
    const interval = setInterval(pollNotes, 2000);
    
    // Initial poll
    pollNotes();

    return () => clearInterval(interval);
  }, [isPolling]);

  const deleteNote = async (noteId: string) => {
    try {
      const response = await fetch(`/api/apple-notes/note?id=${noteId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setNotes(notes.filter(note => note.id !== noteId));
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const clearAllNotes = async () => {
    try {
      const response = await fetch('/api/apple-notes/note', {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setNotes([]);
      }
    } catch (error) {
      console.error('Error clearing notes:', error);
    }
  };

  const pausePolling = () => setIsPolling(false);
  const resumePolling = () => setIsPolling(true);

  return {
    notes,
    notesCount: notes.length,
    deleteNote,
    clearAllNotes,
    pausePolling,
    resumePolling
  };
}
