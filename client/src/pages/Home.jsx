import { useEffect, useState } from 'react';
import StoryTray from '../components/Story/StoryTray';
import PostCard from '../components/Post/PostCard';
import SuggestedUsers from '../components/ProfileCard/SuggestedUsers';
import Loader from '../components/Loader/Loader';
import { mockPosts, mockStories, mockUsers } from '../utils/mockData';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO: replace with postsApi.getFeed()
    const timer = setTimeout(() => {
      setPosts(mockPosts);
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex justify-center gap-8 px-0 sm:px-4">
      <div className="flex w-full max-w-[470px] flex-col gap-4">
        <StoryTray stories={mockStories} />

        {isLoading ? (
          <Loader fullScreen />
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>

      <aside className="hidden w-72 shrink-0 pt-4 lg:block">
        <SuggestedUsers users={mockUsers} />
      </aside>
    </div>
  );
}
