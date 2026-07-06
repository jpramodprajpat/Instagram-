import { useState } from 'react';
import CommentItem from './CommentItem';

/**
 * Shows up to 2 most recent comments with a "view all" link, plus an
 * input to add a new one. Full comment threads would live on a post
 * detail view — out of scope for this mock-data pass.
 */
export default function CommentSection({ comments, onAddComment }) {
  const [draft, setDraft] = useState('');
  const previewComments = comments.slice(-2);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAddComment(trimmed);
    setDraft('');
  };

  return (
    <div className="pb-2">
      {comments.length > 2 && (
        <button type="button" className="px-3 pt-1 text-sm text-ink-faint sm:px-4">
          View all {comments.length} comments
        </button>
      )}

      {previewComments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}

      <form onSubmit={handleSubmit} className="mt-1 flex items-center gap-2 border-t border-hairline-soft px-3 pt-2.5 sm:px-4">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a comment…"
          className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="text-sm font-semibold text-brand-blue disabled:opacity-40"
        >
          Post
        </button>
      </form>
    </div>
  );
}
