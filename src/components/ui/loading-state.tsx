import { Skeleton } from "@/components/ui/skeleton";

interface LoadingStateProps {
  rows?: number;
  variant?: "cards" | "table" | "default";
}

export function LoadingState({ rows = 4, variant = "default" }: LoadingStateProps) {
  if (variant === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border/30 bg-card p-6 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "table") {
    return (
      <div className="rounded-md border border-border/30 bg-card overflow-hidden">
        <div className="p-4 space-y-3">
          <Skeleton className="h-8 w-full" />
          {Array.from({ length: rows }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-accent animate-bounce [animation-delay:0ms]" />
        <div className="w-2.5 h-2.5 rounded-full bg-accent animate-bounce [animation-delay:150ms]" />
        <div className="w-2.5 h-2.5 rounded-full bg-accent animate-bounce [animation-delay:300ms]" />
      </div>
      <p className="text-sm text-muted-foreground">Cargando...</p>
    </div>
  );
}
