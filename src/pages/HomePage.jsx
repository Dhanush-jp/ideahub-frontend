import { motion as Motion } from 'framer-motion';
import { useMemo } from 'react';
import FeedPostCard from '../components/FeedPostCard';
import FeedSkeleton from '../components/FeedSkeleton';
import EmptyState from '../components/EmptyState';
import usePaginatedIdeas from '../hooks/usePaginatedIdeas';
import { getPosts } from '../services/ideaService';

export default function HomePage() {
  const loader = useMemo(() => (page) => getPosts(page, 10), []);
  const { data, loading, hasMore, loadMore, error } = usePaginatedIdeas(loader, []);

  const listVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.08 },
      },
    }),
    []
  );

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 14, filter: 'blur(2px)' },
      show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: 'easeOut' } },
    }),
    []
  );

  return (
    <section className="space-y-6">
      <Motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="card-surface relative overflow-hidden rounded-3xl p-8"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 via-sky-400/10 to-fuchsia-500/20 blur-2xl" />
        <div className="relative">
          <h1 className="font-display text-4xl font-bold">Global Feed</h1>
          <p className="mt-2 max-w-2xl text-sm text-[color:var(--text-muted)]">
            Discover startup ideas from the whole community. Glass interactions, instant vibes.
          </p>
        </div>
      </Motion.header>

      {error && <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {loading && data.length === 0 && <FeedSkeleton count={9} />}

      {!loading && data.length === 0 && (
        <EmptyState title="No posts yet" description="Be the first to publish an idea and kick off the feed." />
      )}

      {data.length > 0 && (
        <Motion.div variants={listVariants} initial="hidden" animate="show" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((idea) => (
            <FeedPostCard key={idea.id} idea={idea} variants={itemVariants} />
          ))}
        </Motion.div>
      )}

      {loading && data.length > 0 && <FeedSkeleton count={3} />}

      {hasMore && !loading && (
        <button
          type="button"
          onClick={loadMore}
          className="mx-auto block rounded-full border border-[var(--line)] bg-white/0 px-6 py-2 text-sm backdrop-blur hover:bg-[color:var(--surface-alt)]"
        >
          Load more
        </button>
      )}
    </section>
  );
}
