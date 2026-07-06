import { NavLink } from 'react-router-dom';
import { FiHome, FiSearch, FiPlusSquare, FiUser } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';

const linkClass = ({ isActive }) => `flex flex-1 items-center justify-center py-2.5 ${isActive ? 'text-ink' : 'text-ink-faint'}`;

export default function BottomNav({ onCreateClick }) {
  const { user } = useAuth();

  return (
    <nav className="fixed bottom-0 left-0 z-30 flex w-full border-t border-hairline bg-surface md:hidden">
      <NavLink to="/" end className={linkClass}>
        <FiHome size={24} />
      </NavLink>
      <NavLink to="/search" className={linkClass}>
        <FiSearch size={24} />
      </NavLink>
      <button type="button" onClick={onCreateClick} className="flex flex-1 items-center justify-center py-2.5 text-ink-faint">
        <FiPlusSquare size={24} />
      </button>
      <NavLink to={user ? `/profile/${user.username}` : '/login'} className={linkClass}>
        <FiUser size={24} />
      </NavLink>
    </nav>
  );
}
