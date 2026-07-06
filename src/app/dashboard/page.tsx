// src/app/dashboard/page.tsx
export default function DashboardPage() {
  return (
    <div className='flex flex-col items-center justify-center flex-1 p-8 text-center bg-slate-50'>
      <div className='max-w-md space-y-4'>
        <div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 mb-2'>
          <svg
            className='w-8 h-8'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
            />
          </svg>
        </div>
        <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
          Welcome to your Knowledge Base
        </h1>
        <p className='text-slate-500'>
          Select an existing note from the sidebar or click "New Note" to start
          writing down your thoughts, code snippets, or documentation.
        </p>
      </div>
    </div>
  );
}
