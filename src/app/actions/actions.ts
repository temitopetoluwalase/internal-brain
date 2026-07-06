// src/app/actions/actions.ts
'use server';

import { db } from '@/lib/db';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createFolder(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  if (!name || name.trim() === '') return { error: 'Folder name is required' };

  try {
    await db.folder.create({
      data: {
        name: name.trim(),
        userId,
      },
    });
  } catch (error) {
    return { error: 'Failed to create folder.' };
  }

  revalidatePath('/dashboard');
}

export async function createNoteAction() {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  let newNoteId: string;

  try {
    const note = await db.note.create({
      data: {
        title: 'Untitled Note',
        content: '',
        userId,
      },
    });
    newNoteId = note.id;
  } catch (error) {
    return { error: 'Failed to create note.' };
  }

  revalidatePath('/dashboard');
  redirect(`/dashboard/note/${newNoteId}`);
}

// src/app/actions/actions.ts
export async function updateNoteAction(
  id: string,
  title: string,
  content: string,
) {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  try {
    await db.note.update({
      where: { id, userId },
      data: {
        title: title || 'Untitled Note',
        content,
      },
    });
    revalidatePath('/dashboard');
    return { success: true };
  } catch (error) {
    return { error: 'Failed to save data automatically.' };
  }
}
