'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import {
  AlertCircle,
  Check,
  Clock3,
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
import { Sora, Manrope } from 'next/font/google';
import { useAuth } from '@/lib/auth-context';
import {
  fetchNotes,
  createNote,
  updateNote,
  deleteNote,
  extractNoteTitle,
  DecryptedNote,
} from '@/lib/notes';

const heading = Sora({
  subsets: ['latin'],
  variable: '--font-dash-heading',
  weight: ['600', '700', '800'],
});

const body = Manrope({
  subsets: ['latin'],
  variable: '--font-dash-body',
  weight: ['400', '500', '600'],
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

  const sidebarExpanded = true;
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notes, setNotes] = useState<NoteListItem[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [activeNoteContent, setActiveNoteContent] = useState<unknown>(null);
  const [isLoadingNotes, setIsLoadingNotes] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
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
          setLastSaved(new Date(decryptedNotes[0].updated_at));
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

      setLastSaved(new Date());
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
        setLastSaved(new Date());
        setPendingChanges(false);
      } catch {
        // Autosave failure is silent; the user can still save manually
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
      setLastSaved(new Date());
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
        setLastSaved(new Date(selectedNote.updated_at));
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

  const formatLastSaved = () => {
    if (!lastSaved) return 'Not saved yet';
    const now = new Date();
    const diffMs = now.getTime() - lastSaved.getTime();
    const diffSecs = Math.floor(diffMs / 1000);

    if (diffSecs < 60) return 'Just now';
    if (diffSecs < 3600) return `${Math.floor(diffSecs / 60)}m ago`;
    return lastSaved.toLocaleTimeString();
  };

  const formatLastSavedCompact = () => {
    if (!lastSaved) return 'Not saved';
    const now = new Date();
    const diffMs = now.getTime() - lastSaved.getTime();
    const diffSecs = Math.floor(diffMs / 1000);

    if (diffSecs < 60) return 'Saved now';
    if (diffSecs < 3600) return `${Math.floor(diffSecs / 60)}m ago`;
    return lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const activeNote = useMemo(
    () => notes.find((note) => note.id === activeNoteId),
    [notes, activeNoteId],
  );

  if (authLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f7f5]">
        <Loader2 className="h-8 w-8 animate-spin text-stone-500" />
      </div>
    );
  }

  return (
    <div
      className={`${heading.variable} ${body.variable} dashboard-shell h-screen w-full overflow-hidden overflow-x-hidden bg-[#f7f7f5] text-stone-900`}
    >
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute left-[6%] top-[-20%] h-[26rem] w-[26rem] rounded-full bg-amber-200/12 blur-3xl" />
        <div className="absolute right-[-8%] top-[8%] h-[28rem] w-[28rem] rounded-full bg-emerald-200/8 blur-3xl" />
      </div>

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
          className={`fixed inset-y-0 left-0 z-40 flex w-[88vw] max-w-[18rem] flex-col border-r border-stone-200/80 bg-[#f1f1ee]/95 backdrop-blur-xl transition-all duration-300 md:static md:w-72 md:max-w-none md:translate-x-0 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } ${sidebarExpanded ? 'md:w-72' : 'md:w-24'} md:h-full`}
        >
          <div className="flex items-center justify-between border-b border-stone-200/70 px-4 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-white shadow-sm">
                <Lock className="h-4 w-4" />
              </div>
              <div className={`${sidebarExpanded ? 'md:block' : 'md:hidden'}`}>
                <p className="font-[var(--font-dash-heading)] text-base font-bold tracking-tight">
                  Obscura
                </p>
                <p className="text-xs text-stone-500">Encrypted workspace</p>
              </div>
            </div>
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="inline-flex rounded-lg border border-stone-200 bg-white p-1.5 text-stone-600 hover:bg-stone-50 md:hidden"
              aria-label="Close notes sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4">
            <button
              onClick={handleNewNote}
              className={`flex w-full items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-800 ${sidebarExpanded
                  ? 'justify-start'
                  : 'justify-center md:px-2 md:text-[0px]'
                }`}
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span className={`${sidebarExpanded ? 'md:inline' : 'md:hidden'}`}>
                New Note
              </span>
            </button>
          </div>

          <div className="px-4 pb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-stone-200 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-stone-600">
                {notes.length} {notes.length === 1 ? 'note' : 'notes'}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-stone-600">
                <ShieldCheck className="h-3 w-3" />
                Encrypted
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-3 pb-4">
            <div
              className={`mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500 ${sidebarExpanded ? 'md:block' : 'md:hidden'
                }`}
            >
              Your Notes
            </div>
            {isLoadingNotes ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-5 w-5 animate-spin text-stone-400" />
              </div>
            ) : notes.length === 0 ? (
              <p className="rounded-xl border border-dashed border-stone-300 px-4 py-6 text-center text-sm text-stone-500">
                No notes yet. Create your first note.
              </p>
            ) : (
              <div className="space-y-1.5">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className={`group flex items-center gap-2 rounded-xl px-2 py-2 transition-colors ${note.id === activeNoteId
                        ? 'bg-white shadow-sm ring-1 ring-stone-200'
                        : 'hover:bg-white/80'
                      }`}
                  >
                    <button
                      onClick={() => void handleSelectNote(note.id)}
                      className="flex min-w-0 flex-1 items-center gap-2"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-stone-500" />
                      <div
                        className={`min-w-0 text-left ${sidebarExpanded ? 'md:block' : 'md:hidden'
                          }`}
                      >
                        <p className="truncate text-sm font-medium text-stone-800">
                          {note.title}
                        </p>
                        <p className="text-xs text-stone-500">
                          {note.updatedAt.toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </button>
                    {confirmDeleteId === note.id ? (
                      <div
                        className="flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-md p-1 text-stone-400 hover:bg-stone-100"
                          aria-label="Cancel delete"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => void handleDeleteNote(note.id)}
                          className="rounded-md p-1 text-red-500 hover:bg-red-50"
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
                        className={`rounded-md p-1 text-stone-400 transition-all hover:bg-stone-100 hover:text-stone-700 ${sidebarExpanded
                            ? 'opacity-0 group-hover:opacity-100'
                            : 'opacity-0 md:hidden'
                          }`}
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

          <div className="space-y-1 border-t border-stone-200/70 p-3">
            <button
              onClick={() => void handleSignOut()}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-stone-700 transition-colors hover:bg-white ${sidebarExpanded ? 'justify-start' : 'justify-center'
                }`}
              title="Sign out"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span className={`${sidebarExpanded ? 'md:inline' : 'md:hidden'}`}>
                Sign Out
              </span>
            </button>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-[#f5f5f2]/95 shadow-[0_4px_24px_-20px_rgba(28,25,23,0.35)] backdrop-blur-md md:bg-[#f5f5f2]/92 md:shadow-none">
            <div className="hidden h-16 items-center justify-between gap-3 px-4 md:flex md:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <div className="min-w-0">
                  <p className="truncate font-[var(--font-dash-heading)] text-lg font-bold tracking-tight text-stone-900">
                    {activeNote?.title || 'Select a note'}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-stone-600">
                    <Clock3 className="h-3.5 w-3.5" />
                    <span>Last saved: {formatLastSaved()}</span>
                    {pendingChanges && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-800">
                        Unsaved changes
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSave}
                  disabled={isSaving || !pendingChanges}
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors md:px-4 ${pendingChanges
                      ? 'bg-stone-900 text-white hover:bg-stone-800'
                      : 'bg-stone-200 text-stone-500'
                    } disabled:cursor-not-allowed disabled:opacity-70`}
                >
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">Save</span>
                </button>
              </div>
            </div>

            <div className="px-3 py-3 md:hidden">
              <div className="grid grid-cols-[2.25rem_minmax(0,1fr)_2.35rem] items-start gap-x-2">
                <button
                  onClick={() => setMobileSidebarOpen(true)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                  aria-label="Open notes sidebar"
                >
                  <Menu className="h-5 w-5" />
                </button>

                <div className="min-w-0">
                  <p className="truncate font-[var(--font-dash-heading)] text-[1.12rem] font-bold leading-[1.2] tracking-tight text-stone-900">
                    {activeNote?.title || 'Select a note'}
                  </p>
                  <div className="mt-1 inline-flex min-w-0 items-center gap-1.5 text-[11px] text-stone-600">
                    <Clock3 className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">Last saved: {formatLastSavedCompact()}</span>
                  </div>
                </div>

                <button
                  onClick={handleSave}
                  disabled={isSaving || !pendingChanges}
                  className={`inline-flex h-9 w-[2.35rem] items-center justify-center rounded-lg text-xs font-semibold transition-colors ${pendingChanges
                      ? 'bg-stone-900 text-white hover:bg-stone-800'
                      : 'border border-stone-200 bg-white text-stone-500'
                    } disabled:cursor-not-allowed disabled:opacity-70`}
                  aria-label="Save note"
                >
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : pendingChanges ? (
                    <Save className="h-4 w-4" />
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
                  <div className="px-6 py-16 text-center text-stone-500">
                    <FileText className="mx-auto mb-4 h-12 w-12 opacity-50" />
                    <p className="text-sm sm:text-base">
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
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium shadow-2xl ${
            toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-stone-900 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <Check className="h-4 w-4 shrink-0" />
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
