// src/app/dashboard/layout.tsx
import React from 'react';
import { UserButton } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import { BookOpen, Settings, Folder, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getUserFolders, getUserNotesWithoutFolder } from '@/lib/queries';
import { SidebarActions } from '@/components/SidebarActions'; // Our new component!
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayoutInner>{children}</DashboardLayoutInner>;
}

async function DashboardLayoutInner({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  const folders = userId ? await getUserFolders(userId) : [];
  const looseNotes = userId ? await getUserNotesWithoutFolder(userId) : [];

  return (
    <div className='flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950'>
      {/* Sidebar */}
      <aside className='w-64 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between'>
        <div className='space-y-6 overflow-y-auto'>
          {/* Logo / Header */}
          <div className='flex items-center gap-2 px-2'>
            <BookOpen className='h-6 w-6 text-indigo-600' />
            <span className='font-bold text-lg text-slate-900 dark:text-white'>
              InternalBrain
            </span>
          </div>

          {/* Action Buttons (Interactivity handled here) */}
          <SidebarActions />

          {/* Dynamic Folders Section */}
          <div className='space-y-1'>
            <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-2'>
              Folders
            </p>
            {folders.length === 0 ? (
              <div className='text-xs text-slate-400 px-2 italic'>
                No folders yet
              </div>
            ) : (
              folders.map((folder) => (
                <Link
                  key={folder.id}
                  href={`/dashboard/folder/${folder.id}`}
                  className='flex items-center justify-between text-sm px-2 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition'
                >
                  <div className='flex items-center gap-2 truncate'>
                    <Folder className='h-4 w-4 text-amber-500 shrink-0' />
                    <span className='truncate'>{folder.name}</span>
                  </div>
                  <span className='text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded-full'>
                    {folder._count.notes}
                  </span>
                </Link>
              ))
            )}
          </div>

          {/* Dynamic Loose Notes Section */}
          <div className='space-y-1 pt-2'>
            <p className='text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 mb-2'>
              Recent Notes
            </p>
            {looseNotes.length === 0 ? (
              <div className='text-xs text-slate-400 px-2 italic'>
                No notes created yet
              </div>
            ) : (
              looseNotes.map((note) => (
                <Link
                  key={note.id}
                  href={`/dashboard/note/${note.id}`}
                  className='flex items-center gap-2 text-sm px-2 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 truncate transition'
                >
                  <FileText className='h-4 w-4 text-indigo-400 shrink-0' />
                  <span className='truncate'>
                    {note.title || 'Untitled Note'}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* User Account Footer */}
        <div className='border-t border-slate-200 pt-4 dark:border-slate-800 flex items-center justify-between px-2 shrink-0'>
          <div className='flex items-center gap-2'>
            <UserButton />
            <span className='text-sm font-medium text-slate-700 dark:text-slate-300'>
              My Account
            </span>
          </div>
          <Button variant='ghost' size='icon' className='text-slate-500'>
            <Settings className='h-4 w-4' />
          </Button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className='flex-1 flex flex-col overflow-hidden'>{children}</main>
    </div>
  );
}
