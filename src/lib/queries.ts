// src/lib/queries.ts
import { db } from './db';

export async function getUserFolders(userId: string) {
  try {
    return await db.folder.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { notes: true },
        },
      },
    });
  } catch (error) {
    console.error('Failed to fetch folders:', error);
    return [];
  }
}

export async function getUserNotesWithoutFolder(userId: string) {
  try {
    return await db.note.findMany({
      where: {
        userId,
        folderId: null,
      },
      orderBy: { updatedAt: 'desc' },
    });
  } catch (error) {
    console.error('Failed to fetch direct notes:', error);
    return [];
  }
}

export async function getNoteById(noteId: string, userId: string) {
  try {
    return await db.note.findUnique({
      where: {
        id: noteId,
        userId, // Security guardrail: prevents users from inspecting other users' notes via the URL
      },
    });
  } catch (error) {
    console.error('Failed to fetch note:', error);
    return null;
  }
}
