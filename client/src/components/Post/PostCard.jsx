import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMessageCircle, FiSend, FiBookmark, FiMoreHorizontal } from 'react-icons/fi';
import LikeButton from './LikeButton';
import CommentSection from '../Comment/CommentSection';
import { formatCount, formatRelativeTime } from '../../utils/formatters';

/**
 * Full Instagram-style post card: header, image, actions, likes,
 * caption, comments preview, and an inline "add comment" input.
 */
export default function PostCard({ post }) {
  const [liked, setLiked] = useState(post.likedByMe);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [saved, setSaved] = useState(post.savedByMe);
  const [comments, setComments] = useState(post.comments);

  const handleToggleLike = () => {
    // TODO: call postsApi.likePost / unlikePost and reconcile on failure
    setLiked((prev) => !prev);
    setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleToggleSave = () => {
    // TODO: call postsApi.savePost / unsavePost
    setSaved((prev) => !prev);
  };

  const handleAddComment = (text) => {
    // TODO: call postsApi.addComment(post.id, text)
    const newComment = {
      id: `local-${Date.now()}`,
      user: { username: 'you', avatar: '' },
      text,
      timestamp: new Date().toISOString(),
    };
    setComments((prev) => [...prev, newComment]);
  };

  return (
    <article className="w-full border border-hairline bg-surface sm:rounded-lg">
      {/* Header */}
      <header className="flex items-center justify-between px-3 py-2.5 sm:px-4">
        <Link to={`/profile/${post.user.username}`} className="flex items-center gap-3">
          <img
            src={post.user.avatar}
            alt={post.user.username}
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="text-sm font-semibold text-ink">{post.user.username}</span>
        </Link>
        <button type="button" aria-label="Post options" className="text-ink hover:text-ink-soft">
          <FiMoreHorizontal size={20} />
        </button>
      </header>

      {/* Image */}
      <div className="aspect-square w-full bg-canvas">
        <img src={post.image} alt={post.caption} className="h-full w-full object-cover" loading="lazy" />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-3 pt-2.5 sm:px-4">
        <div className="flex items-center gap-4">
          <LikeButton liked={liked} onToggle={handleToggleLike} />
          <button type="button" aria-label="Comment on post" className="text-ink">
            <FiMessageCircle size={24} />
          </button>
          <button type="button" aria-label="Share post" className="text-ink">
            <FiSend size={22} />
          </button>
        </div>
        <button
          type="button"
          onClick={handleToggleSave}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved' : 'Save post'}
          className="text-ink"
        >
          <FiBookmark size={22} className={saved ? 'fill-ink' : ''} />
        </button>
      </div>

      {/* Likes count */}
      <div className="px-3 pt-2 text-sm font-semibold text-ink sm:px-4">
        {formatCount(likesCount)} {likesCount === 1 ? 'like' : 'likes'}
      </div>

      {/* Caption */}
      <div className="px-3 pt-1 text-sm text-ink sm:px-4">
        <Link to={`/profile/${post.user.username}`} className="mr-1.5 font-semibold">
          {post.user.username}
        </Link>
        <span>{post.caption}</span>
      </div>

      {/* Timestamp */}
      <div className="px-3 pt-1 pb-1 text-[11px] tracking-wide text-ink-faint uppercase sm:px-4">
        {formatRelativeTime(post.timestamp)}
      </div>

      {/* Comments */}
      <CommentSection comments={comments} onAddComment={handleAddComment} />
    </article>
  );
}
