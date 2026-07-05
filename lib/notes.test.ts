import { describe, it, expect } from 'vitest';
import { extractNoteTitle } from './notes';

describe('extractNoteTitle', () => {
  it('returns Untitled Note for missing or invalid content', () => {
    expect(extractNoteTitle(null)).toBe('Untitled Note');
    expect(extractNoteTitle(undefined)).toBe('Untitled Note');
    expect(extractNoteTitle('not an object')).toBe('Untitled Note');
  });

  it('returns Untitled Note when blocks are empty', () => {
    expect(extractNoteTitle({ blocks: [] })).toBe('Untitled Note');
    expect(extractNoteTitle({ blocks: [{ type: 'list', data: {} }] })).toBe(
      'Untitled Note',
    );
  });

  it('extracts the first header text', () => {
    const content = {
      blocks: [
        { type: 'header', data: { text: 'Series A timing' } },
        { type: 'paragraph', data: { text: 'Ignored body' } },
      ],
    };

    expect(extractNoteTitle(content)).toBe('Series A timing');
  });

  it('falls back to the first paragraph when no header exists', () => {
    const content = {
      blocks: [{ type: 'paragraph', data: { text: 'Draft note body' } }],
    };

    expect(extractNoteTitle(content)).toBe('Draft note body');
  });

  it('strips HTML tags from titles', () => {
    const content = {
      blocks: [{ type: 'header', data: { text: '<b>Important</b> update' } }],
    };

    expect(extractNoteTitle(content)).toBe('Important update');
  });

  it('truncates long titles', () => {
    const longTitle = 'A'.repeat(60);
    const content = {
      blocks: [{ type: 'header', data: { text: longTitle } }],
    };

    expect(extractNoteTitle(content)).toBe(`${'A'.repeat(50)}...`);
  });
});