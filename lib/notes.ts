/**
 * Notes Service
 * 
 * Handles CRUD operations for encrypted notes.
 * All encryption/decryption happens client-side.
 */

import { supabase, Note } from './supabase';
import { encryptNote, decryptNote } from './crypto';

export interface DecryptedNote {
  id: string;
  content: unknown; // Editor.js output data
  created_at: string;
  updated_at: string;
}

/**
 * Fetch all notes for the current user and decrypt them
 */
export async function fetchNotes(masterKey: CryptoKey): Promise<DecryptedNote[]> {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch notes: ${error.message}`);
  }

  if (!data) {
    return [];
  }

  // Decrypt all notes client-side
  const decryptedNotes = await Promise.all(
    (data as Note[]).map(async (note) => {
      try {
        const decryptedContent = await decryptNote(note.encrypted_content, masterKey);
        return {
          id: note.id,
          content: JSON.parse(decryptedContent),
          created_at: note.created_at,
          updated_at: note.updated_at,
        };
      } catch {
        console.error(`Failed to decrypt note ${note.id}`);
        return null;
      }
    })
  );

  return decryptedNotes.filter((note): note is DecryptedNote => note !== null);
}

/**
 * Fetch a single note and decrypt it
 */
export async function fetchNote(
  noteId: string,
  masterKey: CryptoKey
): Promise<DecryptedNote | null> {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .eq('id', noteId)
    .single();

  if (error) {
    throw new Error(`Failed to fetch note: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  const note = data as Note;

  try {
    const decryptedContent = await decryptNote(note.encrypted_content, masterKey);
    return {
      id: note.id,
      content: JSON.parse(decryptedContent),
      created_at: note.created_at,
      updated_at: note.updated_at,
    };
  } catch {
    throw new Error('Failed to decrypt note');
  }
}

/**
 * Create a new encrypted note
 */
export async function createNote(
  content: unknown,
  userId: string,
  masterKey: CryptoKey
): Promise<DecryptedNote> {
  // Encrypt content client-side
  const contentString = JSON.stringify(content);
  const encryptedContent = await encryptNote(contentString, masterKey);

  const { data, error } = await supabase
    .from('notes')
    .insert({
      user_id: userId,
      encrypted_content: encryptedContent,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create note: ${error.message}`);
  }

  const note = data as Note;

  return {
    id: note.id,
    content,
    created_at: note.created_at,
    updated_at: note.updated_at,
  };
}

/**
 * Update an existing note with encrypted content
 */
export async function updateNote(
  noteId: string,
  content: unknown,
  masterKey: CryptoKey
): Promise<DecryptedNote> {
  // Encrypt content client-side
  const contentString = JSON.stringify(content);
  const encryptedContent = await encryptNote(contentString, masterKey);

  const { data, error } = await supabase
    .from('notes')
    .update({
      encrypted_content: encryptedContent,
    })
    .eq('id', noteId)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update note: ${error.message}`);
  }

  const note = data as Note;

  return {
    id: note.id,
    content,
    created_at: note.created_at,
    updated_at: note.updated_at,
  };
}

/**
 * Delete a note
 */
export async function deleteNote(noteId: string): Promise<void> {
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', noteId);

  if (error) {
    throw new Error(`Failed to delete note: ${error.message}`);
  }
}

/**
 * Get note title from Editor.js content
 * Extracts the first header or paragraph text as the title
 */
export function extractNoteTitle(content: unknown): string {
  if (!content || typeof content !== 'object') {
    return 'Untitled Note';
  }

  const data = content as { blocks?: Array<{ type: string; data: { text?: string } }> };
  
  if (!data.blocks || !Array.isArray(data.blocks) || data.blocks.length === 0) {
    return 'Untitled Note';
  }

  // Find first header or paragraph with text
  for (const block of data.blocks) {
    if ((block.type === 'header' || block.type === 'paragraph') && block.data?.text) {
      // Strip HTML tags and limit length
      const text = block.data.text.replace(/<[^>]*>/g, '').trim();
      if (text) {
        return text.length > 50 ? text.substring(0, 50) + '...' : text;
      }
    }
  }

  return 'Untitled Note';
}
