import { motion as Motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

export default function FeedPostCard({ idea, variants }) {
  const [liked, setLiked] = useState(Boolean(idea?.reactedByCurrentUser));
  const [likesCount, setLikesCount] = useState(Number(idea?.likesCount ?? 0));

  const href = useMemo(() => `/ideas/${idea.id}`, [idea.id]);
  const authorHref = useMemo(() => `/profile/${idea.authorId}`, [idea.authorId]);

  useEffect(() => {
    setLiked(Boolean(idea?.reactedByCurrentUser));
    setLikesCount(Number(idea?.likesCount ?? 0));
  }, [idea?.likesCount, idea?.reactedByCurrentUser]);

  return (
    <Motion.article
      variants={variants}
      whileHover={{ scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="card-surface rounded-2xl p-5 shadow-soft"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link to={href} className="block font-display text-lg font-semibold hover:text-brand-500">
            {idea.title}
          </Link>
          <p className="mt-2 line-clamp-3 text-sm text-[color:var(--text-muted)]">{idea.description}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-xs text-[color:var(--text-muted)]">
          By{' '}
          <Link to={authorHref} className="font-semibold hover:text-brand-500">
            @{idea.authorUsername}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => {
            setLiked((prev) => {
              const next = !prev;
              setLikesCount((c) => Math.max(0, c + (next ? 1 : -1)));
              return next;
            });
          }}
          className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
            liked ? 'bg-brand-500 text-white' : 'border border-[var(--line)] text-[color:var(--text-muted)] hover:bg-[color:var(--surface-alt)]'
          }`}
          aria-pressed={liked}
        >
          Like {likesCount}
        </button>
      </div>
    </Motion.article>
  );
}
