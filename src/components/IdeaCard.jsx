import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/date';

export default function IdeaCard({ idea, onSaveToggle, onReactToggle }) {
  return (
    <Motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-surface rounded-2xl p-5 shadow-soft"
    >
      <div className="mb-3 flex items-center justify-between">
        <Link to={`/ideas/${idea.id}`} className="font-display text-xl font-semibold hover:text-brand-700 dark:hover:text-brand-300">
          {idea.title}
        </Link>
        <span className="rounded-full bg-[color:var(--surface-alt)] px-3 py-1 text-xs uppercase tracking-wide text-[color:var(--text-muted)]">
          {idea.visibility}
        </span>
      </div>

      <p className="mb-4 line-clamp-4 text-sm text-[color:var(--text-muted)]">{idea.description}</p>

      <div className="mb-4 text-xs text-[color:var(--text-muted)]">
        By <Link to={`/profile/${idea.authorId}`} className="font-semibold">@{idea.authorUsername}</Link> · {formatDate(idea.createdAt)}
      </div>

      <div className="mb-4">
        <span className="rounded-full bg-[color:var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[color:var(--text-muted)]">
          AI Score: {idea.aiScore ?? 'N/A'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => onReactToggle?.(idea)}
          className={`rounded-full px-3 py-2 ${idea.reactedByCurrentUser ? 'bg-brand-500 text-white' : 'border border-[var(--line)] text-[color:var(--text-muted)]'}`}
        >
          React {idea.reactionsCount}
        </button>

        <Link to={`/ideas/${idea.id}`} className="rounded-full border border-[var(--line)] px-3 py-2 text-[color:var(--text-muted)]">
          Comments {idea.commentsCount}
        </Link>

        <button
          type="button"
          onClick={() => onSaveToggle?.(idea)}
          className={`rounded-full px-3 py-2 ${idea.savedByCurrentUser ? 'bg-brand-700 text-white' : 'border border-[var(--line)] text-[color:var(--text-muted)]'}`}
        >
          {idea.savedByCurrentUser ? 'Saved' : 'Save'}
        </button>
      </div>
    </Motion.article>
  );
}
