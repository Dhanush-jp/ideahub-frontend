import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import useAuth from '../hooks/useAuth';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    bio: '',
    avatarUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <Motion.form
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="card-surface w-full max-w-md space-y-4 rounded-2xl p-6"
      >
        <h1 className="font-display text-3xl font-bold">Create Account</h1>

        <input
          required
          minLength={3}
          maxLength={50}
          placeholder="Username"
          value={form.username}
          onChange={(event) => setForm((prev) => ({ ...prev, username: event.target.value }))}
          className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
        />
        <input
          type="email"
          required
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
        />
        <input
          type="password"
          required
          minLength={8}
          placeholder="Password"
          value={form.password}
          onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
          className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
        />
        <input
          placeholder="Bio"
          value={form.bio}
          onChange={(event) => setForm((prev) => ({ ...prev, bio: event.target.value }))}
          className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
        />
        <input
          placeholder="Avatar URL"
          value={form.avatarUrl}
          onChange={(event) => setForm((prev) => ({ ...prev, avatarUrl: event.target.value }))}
          className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
        />

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button disabled={loading} className="w-full rounded-full bg-brand-500 px-4 py-3 font-semibold text-white">
          {loading ? 'Creating account...' : 'Register'}
        </button>

        <p className="text-sm text-[color:var(--text-muted)]">
          Already have an account? <Link to="/login" className="font-semibold text-brand-700 dark:text-brand-300">Login</Link>
        </p>
      </Motion.form>
    </main>
  );
}
