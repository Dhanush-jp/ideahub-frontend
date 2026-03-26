import useTheme from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-full border border-[var(--line)] px-3 py-2 text-xs font-semibold uppercase tracking-widest text-[color:var(--text-muted)]"
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}
