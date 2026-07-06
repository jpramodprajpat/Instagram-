import { Link } from 'react-router-dom';
import { useState } from 'react';

/**
 * Compact horizontal user row: avatar, name/username, follow button.
 * Used in the Search page results and the Suggested Users rail.
 */
export default function ProfileCard({ user, showFollowButton = true }) {
  const [isFollowing, setIsFollowing] = useState(Boolean(user.isFollowing));

  const handleFollowToggle = () => {
    // TODO: call usersApi.followUser / unfollowUser
    setIsFollowing((prev) => !prev);
  };

  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <Link to={`/profile/${user.username}`} className="flex min-w-0 items-center gap-3">
        <img src={user.avatar} alt={user.username} className="h-11 w-11 shrink-0 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{user.username}</p>
          <p className="truncate text-sm text-ink-faint">{user.name}</p>
        </div>
      </Link>
      {showFollowButton && (
        <button
          type="button"
          onClick={handleFollowToggle}
          className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
            isFollowing ? 'bg-canvas text-ink' : 'bg-brand-blue text-white hover:bg-brand-blue-hover'
          }`}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
      )}
    </div>
  );
}
