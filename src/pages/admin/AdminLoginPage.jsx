import { motion as Motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { adminLogin } from '../../services/adminService';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { setSessionFromAuthResponse } = useAuth();

  const [form, setForm] = useState({ username: 'admin123', password: 'admin123' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const auth = await adminLogin(form);
      setSessionFromAuthResponse(auth);
      navigate('/admin');
    } catch (err) {
      setError(err?.response?.data?.message || 'Admin login failed.');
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
        className="card-surface w-full max-w-md space-y-5 rounded-2xl p-6"
      >
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold">Admin Console</h1>
          <p className="text-sm text-[color:var(--text-muted)]">
            Sign in to access the AI SQL dashboard.
          </p>
        </div>

        <label className="block space-y-2 text-sm">
          <span>Username</span>
          <input
            value={form.username}
            onChange={(event) => setForm((prev) => ({ ...prev, username: event.target.value }))}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
            autoComplete="username"
          />
        </label>

        <label className="block space-y-2 text-sm">
          <span>Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
            autoComplete="current-password"
          />
        </label>

        {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <button disabled={loading} className="w-full rounded-full bg-brand-500 px-4 py-3 font-semibold text-white disabled:opacity-60">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>

        <p className="text-sm text-[color:var(--text-muted)]">
          Regular user login? <Link to="/login" className="font-semibold text-brand-500 hover:text-brand-700">Login</Link>
        </p>
      </Motion.form>
    </main>
  );
}
