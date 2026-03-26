export default function FeedSkeleton({ count = 6 }) {
  return (
    <div className="animate-pulse grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="card-surface rounded-2xl p-5 shadow-soft"
          aria-hidden="true"
        >
          <div className="h-5 w-2/3 rounded bg-white/10" />
          <div className="mt-3 h-3 w-full rounded bg-white/10" />
          <div className="mt-2 h-3 w-11/12 rounded bg-white/10" />
          <div className="mt-2 h-3 w-9/12 rounded bg-white/10" />

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="h-3 w-1/2 rounded bg-white/10" />
            <div className="h-9 w-20 rounded-full bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

