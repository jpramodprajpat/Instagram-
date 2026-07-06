import StoryCard from './StoryCard';

export default function StoryTray({ stories }) {
  const handleStoryClick = (_story) => {
    // TODO: open a full-screen story viewer once story playback is built
  };

  return (
    <div className="scrollbar-none flex gap-4 overflow-x-auto border border-hairline bg-surface px-4 py-4 sm:rounded-lg">
      {stories.map((story) => (
        <StoryCard key={story.id} story={story} onClick={handleStoryClick} />
      ))}
    </div>
  );
}
