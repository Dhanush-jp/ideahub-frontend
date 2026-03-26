export default function EmptyState({ title, description }) {
  return (
    <div className="card-surface rounded-2xl p-8 text-center">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-[color:var(--text-muted)]">{description}</p>
    </div>
  );
}
