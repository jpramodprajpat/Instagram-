// Mock data — replace with real API responses once the backend is connected.
// Shapes here intentionally mirror what the REST API in services/api.js will return.

export const mockCurrentUser = {
  id: 'u1',
  username: 'jane.codes',
  name: 'Jane Cooper',
  avatar: 'https://i.pravatar.cc/150?img=47',
  bio: 'Frontend engineer. Coffee-powered. Building things that live on the internet ☕️',
  followersCount: 1284,
  followingCount: 312,
  postsCount: 3,
};

export const mockUsers = [
  {
    id: 'u2',
    username: 'marcus.dev',
    name: 'Marcus Lee',
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: 'Full-stack developer | Open source contributor',
    followersCount: 892,
    followingCount: 210,
    postsCount: 12,
    isFollowing: false,
  },
  {
    id: 'u3',
    username: 'aria.designs',
    name: 'Aria Patel',
    avatar: 'https://i.pravatar.cc/150?img=32',
    bio: 'Product designer ✨ Sharing UI experiments',
    followersCount: 4501,
    followingCount: 180,
    postsCount: 47,
    isFollowing: true,
  },
  {
    id: 'u4',
    username: 'devon.travels',
    name: 'Devon Brooks',
    avatar: 'https://i.pravatar.cc/150?img=15',
    bio: 'Exploring one city at a time 🌍',
    followersCount: 2310,
    followingCount: 540,
    postsCount: 89,
    isFollowing: false,
  },
  {
    id: 'u5',
    username: 'lena.reads',
    name: 'Lena Wu',
    avatar: 'https://i.pravatar.cc/150?img=25',
    bio: 'Books, tea, and quiet mornings',
    followersCount: 673,
    followingCount: 402,
    postsCount: 21,
    isFollowing: false,
  },
];

export const mockStories = [
  { id: 's1', user: mockCurrentUser, viewed: false, isOwn: true },
  { id: 's2', user: mockUsers[0], viewed: false },
  { id: 's3', user: mockUsers[1], viewed: false },
  { id: 's4', user: mockUsers[2], viewed: true },
  { id: 's5', user: mockUsers[3], viewed: true },
];

export const mockComments = [
  {
    id: 'c1',
    user: mockUsers[1],
    text: 'This is absolutely gorgeous! 😍',
    timestamp: '2026-07-05T10:00:00Z',
  },
  {
    id: 'c2',
    user: mockUsers[2],
    text: 'Need to visit this place asap',
    timestamp: '2026-07-05T11:30:00Z',
  },
];

export const mockPosts = [
  {
    id: 'p1',
    user: mockUsers[0],
    image: 'https://picsum.photos/seed/post1/600/600',
    caption: 'Golden hour never disappoints 🌅 #photography #sunset',
    likesCount: 342,
    likedByMe: false,
    savedByMe: false,
    comments: mockComments,
    timestamp: '2026-07-05T08:15:00Z',
  },
  {
    id: 'p2',
    user: mockUsers[2],
    image: 'https://picsum.photos/seed/post2/600/600',
    caption: 'New workspace setup finally done ✨',
    likesCount: 128,
    likedByMe: true,
    savedByMe: false,
    comments: [mockComments[0]],
    timestamp: '2026-07-04T18:40:00Z',
  },
  {
    id: 'p3',
    user: mockUsers[3],
    image: 'https://picsum.photos/seed/post3/600/600',
    caption: 'Streets of Lisbon 🇵🇹',
    likesCount: 891,
    likedByMe: false,
    savedByMe: true,
    comments: [],
    timestamp: '2026-07-03T09:05:00Z',
  },
];

export const mockProfilePosts = [
  { id: 'pp1', image: 'https://picsum.photos/seed/grid1/400/400', likesCount: 210, commentsCount: 12 },
  { id: 'pp2', image: 'https://picsum.photos/seed/grid2/400/400', likesCount: 98, commentsCount: 4 },
  { id: 'pp3', image: 'https://picsum.photos/seed/grid3/400/400', likesCount: 452, commentsCount: 30 },
  { id: 'pp4', image: 'https://picsum.photos/seed/grid4/400/400', likesCount: 76, commentsCount: 2 },
  { id: 'pp5', image: 'https://picsum.photos/seed/grid5/400/400', likesCount: 301, commentsCount: 18 },
  { id: 'pp6', image: 'https://picsum.photos/seed/grid6/400/400', likesCount: 145, commentsCount: 9 },
];
