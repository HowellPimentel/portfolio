export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded border border-surface-2 px-2 py-0.5 text-sm text-fg">
      {children}
    </span>
  );
}
