import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiSearch, FiPlusSquare, FiUser, FiHeart, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import ConfirmationModal from '../Modal/ConfirmationModal';

const navItemClass = ({ isActive }) =>
  `flex items-center gap-4 rounded-lg px-3 py-3 text-base transition-colors hover:bg-canvas ${
    isActive ? 'font-semibold text-ink' : 'text-ink'
  }`;

/**
 * Desktop-only left navigation rail. Hidden below `md` in favor of
 * Navbar + BottomNav.
 */
export default function Sidebar({ onCreateClick }) {
  const { user, logout } = useAuth();
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  return (
    <>
      <aside className="fixed top-0 left-0 hidden h-screen w-64 flex-col border-r border-hairline bg-surface px-3 py-8 md:flex">
        <NavLink to="/" className="mb-8 px-3 text-2xl font-semibold tracking-tight text-ink">
          Instagram
        </NavLink>

        <nav className="flex flex-1 flex-col gap-1">
          <NavLink to="/" end className={navItemClass}>
            <FiHome size={24} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/search" className={navItemClass}>
            <FiSearch size={24} />
            <span>Search</span>
          </NavLink>
          <button
            type="button"
            onClick={onCreateClick}
            className="flex items-center gap-4 rounded-lg px-3 py-3 text-base text-ink hover:bg-canvas"
          >
            <FiPlusSquare size={24} />
            <span>Create</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-4 rounded-lg px-3 py-3 text-base text-ink hover:bg-canvas"
          >
            <FiHeart size={24} />
            <span>Notifications</span>
          </button>
          {user && (
            <NavLink to={`/profile/${user.username}`} className={navItemClass}>
              <FiUser size={24} />
              <span>Profile</span>
            </NavLink>
          )}
        </nav>

        {user && (
          <button
            type="button"
            onClick={() => setConfirmLogoutOpen(true)}
            className="flex items-center gap-4 rounded-lg px-3 py-3 text-base text-ink hover:bg-canvas"
          >
            <FiLogOut size={24} />
            <span>Log out</span>
          </button>
        )}
      </aside>

      <ConfirmationModal
        isOpen={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        onConfirm={logout}
        title="Log out?"
        description="You'll need to sign back in to access your account."
        confirmLabel="Log out"
      />
    </>
  );
}
