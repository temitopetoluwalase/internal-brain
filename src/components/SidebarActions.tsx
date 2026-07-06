// src/components/SidebarActions.tsx
'use client';

import React, { useTransition } from 'react';
import { FilePlus, FolderPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createFolder, createNoteAction } from '@/app/actions/actions';

export function SidebarActions() {
  const [isPending, startTransition] = useTransition();

  const handleCreateFolder = async () => {
    const name = prompt('Enter new folder name:');
    if (!name || name.trim() === '') return;

    const formData = new FormData();
    formData.append('name', name);

    startTransition(async () => {
      await createFolder(formData);
    });
  };

  const handleCreateNote = () => {
    startTransition(async () => {
      await createNoteAction();
    });
  };

  return (
    <div className='space-y-2'>
      <Button
        onClick={handleCreateNote}
        disabled={isPending}
        className='w-full justify-start gap-2'
        variant='default'
      >
        <FilePlus className='h-4 w-4' />
        {isPending ? 'Creating...' : 'New Note'}
      </Button>
      <Button
        onClick={handleCreateFolder}
        disabled={isPending}
        className='w-full justify-start gap-2'
        variant='outline'
      >
        <FolderPlus className='h-4 w-4' />
        New Folder
      </Button>
    </div>
  );
}
