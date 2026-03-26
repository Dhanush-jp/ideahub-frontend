import { motion as Motion } from 'framer-motion';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import FeedSkeleton from '../components/FeedSkeleton';
import EmptyState from '../components/EmptyState';
import usePaginatedIdeas from '../hooks/usePaginatedIdeas';
import { getTrending } from '../services/ideaService';
import { formatDate } from '../utils/date';

export default function TrendingPage() {
  const loader = useMemo(() => (page) => getTrending(page, 10), []);
  const { data, loading, hasMore, loadMore, error } = usePaginatedIdeas(loader, []);

  const listVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: { staggerChildren: 0.07, delayChildren: 0.07 },
      },
    }),
    []
  );

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 14, filter: 'blur(2px)' },
      show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.3, ease: 'easeOut' } },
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
          <h1 className="font-display text-4xl font-bold">Trending</h1>
          <p className="mt-2 max-w-2xl text-sm text-[color:var(--text-muted)]">Ranked by LIKEs and recency.</p>
        </div>
      </Motion.header>

      {error && <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {loading && data.length === 0 && <FeedSkeleton count={9} />}

      {!loading && data.length === 0 && (
        <EmptyState title="No trending posts yet" description="When ideas start getting likes, they will show up here." />
      )}

      {data.length > 0 && (
        <Motion.div variants={listVariants} initial="hidden" animate="show" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((idea) => {
            const likesCount = idea.likesCount ?? idea.reactionsCount ?? 0;
            return (
              <Motion.article
                key={idea.id}
                variants={itemVariants}
                whileHover={{ scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="card-surface rounded-2xl p-5 shadow-soft"
              >
                <div className="min-w-0">
                  <Link to={`/ideas/${idea.id}`} className="block font-display text-lg font-semibold hover:text-brand-500">
                    {idea.title}
                  </Link>
                  <p className="mt-2 line-clamp-3 text-sm text-[color:var(--text-muted)]">{idea.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="text-xs text-[color:var(--text-muted)]">
                    By{' '}
                    <Link to={`/profile/${idea.authorId}`} className="font-semibold hover:text-brand-500">
                      @{idea.authorUsername}
                    </Link>
                  </div>
                  <div className="text-xs font-semibold text-[color:var(--text-muted)]">{formatDate(idea.createdAt)}</div>
                </div>

                <div className="mt-3">
                  <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-[color:var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[color:var(--text-muted)]">
                    Likes {likesCount}
                  </span>
                </div>
              </Motion.article>
            );
          })}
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
