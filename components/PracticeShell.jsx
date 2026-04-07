export default function PracticeShell({ children }) {
  return (
    <main className="min-h-screen bg-brand-canvas px-4 py-6 text-brand-text sm:px-6 sm:py-10">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-md flex-col justify-center gap-6">
        {children}
      </div>
    </main>
  );
}
