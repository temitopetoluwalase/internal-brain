// src/components/NoteEditor.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useDebounce } from 'use-debounce';
import { updateNoteAction } from '@/app/actions/actions';

interface NoteEditorProps {
  initialNote: {
    id: string;
    title: string;
    content: string;
  };
}

export function NoteEditor({ initialNote }: NoteEditorProps) {
  const [title, setTitle] = useState(initialNote.title);
  const [content, setContent] = useState(initialNote.content);
  const [isSaving, setIsSaving] = useState(false);

  const [debouncedTitle] = useDebounce(title, 750);
  const [debouncedContent] = useDebounce(content, 750);

  useEffect(() => {
    if (
      debouncedTitle === initialNote.title &&
      debouncedContent === initialNote.content
    )
      return;

    const saveNote = async () => {
      setIsSaving(true);
      await updateNoteAction(initialNote.id, debouncedTitle, debouncedContent);
      setIsSaving(false);
    };

    saveNote();
  }, [debouncedTitle, debouncedContent, initialNote.id]);

  return (
    <div className='flex flex-col h-full p-6 space-y-4'>
      {/* Status Bar */}
      <div className='flex items-center justify-between border-b border-slate-100 pb-3 text-xs text-slate-400'>
        <span className='font-mono'>ID: {initialNote.id}</span>
        <div className='flex items-center gap-1.5 font-medium'>
          {isSaving ? (
            <>
              <div className='h-3 w-3 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent' />
              Saving changes...
            </>
          ) : (
            <>
              <span className='h-2 w-2 rounded-full bg-emerald-500' />
              Saved to cloud
            </>
          )}
        </div>
      </div>

      {/* Title Input */}
      <input
        type='text'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder='Untitled Note'
        className='text-3xl font-bold tracking-tight text-slate-900 dark:text-white outline-none placeholder:text-slate-300 bg-transparent'
      />

      {/* Workspace Text Body */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder='Start writing down your ideas, documentation, or markdown templates here...'
        className='flex-1 w-full text-base text-slate-700 dark:text-slate-300 outline-none resize-none bg-transparent leading-relaxed placeholder:text-slate-300'
      />
    </div>
  );
}
