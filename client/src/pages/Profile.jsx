import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiGrid, FiBookmark, FiHeart } from 'react-icons/fi';
import Loader from '../components/Loader/Loader';
import { useAuth } from '../hooks/useAuth';
import { mockCurrentUser, mockProfilePosts, mockUsers } from '../utils/mockData';
import { formatCount } from '../utils/formatters';

export default function Profile() {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('posts');
  const [isLoading, setIsLoading] = useState(true);

  const isOwnProfile = currentUser?.username === username;

  useEffect(() => {
    setIsLoading(true);
    // TODO: replace with usersApi.getUserByUsername(username)
    const timer = setTimeout(() => {
      const found =
        [mockCurrentUser, ...mockUsers].find((u) => u.username === username) || mockCurrentUser;
      setProfile(found);
      setPosts(mockProfilePosts);
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [username]);

  if (isLoading || !profile) return <Loader fullScreen />;

  return (
    <div className="flex flex-col gap-8 px-4">
      {/* Header */}
      <header className="flex flex-col items-center gap-6 pt-4 sm:flex-row sm:items-start sm:gap-12">
        <img
          src={profile.avatar}
          alt={profile.username}
          className="h-24 w-24 rounded-full object-cover sm:h-36 sm:w-36"
        />
        <div className="flex flex-1 flex-col items-center gap-4 sm:items-start">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-normal text-ink">{profile.username}</h1>
            {isOwnProfile ? (
              <Link
                to="/edit-profile"
                className="rounded-lg bg-canvas px-4 py-1.5 text-sm font-semibold text-ink hover:bg-hairline-soft"
              >
                Edit profile
              </Link>
            ) : (
              <button
                type="button"
                className="rounded-lg bg-brand-blue px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-blue-hover"
              >
                Follow
              </button>
            )}
          </div>

          <div className="flex gap-8 text-sm text-ink">
            <span>
              <strong>{profile.postsCount}</strong> posts
            </span>
            <span>
              <strong>{formatCount(profile.followersCount)}</strong> followers
            </span>
            <span>
              <strong>{formatCount(profile.followingCount)}</strong> following
            </span>
          </div>

          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-ink">{profile.name}</p>
            <p className="text-sm text-ink-soft">{profile.bio}</p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex justify-center gap-10 border-t border-hairline text-xs font-semibold tracking-wide text-ink-faint uppercase">
        <button
          type="button"
          onClick={() => setActiveTab('posts')}
          className={`flex items-center gap-1.5 border-t-2 py-3 ${
            activeTab === 'posts' ? 'border-ink text-ink' : 'border-transparent'
          }`}
        >
          <FiGrid size={12} /> Posts
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('saved')}
          className={`flex items-center gap-1.5 border-t-2 py-3 ${
            activeTab === 'saved' ? 'border-ink text-ink' : 'border-transparent'
          }`}
        >
          <FiBookmark size={12} /> Saved
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-1 pb-8 sm:gap-4">
        {posts.map((post) => (
          <div key={post.id} className="group relative aspect-square cursor-pointer overflow-hidden bg-canvas">
            <img src={post.image} alt="" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 hidden items-center justify-center gap-6 bg-black/40 text-white group-hover:flex">
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <FiHeart className="fill-white" size={18} /> {formatCount(post.likesCount)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
