"use client";

import React, { useState } from 'react';
import { FiFileText, FiFolder, FiClock, FiX, FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface Note {
  id: string;
  title: string;
  content: string;
  folder: string;
  timestamp: string;
}

interface NotesPanelProps {
  notes: Note[];
  onDeleteNote: (noteId: string) => void;
}

function NoteCard({ note, onDelete }: { note: Note; onDelete: () => void }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="note-card group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="note-icon">
            <FiFileText className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-white truncate mb-1">
              {note.title}
            </h3>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <FiFolder className="w-3 h-3" />
                {note.folder}
              </span>
              <span className="flex items-center gap-1">
                <FiClock className="w-3 h-3" />
                {formatTime(note.timestamp)}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/10 rounded text-red-400 hover:text-red-300"
          aria-label="Delete note"
        >
          <FiX className="w-4 h-4" />
        </button>
      </div>
      
      <div className={`note-content ${isExpanded ? 'expanded' : ''}`}>
        <p className="text-sm text-gray-300 whitespace-pre-wrap">
          {note.content}
        </p>
      </div>
      
      {note.content.length > 150 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 text-xs text-[#fe532c] hover:text-[#ff8566] flex items-center gap-1 transition-colors"
        >
          {isExpanded ? (
            <>
              <FiChevronUp className="w-3 h-3" />
              Show less
            </>
          ) : (
            <>
              <FiChevronDown className="w-3 h-3" />
              Read more
            </>
          )}
        </button>
      )}
    </div>
  );
}

export default function NotesPanel({ notes, onDeleteNote }: NotesPanelProps) {
  if (notes.length === 0) {
    return (
      <div className="notes-panel">
        <div className="notes-header">
          <div className="flex items-center gap-2">
            <FiFileText className="w-5 h-5 text-[#fe532c]" />
            <h2 className="pixel-text text-lg text-[#fe532c]">NOTES</h2>
          </div>
          <span className="pixel-text text-xs text-gray-500">0 notes</span>
        </div>
        <div className="text-center py-12">
          <FiFileText className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-sm text-gray-500">No notes yet</p>
          <p className="text-xs text-gray-600 mt-1">Notes will appear here when created</p>
        </div>
      </div>
    );
  }

  return (
    <div className="notes-panel">
      <div className="notes-header">
        <div className="flex items-center gap-2">
          <FiFileText className="w-5 h-5 text-[#fe532c]" />
          <h2 className="pixel-text text-lg text-[#fe532c]">NOTES</h2>
        </div>
        <span className="pixel-text text-xs text-gray-500">
          {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </span>
      </div>
      
      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onDelete={() => onDeleteNote(note.id)}
          />
        ))}
      </div>
    </div>
  );
}
