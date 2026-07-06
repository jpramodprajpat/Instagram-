import { Link } from 'react-router-dom';
import { formatRelativeTime } from '../../utils/formatters';

export default function CommentItem({ comment }) {
  return (
    <div className="flex items-start gap-2 px-3 py-1 text-sm sm:px-4">
      <Link to={`/profile/${comment.user.username}`} className="font-semibold text-ink shrink-0">
        {comment.user.username}
      </Link>
      <p className="flex-1 text-ink">{comment.text}</p>
      <span className="shrink-0 text-[11px] text-ink-faint">{formatRelativeTime(comment.timestamp)}</span>
    </div>
  );
}
