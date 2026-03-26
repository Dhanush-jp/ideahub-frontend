import { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { getUserIdeas } from '../services/ideaService';
import IdeaCard from '../components/IdeaCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function YourIdeasPage() {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getUserIdeas(user.id, 0, 30);
        setIdeas(data.items || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to fetch your ideas.');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [user.id]);

  if (loading) return <Loader label="Loading your ideas..." />;
  if (error) return <p className="text-sm text-red-500">{error}</p>;

  return (
    <section className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Your Ideas</h1>
      {ideas.length ? ideas.map((idea) => <IdeaCard key={idea.id} idea={idea} />) : (
        <EmptyState title="No ideas yet" description="Create your first idea to start validating with the community." />
      )}
    </section>
  );
}
