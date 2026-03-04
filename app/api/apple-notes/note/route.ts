import { NextRequest, NextResponse } from 'next/server';

interface AppleNote {
  type: "apple_note_created";
  action: string;
  title: string;
  content: string;
  folder: string;
  timestamp: string;
  id?: string;
}

// In-memory store for notes
// In production, use a database
let notes: AppleNote[] = [];

export async function POST(request: NextRequest) {
  try {
    const payload: AppleNote = await request.json();
    
    // Generate a unique ID if not provided
    const note: AppleNote = {
      ...payload,
      id: payload.id || `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    
    console.log('📝 Apple Note created:', {
      title: note.title,
      folder: note.folder,
      timestamp: note.timestamp
    });
    
    // Add to the beginning of the array (newest first)
    notes.unshift(note);
    
    // Keep only the last 50 notes
    if (notes.length > 50) {
      notes = notes.slice(0, 50);
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'Note received',
      note
    });
  } catch (error) {
    console.error('❌ Error handling Apple Note:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process note' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    notes,
    count: notes.length
  });
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const noteId = searchParams.get('id');
    
    if (noteId) {
      notes = notes.filter(note => note.id !== noteId);
      return NextResponse.json({ success: true, message: 'Note deleted' });
    }
    
    // Clear all notes if no ID specified
    notes = [];
    return NextResponse.json({ success: true, message: 'All notes cleared' });
  } catch (error) {
    console.error('❌ Error deleting note:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete note' },
      { status: 500 }
    );
  }
}
