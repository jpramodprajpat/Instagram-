import { FiHeart } from 'react-icons/fi';

/**
 * Controlled like button. Parent owns the `liked` state so it can sync
 * with optimistic updates against postsApi.likePost / unlikePost later.
 */
export default function LikeButton({ liked, onToggle, size = 24 }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={liked}
      aria-label={liked ? 'Unlike post' : 'Like post'}
      className="transition-transform active:scale-90"
    >
      <FiHeart
        size={size}
        className={liked ? 'fill-brand-red text-brand-red' : 'text-ink'}
        strokeWidth={liked ? 0 : 1.8}
      />
    </button>
  );
}
