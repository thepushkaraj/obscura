'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import {
  AlertCircle,
  Check,
  FileText,
  Loader2,
  Lock,
  LogOut,
  Menu,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { useAuth } from '@/lib/auth-context';
import {
  fetchNotes,
  createNote,
  updateNote,
  deleteNote,
  extractNoteTitle,
  DecryptedNote,
} from '@/lib/notes';

const heading = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-dash-heading',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-dash-body',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const Editor = dynamic(() => import('../components/Editor'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-12">
      <Loader2 className="h-6 w-6 animate-spin text-stone-400" />
    </div>
  ),
});

interface NoteListItem {
  id: string;
  title: string;
  updatedAt: Date;
}

export default function Dashboard() {
  const router = useRouter();
  const { user, masterKey, isAuthenticated, isLoading: authLoading, signOut } =
    useAuth();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notes, setNotes] = useState<NoteListItem[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [activeNoteContent, setActiveNoteContent] = useState<unknown>(null);
  const [isLoadingNotes, setIsLoadingNotes] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [pendingChanges, setPendingChanges] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'error' | 'success' } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string, type: 'error' | 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth');
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    async function loadNotes() {
      if (!masterKey) return;

      try {
        setIsLoadingNotes(true);
        const decryptedNotes = await fetchNotes(masterKey);

        const noteItems: NoteListItem[] = decryptedNotes.map(
          (note: DecryptedNote) => ({
            id: note.id,
            title: extractNoteTitle(note.content),
            updatedAt: new Date(note.updated_at),
          }),
        );

        setNotes(noteItems);

        if (decryptedNotes.length > 0) {
          setActiveNoteId(decryptedNotes[0].id);
          setActiveNoteContent(decryptedNotes[0].content);
        }
      } catch (error) {
        console.error('Failed to load notes:', error);
      } finally {
        setIsLoadingNotes(false);
      }
    }

    loadNotes();
  }, [masterKey]);

  const handleEditorChange = useCallback(
    (data: unknown) => {
      setActiveNoteContent(data);
      setPendingChanges(true);

      if (activeNoteId) {
        const title = extractNoteTitle(data);
        setNotes((prev) =>
          prev.map((note) =>
            note.id === activeNoteId ? { ...note, title } : note,
          ),
        );
      }
    },
    [activeNoteId],
  );

  const handleSave = async () => {
    if (!masterKey || !user || !activeNoteContent) return;

    try {
      setIsSaving(true);

      if (activeNoteId) {
        await updateNote(activeNoteId, activeNoteContent, masterKey);
        setNotes((prev) =>
          prev.map((note) =>
            note.id === activeNoteId
              ? { ...note, updatedAt: new Date() }
              : note,
          ),
        );
      } else {
        const newNote = await createNote(activeNoteContent, user.id, masterKey);
        setActiveNoteId(newNote.id);
        setNotes((prev) => [
          {
            id: newNote.id,
            title: extractNoteTitle(newNote.content),
            updatedAt: new Date(newNote.updated_at),
          },
          ...prev,
        ]);
      }

      setPendingChanges(false);
    } catch (error) {
      console.error('Failed to save note:', error);
      showToast('Failed to save. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Autosave: 2 seconds after the last content change
  useEffect(() => {
    if (!pendingChanges || !activeNoteId || !masterKey || !activeNoteContent) return;
    const timer = setTimeout(async () => {
      try {
        setIsSaving(true);
        await updateNote(activeNoteId, activeNoteContent, masterKey);
        setNotes((prev) =>
          prev.map((note) =>
            note.id === activeNoteId ? { ...note, updatedAt: new Date() } : note,
          ),
        );
        setPendingChanges(false);
      } catch (err) {
        console.warn('Autosave failed:', err);
      } finally {
        setIsSaving(false);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [activeNoteContent, pendingChanges, activeNoteId, masterKey]);

  // Warn before closing the tab with unsaved changes
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (pendingChanges) e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [pendingChanges]);

  const handleNewNote = async () => {
    if (!masterKey || !user) return;

    const defaultContent = {
      blocks: [
        {
          type: 'header',
          data: {
            text: 'Untitled Note',
            level: 1,
          },
        },
        {
          type: 'paragraph',
          data: {
            text: '',
          },
        },
      ],
    };

    try {
      const newNote = await createNote(defaultContent, user.id, masterKey);

      setNotes((prev) => [
        {
          id: newNote.id,
          title: 'Untitled Note',
          updatedAt: new Date(newNote.updated_at),
        },
        ...prev,
      ]);

      setActiveNoteId(newNote.id);
      setActiveNoteContent(defaultContent);
      setPendingChanges(false);
      setMobileSidebarOpen(false);
    } catch (error) {
      console.error('Failed to create note:', error);
      showToast('Failed to create note. Please try again.', 'error');
    }
  };

  const handleSelectNote = async (noteId: string) => {
    if (!masterKey) return;

    if (pendingChanges && activeNoteId && activeNoteContent) {
      await handleSave();
    }

    try {
      const decryptedNotes = await fetchNotes(masterKey);
      const selectedNote = decryptedNotes.find((n: DecryptedNote) => n.id === noteId);

      if (selectedNote) {
        setActiveNoteId(selectedNote.id);
        setActiveNoteContent(selectedNote.content);
        setPendingChanges(false);
        setMobileSidebarOpen(false);
      }
    } catch (error) {
      console.error('Failed to load note:', error);
      showToast('Failed to load note. Please try again.', 'error');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      await deleteNote(noteId);
      const remainingNotes = notes.filter((note) => note.id !== noteId);
      setNotes(remainingNotes);
      setConfirmDeleteId(null);

      if (activeNoteId === noteId) {
        if (remainingNotes.length > 0) {
          void handleSelectNote(remainingNotes[0].id);
        } else {
          setActiveNoteId(null);
          setActiveNoteContent(null);
          setPendingChanges(false);
        }
      }
    } catch (error) {
      console.error('Failed to delete note:', error);
      showToast('Failed to delete note. Please try again.', 'error');
      setConfirmDeleteId(null);
    }
  };

  const handleSignOut = async () => {
    if (pendingChanges && activeNoteId && activeNoteContent) {
      await handleSave();
    }
    await signOut();
    router.push('/');
  };

  const activeNote = useMemo(
    () => notes.find((note) => note.id === activeNoteId),
    [notes, activeNoteId],
  );

  if (authLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-codex-bg">
        <Loader2 className="h-8 w-8 animate-spin text-stone-500" />
      </div>
    );
  }

  return (
    <div
      className={`${heading.variable} ${body.variable} dashboard-shell h-screen w-full overflow-hidden overflow-x-hidden bg-white text-stone-900`}
    >
      <div className="relative flex h-full overflow-hidden">
        <button
          onClick={() => setMobileSidebarOpen(false)}
          className={`fixed inset-0 z-30 bg-stone-900/35 backdrop-blur-sm transition-opacity md:hidden ${mobileSidebarOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
            }`}
          aria-label="Close notes sidebar"
        />

        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-[88vw] max-w-[18rem] flex-col border-r border-stone-200 bg-[#fafaf9] transition-all duration-300 md:static md:w-72 md:max-w-none md:translate-x-0 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } md:h-full`}
        >
          <div className="flex items-center justify-between border-b border-stone-200/70 px-4 py-4 pt-[calc(env(safe-area-inset-top,0px)+1rem)] md:pt-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded border border-stone-200 bg-white">
                <Lock className="h-3.5 w-3.5 text-codex-gold" />
              </div>
              <div>
                <p className="font-[var(--font-dash-heading)] text-base font-normal tracking-tight leading-none">
                  Obscura
                </p>
                <p className="text-[10px] text-stone-500 font-mono tracking-wider uppercase mt-1">Encrypted Workspace</p>
              </div>
            </div>
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="inline-flex p-1.5 text-stone-400 hover:text-stone-700 md:hidden cursor-pointer"
              aria-label="Close notes sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 border-b border-stone-200/40">
            <button
              onClick={handleNewNote}
              className={`flex w-full items-center justify-center cursor-pointer gap-2 rounded btn-codex-outline px-4 py-2 text-xs uppercase tracking-wider font-semibold`}
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span>
                New Note
              </span>
            </button>
          </div>

          <div className="px-5 py-3.5 border-b border-stone-200/40">
            <div className="flex items-center gap-2.5 font-mono text-[10px] text-stone-400 uppercase tracking-wider">
              <span>{notes.length} {notes.length === 1 ? 'note' : 'notes'}</span>
              <span className="h-1 w-1 rounded-full bg-stone-300" />
              <span className="flex items-center gap-1 text-stone-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Encrypted
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-2 py-4">
            <div
              className={`mb-3 px-3 text-[10px] font-mono font-semibold uppercase tracking-[0.12em] text-stone-450`}
            >
              Your Notes
            </div>
            {isLoadingNotes ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-5 w-5 animate-spin text-stone-400" />
              </div>
            ) : notes.length === 0 ? (
              <p className="rounded border border-dashed border-stone-300 px-4 py-6 text-center text-xs text-stone-500 font-sans mx-2">
                No notes yet. Create your first note.
              </p>
            ) : (
              <div className="space-y-0.5">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className={`group relative flex items-center transition-all ${note.id === activeNoteId
                      ? 'border-l-2 border-stone-900 bg-stone-900/[0.04] pl-2.5'
                      : 'border-l-2 border-transparent hover:border-stone-300 hover:bg-stone-900/[0.01] pl-2.5'
                      }`}
                  >
                    <button
                      onClick={() => void handleSelectNote(note.id)}
                      className="flex min-w-0 flex-1 items-center py-2.5 pr-1 cursor-pointer"
                    >
                      <div className="min-w-0 text-left">
                        <p className={`truncate text-[13px] leading-snug font-sans ${note.id === activeNoteId
                          ? 'font-medium text-stone-900'
                          : 'font-normal text-stone-500 hover:text-stone-800'
                          }`}>
                          {note.title}
                        </p>
                      </div>
                    </button>

                    {/* Delete control */}
                    {confirmDeleteId === note.id ? (
                      <div
                        className="flex shrink-0 items-center gap-0.5 pr-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded p-1 text-stone-400 hover:text-stone-600 cursor-pointer"
                          aria-label="Cancel delete"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => void handleDeleteNote(note.id)}
                          className="rounded p-1 text-red-500 hover:text-red-700 cursor-pointer"
                          aria-label="Confirm delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDeleteId(note.id);
                        }}
                        className={`shrink-0 rounded p-1 pr-2 text-stone-400 opacity-0 transition-opacity hover:text-stone-600 group-hover:opacity-100 cursor-pointer`}
                        aria-label="Delete note"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-stone-200/70 p-3 bg-stone-50/50">
            {user?.email && (
              <p className="mb-1.5 truncate px-3 text-[10px] text-stone-450 font-mono" title={user.email}>
                {user.email}
              </p>
            )}
            <button
              onClick={() => void handleSignOut()}
              className={`flex cursor-pointer w-full items-center gap-2 rounded px-3 py-2 text-xs font-semibold uppercase tracking-wider text-stone-600 transition-colors hover:bg-stone-900/[0.04] justify-start`}
              title={`Sign out${user?.email ? ` (${user.email})` : ''}`}
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>
                Sign Out
              </span>
            </button>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <header className="sticky top-0 z-20 border-b border-stone-200 bg-[#fafaf9]/85 backdrop-blur-md">
            <div className="hidden h-16 items-center justify-between gap-3 px-4 md:flex md:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <div className="min-w-0">
                  <p className="truncate font-[var(--font-dash-heading)] text-xl font-normal tracking-tight text-stone-900">
                    {activeNote?.title || 'Select a note'}
                  </p>
                  {pendingChanges && (
                    <div className="flex items-center gap-1.5 text-[11px] text-amber-850 font-sans mt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                      <span>Unsaved changes</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSave}
                  disabled={isSaving || !pendingChanges}
                  className={`inline-flex items-center gap-2 rounded px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${pendingChanges
                    ? 'btn-codex-gold'
                    : 'border border-stone-200 bg-white text-stone-400'
                    } disabled:cursor-not-allowed disabled:opacity-70`}
                >
                  {isSaving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Save className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">Save</span>
                </button>
              </div>
            </div>

            <div className="px-3 py-3 md:hidden">
              <div className="grid grid-cols-[2.25rem_minmax(0,1fr)_2.35rem] items-center gap-x-2">
                <button
                  onClick={() => setMobileSidebarOpen(true)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                  aria-label="Open notes sidebar"
                >
                  <Menu className="h-5 w-5" />
                </button>

                <div className="min-w-0">
                  <p className="truncate font-[var(--font-dash-heading)] text-[1.12rem] font-normal leading-[1.2] tracking-tight text-stone-900">
                    {activeNote?.title || 'Select a note'}
                  </p>
                  {pendingChanges && (
                    <div className="flex items-center gap-1 text-[10px] text-amber-850 font-sans mt-0.5">
                      <span className="h-1 w-1 rounded-full bg-amber-500 animate-pulse" />
                      <span>Unsaved changes</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleSave}
                  disabled={isSaving || !pendingChanges}
                  className={`inline-flex h-9 w-[2.35rem] items-center justify-center rounded text-xs font-semibold transition-colors ${pendingChanges
                    ? 'btn-codex-gold'
                    : 'border border-stone-200 bg-white text-stone-400'
                    } disabled:cursor-not-allowed disabled:opacity-70`}
                  aria-label="Save note"
                >
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-2 pt-2 md:px-8 md:pt-3">
            <div className="mx-auto w-full max-w-[1100px]">
              <div className="min-h-[calc(100vh-12rem)] px-1 py-0 md:min-h-[calc(100vh-13rem)] md:px-3 md:py-0">
                {activeNoteContent ? (
                  <div className="mx-auto w-full max-w-3xl px-1 py-0 sm:px-0 md:py-1">
                    <Editor
                      noteId={activeNoteId || undefined}
                      onChange={handleEditorChange}
                      data={
                        activeNoteContent as import('@editorjs/editorjs').OutputData
                      }
                    />
                  </div>
                ) : (
                  <div className="px-6 py-16 text-center text-stone-400 font-sans">
                    <FileText className="mx-auto mb-4 h-12 w-12 opacity-50 text-stone-300" />
                    <p className="text-sm">
                      Select a note or create a new one to get started.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
      {toast && (
        <div
          role="alert"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded border border-stone-250 bg-white px-4 py-3 text-xs uppercase tracking-wider font-semibold shadow-lg text-stone-900`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          ) : (
            <Check className="h-4 w-4 shrink-0 text-emerald-600" />
          )}
          {toast.message}
          <button
            onClick={() => setToast(null)}
            className="ml-2 rounded p-0.5 opacity-70 hover:opacity-100"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
