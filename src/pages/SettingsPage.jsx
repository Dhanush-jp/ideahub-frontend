import useTheme from '../hooks/useTheme';
import useAuth from '../hooks/useAuth';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <section className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Settings</h1>

      <article className="card-surface rounded-2xl p-6">
        <h2 className="text-lg font-semibold">Appearance</h2>
        <p className="mt-1 text-sm text-[color:var(--text-muted)]">Switch between light and dark modes.</p>
        <button onClick={toggleTheme} className="mt-4 rounded-full border border-[var(--line)] px-4 py-2">
          Current theme: {theme}. Toggle
        </button>
      </article>

      <article className="card-surface rounded-2xl p-6">
        <h2 className="text-lg font-semibold">Account</h2>
        <p className="mt-1 text-sm text-[color:var(--text-muted)]">Signed in as {user?.email}</p>
      </article>
    </section>
  );
}
