import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getIdeaById } from '../services/ideaService';
import { addComment, getComments, reactToIdea, removeReaction, saveIdea, unsaveIdea } from '../services/interactionService';
import Loader from '../components/Loader';
import { formatDate } from '../utils/date';

export default function IdeaDetailsPage() {
  const { id } = useParams();
  const [idea, setIdea] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadIdeaData() {
    try {
      const [ideaData, commentData] = await Promise.all([getIdeaById(id), getComments(id)]);
      setIdea(ideaData);
      setComments(commentData || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load idea.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIdeaData();
  }, [id]);

  async function handleReact() {
    if (!idea) return;
    if (idea.reactedByCurrentUser) await removeReaction(idea.id);
    else await reactToIdea({ ideaId: idea.id, type: 'LIKE' });
    await loadIdeaData();
  }

  async function handleSave() {
    if (!idea) return;
    if (idea.savedByCurrentUser) await unsaveIdea(idea.id);
    else await saveIdea(idea.id);
    await loadIdeaData();
  }

  async function handleCommentSubmit(event) {
    event.preventDefault();
    if (!commentText.trim()) return;
    await addComment({ ideaId: Number(id), content: commentText.trim() });
    setCommentText('');
    await loadIdeaData();
  }

  if (loading) return <Loader label="Loading idea..." />;
  if (error) return <p className="text-sm text-red-500">{error}</p>;

  return (
    <section className="space-y-6">
      <article className="card-surface rounded-2xl p-6">
        <h1 className="font-display text-3xl font-bold">{idea.title}</h1>
        <p className="mt-4 whitespace-pre-wrap text-[color:var(--text-muted)]">{idea.description}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[color:var(--text-muted)]">
          <span>By @{idea.authorUsername}</span>
          <span>{formatDate(idea.createdAt)}</span>
          <span>Visibility: {idea.visibility}</span>
        </div>

        <div className="mt-5 flex gap-2 text-sm">
          <button type="button" onClick={handleReact} className="rounded-full border border-[var(--line)] px-4 py-2">
            {idea.reactedByCurrentUser ? 'Remove Reaction' : 'React'} ({idea.reactionsCount})
          </button>
          <button type="button" onClick={handleSave} className="rounded-full border border-[var(--line)] px-4 py-2">
            {idea.savedByCurrentUser ? 'Unsave' : 'Save'}
          </button>
        </div>
      </article>

      <section className="card-surface rounded-2xl p-6">
        <h2 className="font-display text-2xl font-semibold">Comments ({idea.commentsCount})</h2>

        <form onSubmit={handleCommentSubmit} className="mt-4 space-y-3">
          <textarea
            required
            minLength={1}
            maxLength={1000}
            rows={4}
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
            placeholder="Share your feedback"
          />
          <button className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white">Add comment</button>
        </form>

        <div className="mt-6 space-y-3">
          {comments.map((comment) => (
            <article key={comment.id} className="rounded-xl border border-[var(--line)] p-4 text-sm">
              <p>{comment.content}</p>
              <p className="mt-2 text-xs text-[color:var(--text-muted)]">@{comment.authorUsername} · {formatDate(comment.createdAt)}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
