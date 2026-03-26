import { useEffect, useState } from 'react';
import { getActivity } from '../services/interactionService';
import IdeaCard from '../components/IdeaCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function ActivityPage() {
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchActivity() {
      setLoading(true);
      try {
        const data = await getActivity();
        setActivity(data);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load activity.');
      } finally {
        setLoading(false);
      }
    }

    fetchActivity();
  }, []);

  if (loading) return <Loader label="Loading activity..." />;
  if (error) return <p className="text-sm text-red-500">{error}</p>;

  return (
    <section className="space-y-8">
      <h1 className="font-display text-3xl font-bold">Your Activity</h1>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Liked Ideas</h2>
        <div className="space-y-4">
          {activity?.likedIdeas?.length
            ? activity.likedIdeas.map((idea) => <IdeaCard key={idea.id} idea={idea} />)
            : <EmptyState title="No liked ideas" description="React to an idea and it will appear here." />}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Commented Ideas</h2>
        <div className="space-y-3">
          {activity?.commentedIdeas?.length ? activity.commentedIdeas.map((comment) => (
            <article key={comment.id} className="card-surface rounded-xl p-4 text-sm">
              <p className="text-[color:var(--text)]">{comment.content}</p>
              <p className="mt-2 text-xs text-[color:var(--text-muted)]">Idea #{comment.ideaId}</p>
            </article>
          )) : <EmptyState title="No comments yet" description="Join the discussion to populate this section." />}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Saved Ideas</h2>
        <div className="space-y-4">
          {activity?.savedIdeas?.length
            ? activity.savedIdeas.map((idea) => <IdeaCard key={idea.id} idea={idea} />)
            : <EmptyState title="No saved ideas" description="Save ideas to bookmark them for later." />}
        </div>
      </div>
    </section>
  );
}
