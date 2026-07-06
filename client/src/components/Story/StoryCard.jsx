import { FiPlus } from 'react-icons/fi';

/**
 * A single story bubble. `viewed` stories get a muted gray ring instead
 * of the gradient, matching Instagram's convention.
 */
export default function StoryCard({ story, onClick }) {
  const ringClass = story.viewed ? 'bg-hairline' : 'story-ring';

  return (
    <button
      type="button"
      onClick={() => onClick?.(story)}
      className="flex w-16 shrink-0 flex-col items-center gap-1"
    >
      <div className={`relative rounded-full p-[2px] ${ringClass}`}>
        <div className="rounded-full bg-surface p-[2px]">
          <img
            src={story.user.avatar}
            alt={story.user.username}
            className="h-14 w-14 rounded-full object-cover"
          />
        </div>
        {story.isOwn && (
          <span className="absolute right-0 bottom-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-surface bg-brand-blue text-white">
            <FiPlus size={12} />
          </span>
        )}
      </div>
      <span className="w-full truncate text-center text-xs text-ink">
        {story.isOwn ? 'Your story' : story.user.username}
      </span>
    </button>
  );
}
