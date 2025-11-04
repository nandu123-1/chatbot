'use client';

export default function TypingIndicator() {
  return (
    <div className="flex items-center space-x-1 p-2">
      <span className="h-2 w-2 animate-bounce rounded-full bg-secondary-foreground/70 [animation-delay:-0.3s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-secondary-foreground/70 [animation-delay:-0.15s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-secondary-foreground/70" />
    </div>
  );
}
