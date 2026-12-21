export function BentoCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 transition hover:border-neutral-600 ${className}`}
    >
      {children}
    </div>
  );
}