import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile } from '../services/userService';
import { followUser, unfollowUser } from '../services/interactionService';
import useAuth from '../hooks/useAuth';
import Loader from '../components/Loader';

export default function ProfilePage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true);
      try {
        const data = await getUserProfile(id);
        setProfile(data);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load profile.');
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [id]);

  async function handleFollow() {
    await followUser(Number(id));
  }

  async function handleUnfollow() {
    await unfollowUser(Number(id));
  }

  if (loading) return <Loader label="Loading profile..." />;
  if (error) return <p className="text-sm text-red-500">{error}</p>;

  const isSelf = Number(id) === user.id;

  return (
    <section className="card-surface rounded-2xl p-8">
      <h1 className="font-display text-3xl font-bold">@{profile.username}</h1>
      <p className="mt-2 text-[color:var(--text-muted)]">{profile.bio || 'No bio yet.'}</p>
      <div className="mt-6 flex gap-6 text-sm">
        <span><strong>{profile.followersCount}</strong> followers</span>
        <span><strong>{profile.ideasCount}</strong> ideas</span>
      </div>

      {!isSelf && (
        <div className="mt-6 flex gap-3">
          <button onClick={handleFollow} className="rounded-full bg-brand-500 px-4 py-2 text-white">Follow</button>
          <button onClick={handleUnfollow} className="rounded-full border border-[var(--line)] px-4 py-2">Unfollow</button>
        </div>
      )}
    </section>
  );
}
