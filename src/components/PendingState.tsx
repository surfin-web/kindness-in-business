export function PendingState() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-12 text-center animate-in fade-in duration-500">
      <div className="relative mb-8 h-12 w-12">
        <div className="absolute inset-0 animate-ping rounded-full bg-brass/20"></div>
        <div className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-brass/30 border-t-brass animate-spin">
        </div>
      </div>
      
      <h2 className="mb-2 text-xl font-serif text-navy italic text-center">Loading excellence...</h2>
      <p className="text-xs eyebrow tracking-[0.3em] text-center">Please wait</p>
      
      <div className="mt-8 flex justify-center">
        <span className="brass-rule opacity-30"></span>
      </div>
    </div>
  );
}
