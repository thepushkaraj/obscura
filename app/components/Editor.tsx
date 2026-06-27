'use client';

import { useEffect, useRef } from 'react';
import EditorJS, { BlockToolConstructable, OutputData } from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import Paragraph from '@editorjs/paragraph';
import Code from '@editorjs/code';
import Quote from '@editorjs/quote';
import Table from '@editorjs/table';

interface EditorProps {
  onChange?: (data: OutputData) => void;
  data?: OutputData;
  readOnly?: boolean;
  noteId?: string; // Use this to detect note changes
}

export default function Editor({ onChange, data, readOnly = false, noteId }: EditorProps) {
  const editorRef = useRef<EditorJS | null>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const isReady = useRef(false);
  const currentNoteId = useRef<string | undefined>(noteId);

  useEffect(() => {
    // Only reinitialize if the note ID changes (switching notes)
    const shouldReinitialize = currentNoteId.current !== noteId;
    
    if (shouldReinitialize && editorRef.current) {
      editorRef.current.destroy();
      editorRef.current = null;
      isReady.current = false;
    }
    
    currentNoteId.current = noteId;

    if (!holderRef.current || editorRef.current) return;

    const editor = new EditorJS({
      holder: holderRef.current,
      tools: {
        header: {
          class: Header as unknown as BlockToolConstructable,
          config: {
            placeholder: 'Enter a header',
            levels: [1, 2, 3, 4, 5, 6],
            defaultLevel: 1,
          },
        },
        paragraph: {
          class: Paragraph as unknown as BlockToolConstructable,
          config: {
            placeholder: "Start writing or type '/' for commands...",
          },
        },
        list: {
          class: List,
          inlineToolbar: true,
          config: {
            defaultStyle: 'unordered',
          },
        },
        code: Code,
        quote: {
          class: Quote,
          inlineToolbar: true,
          config: {
            quotePlaceholder: 'Enter a quote',
            captionPlaceholder: 'Quote\'s author',
          },
        },
        table: {
          class: Table as unknown as BlockToolConstructable,
          inlineToolbar: true,
          config: {
            rows: 2,
            cols: 3,
          },
        },
      },
      data: data || {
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
              text: "Start writing your encrypted note here.",
            },
          },
        ],
      },
      placeholder: "Start writing or type '/' for commands...",
      autofocus: shouldReinitialize,
      readOnly,
      onReady: () => {
        isReady.current = true;
      },
      onChange: async () => {
        if (editorRef.current && onChange && isReady.current) {
          const outputData = await editorRef.current.save();
          onChange(outputData);
        }
      },
    });

    editorRef.current = editor;

    return () => {
      if (editorRef.current && isReady.current) {
        editorRef.current.destroy();
        editorRef.current = null;
        isReady.current = false;
      }
    };
  }, [noteId]); // Only depend on noteId, not data or onChange

  return (
    <div
      ref={holderRef}
      className="editor-js-container max-w-none"
    />
  );
}
