import { motion as Motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { runAdminQuery } from '../../services/adminService';

export default function AdminDashboard() {
  const [question, setQuestion] = useState('');
  const [generatedSql, setGeneratedSql] = useState('');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const columns = useMemo(() => (rows.length > 0 ? Object.keys(rows[0]) : []), [rows]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setError('');
    try {
      const response = await runAdminQuery(question.trim());
      setGeneratedSql(response.generated_sql || response.generatedSql || '');
      setRows(response.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Query failed');
      setGeneratedSql('');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <Motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="card-surface relative overflow-hidden rounded-2xl p-6"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/15 via-sky-400/10 to-fuchsia-500/15 blur-2xl" />
        <div className="relative">
          <h1 className="font-display text-3xl font-bold">AI SQL Admin Console</h1>
          <p className="mt-2 text-sm text-[color:var(--text-muted)]">
            Ask in plain English. We generate a safe SELECT and execute it.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div className="flex items-center gap-3">
              <input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder='Examples: "show all users", "ideas with more than 10 likes"'
                className="w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 backdrop-blur"
              />
              <button
                type="submit"
                disabled={loading}
                className="shrink-0 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
              >
                {loading ? 'Running...' : 'Run'}
              </button>
            </div>
          </form>
        </div>
      </Motion.div>

      {error && <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {generatedSql && (
        <Motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="card-surface rounded-2xl p-6">
          <h2 className="text-lg font-semibold">Generated SQL</h2>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-[color:var(--surface-alt)] p-3 text-xs">{generatedSql}</pre>
        </Motion.div>
      )}

      <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="card-surface overflow-auto rounded-2xl p-6">
        <h2 className="mb-3 text-lg font-semibold">Results</h2>

        {loading && rows.length === 0 ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 w-1/3 rounded bg-white/10" />
            <div className="h-9 w-full rounded bg-white/10" />
            <div className="h-9 w-full rounded bg-white/10" />
            <div className="h-9 w-full rounded bg-white/10" />
          </div>
        ) : rows.length === 0 ? (
          <p className="text-sm text-[color:var(--text-muted)]">No rows returned</p>
        ) : (
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column} className="border-b border-[var(--line)] px-3 py-2 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <Motion.tr
                  key={rowIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: rowIndex * 0.01 }}
                >
                  {columns.map((column) => (
                    <td key={`${rowIndex}-${column}`} className="border-b border-[var(--line)] px-3 py-2">
                      {String(row[column] ?? '')}
                    </td>
                  ))}
                </Motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </Motion.div>
    </section>
  );
}
