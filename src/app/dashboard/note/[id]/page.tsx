// src/app/dashboard/note/[id]/page.tsx
import { auth } from '@clerk/nextjs/server';
import { getNoteById } from '@/lib/queries';
import { notFound } from 'next/navigation';
import { NoteEditor } from '@/components/NoteEditor';

interface NotePageProps {
  params: Promise<{ id: string }>;
}

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;
  const { userId } = await auth();

  if (!userId) return <div>Unauthorized</div>;

  // Fetch the current note server-side
  const note = await getNoteById(id, userId);

  // If the note doesn't exist or doesn't belong to the user, render a 404
  if (!note) {
    notFound();
  }

  return (
    <div className='flex-1 flex flex-col h-full bg-white dark:bg-slate-900'>
      <NoteEditor initialNote={note} />
    </div>
  );
}
