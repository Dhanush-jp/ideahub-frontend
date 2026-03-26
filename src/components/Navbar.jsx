import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/trending', label: 'Trending' },
  { to: '/activity', label: 'Activity' },
  { to: '/your-ideas', label: 'Your Ideas' },
  { to: '/create', label: 'Create' },
  { to: '/settings', label: 'Settings' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:var(--surface)]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="font-display text-2xl font-bold tracking-tight text-brand-700 dark:text-brand-300">
          IdeaHub
        </Link>

        <nav className="flex flex-wrap items-center gap-2 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 transition ${
                  isActive
                    ? 'bg-brand-500 text-white'
                    : 'text-[color:var(--text-muted)] hover:bg-[color:var(--surface-alt)] hover:text-[color:var(--text)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link className="text-sm text-[color:var(--text-muted)] hover:text-[color:var(--text)]" to={`/profile/${user?.id}`}>
            @{user?.username}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-[var(--line)] px-3 py-2 text-sm text-[color:var(--text-muted)] hover:bg-[color:var(--surface-alt)]"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
