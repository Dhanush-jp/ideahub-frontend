import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createIdea } from '../services/ideaService';

export default function CreateIdeaPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    visibility: 'PUBLIC',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const created = await createIdea(form);
      navigate(`/ideas/${created.id}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to create idea.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mx-auto max-w-3xl">
      <form onSubmit={handleSubmit} className="card-surface space-y-5 rounded-2xl p-6">
        <h1 className="font-display text-3xl font-bold">Create Idea</h1>

        <label className="block space-y-2">
          <span className="text-sm">Title</span>
          <input
            required
            minLength={5}
            maxLength={140}
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm">Description</span>
          <textarea
            required
            minLength={20}
            maxLength={10000}
            rows={10}
            value={form.description}
            onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm">Visibility</span>
          <select
            value={form.visibility}
            onChange={(event) => setForm((prev) => ({ ...prev, visibility: event.target.value }))}
            className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3"
          >
            <option value="PUBLIC">Public</option>
            <option value="PRIVATE">Private</option>
          </select>
        </label>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button disabled={saving} className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white disabled:opacity-60">
          {saving ? 'Publishing...' : 'Publish idea'}
        </button>
      </form>
    </section>
  );
}
