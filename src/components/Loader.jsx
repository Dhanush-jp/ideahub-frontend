export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center py-10 text-sm text-[color:var(--text-muted)]">
      <div className="mr-3 h-4 w-4 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      {label}
    </div>
  );
}
