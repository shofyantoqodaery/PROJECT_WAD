import { Button } from "@/components/ui/button";

export function LoadingMessage({ children = "Memuat data..." }) {
  return (
    <p role="status" className="rounded-lg bg-secondary p-10 text-center text-muted-foreground">
      {children}
    </p>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-800"
    >
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
          Coba lagi
        </Button>
      )}
    </div>
  );
}
