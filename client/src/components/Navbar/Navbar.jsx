import { Link } from 'react-router-dom';
import { FiHeart, FiPlusSquare } from 'react-icons/fi';

/**
 * Sticky top bar for small screens. On desktop, navigation lives in
 * the Sidebar instead — Instagram's own layout switches the same way.
 */
export default function Navbar({ onCreateClick }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-hairline bg-surface px-4 py-2.5 md:hidden">
      <Link to="/" className="text-xl font-semibold tracking-tight text-ink">
        Instagram
      </Link>
      <div className="flex items-center gap-4">
        <button type="button" onClick={onCreateClick} aria-label="Create post" className="text-ink">
          <FiPlusSquare size={24} />
        </button>
        <button type="button" aria-label="Notifications" className="text-ink">
          <FiHeart size={24} />
        </button>
      </div>
    </header>
  );
}
