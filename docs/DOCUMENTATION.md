# Instagram Clone — Frontend Documentation

This explains how the frontend is built, so you can build the Node/Express/MongoDB
backend without having to read every file. It's organized backend-first: what
the frontend expects to call, what shape of data it expects back, and where
each piece of that lives in the code.

---

## 1. Big picture

- The frontend is **fully functional today** using mock data (`src/utils/mockData.js`)
  and a mock auth flow (`src/context/AuthContext.jsx`). There is no real network
  traffic yet.
- Every place that *will* eventually talk to your backend goes through
  **one file**: `src/services/api.js`. That file already defines every
  endpoint, HTTP verb, and payload shape the frontend needs — none of it is
  implemented (no bodies call real logic), but the contract is fixed.
- **Your job as backend developer**: make Express routes that match the
  paths/verbs in `api.js`, and return JSON shaped like the objects in
  `mockData.js`. Once that's true, the frontend "TODO" call-sites (listed in
  section 5) get uncommented and everything connects.

---

## 2. Folder structure

```
client/src/
├── components/       # Presentational building blocks, no routing/page logic
│   ├── Navbar/         Navbar.jsx (mobile top bar), BottomNav.jsx (mobile tab bar)
│   ├── Sidebar/        Sidebar.jsx (desktop left nav)
│   ├── Post/           PostCard.jsx, LikeButton.jsx
│   ├── Story/          StoryTray.jsx, StoryCard.jsx
│   ├── Comment/        CommentSection.jsx, CommentItem.jsx
│   ├── ProfileCard/    ProfileCard.jsx (user row), SuggestedUsers.jsx
│   ├── Modal/          Modal.jsx (base), ConfirmationModal.jsx, CreatePostModal.jsx
│   ├── Toast/          Toast.jsx (single notification)
│   ├── ImagePreview/   ImagePreview.jsx
│   ├── Loader/         Loader.jsx (spinner)
│   └── Common/         ProtectedRoute.jsx (auth guard)
│
├── layouts/
│   ├── MainLayout.jsx   Sidebar + Navbar + BottomNav + <Outlet/> — wraps all authenticated pages
│   └── AuthLayout.jsx   Centered single-column shell — wraps Login/Register
│
├── pages/              One component per route (see routing table below)
│
├── context/
│   ├── AuthContext.jsx   Holds the logged-in user; mock login/register/logout
│   └── ToastContext.jsx  Global toast notification queue
│
├── hooks/
│   ├── useAuth.js         Reads AuthContext
│   ├── useToast.js        Reads ToastContext
│   └── useClickOutside.js Generic outside-click detector (used by Modal)
│
├── services/
│   └── api.js            Axios instance + every API function (see section 4)
│
├── utils/
│   ├── mockData.js        Fake users/posts/stories/comments — doubles as your schema reference
│   └── formatters.js      formatRelativeTime, formatCount, createImagePreview
│
├── routes.jsx            All <Route> definitions in one place
└── App.jsx               Wraps AppRoutes in AuthProvider + ToastProvider
```

---

## 3. Routing map

Defined in `src/routes.jsx`.

| Path                  | Page               | Layout       | Auth required? |
|-----------------------|------------------  |--------------|-----------------|
| `/login`               | `Login.jsx`       | AuthLayout   | No |
| `/register`            | `Register.jsx`    | AuthLayout   | No |
| `/`                    | `Home.jsx`        | MainLayout   | Yes |
| `/profile/:username`   | `Profile.jsx`     | MainLayout   | Yes |
| `/edit-profile`        | `EditProfile.jsx` | MainLayout   | Yes |
| `/search`              | `Search.jsx`      | MainLayout   | Yes |
| `/create`              | `CreatePost.jsx`  | MainLayout   | Yes |
| `*` (anything else)    | `NotFound.jsx`    | none         | No |

"Auth required" is enforced by `ProtectedRoute.jsx`, which currently checks
`AuthContext`'s mock `isAuthenticated` flag (true if a user object exists in
`localStorage`). Once real JWT auth exists, that flag should reflect a verified
token instead — see section 6.

---

## 4. API contract (`src/services/api.js`)

This is the **exact list of routes your Express server needs to expose**.
Everything is grouped into four objects. None of these functions are called
yet from the UI — they're ready and waiting.

### `authApi`
| Function              | Method | Path                   | Body                                  | Expected response |
|-----------------------|--------|------------------------|---------------------------------------|---|
| `login(credentials)`  | POST   | `/api/auth/login`      | `{ username, password }`              | `{ user, token }` |
| `register(payload)`   | POST   | `/api/auth/register`   | `{ name, email, username, password }` | `{ user, token }` |
| `logout()`            | POST   | `/api/auth/logout`     | — | `204` or `{ success: true }`      |
| `getCurrentUser()`    | GET    | `/api/auth/me`         | — (JWT in header) | `{ user }`        |

### `postsApi`
| Function | Method | Path | Body / Params | Expected response |
|---|---|---|---|---|
| `getFeed(params)` | GET | `/api/posts` | query params (pagination/cursor) | `{ posts: Post[] }` |
| `getPostById(postId)` | GET | `/api/posts/:id` | — | `{ post: Post }` |
| `createPost(formData)` | POST | `/api/posts` | multipart: `image`, `caption` | `{ post: Post }` |
| `deletePost(postId)` | DELETE | `/api/posts/:id` | — | `204` |
| `likePost(postId)` | POST | `/api/posts/:id/like` | — | `{ likesCount }` |
| `unlikePost(postId)` | DELETE | `/api/posts/:id/like` | — | `{ likesCount }` |
| `savePost(postId)` | POST | `/api/posts/:id/save` | — | `{ success: true }` |
| `unsavePost(postId)` | DELETE | `/api/posts/:id/save` | — | `{ success: true }` |
| `addComment(postId, text)` | POST | `/api/posts/:id/comments` | `{ text }` | `{ comment: Comment }` |
| `getComments(postId)` | GET | `/api/posts/:id/comments` | — | `{ comments: Comment[] }` |

### `usersApi`
| Function | Method | Path | Body | Expected response |
|---|---|---|---|---|
| `getUserByUsername(username)` | GET | `/api/users/:username` | — | `{ user: User }` |
| `updateProfile(payload)` | PUT | `/api/users/me` | `{ name, username, bio, avatar }` | `{ user: User }` |
| `followUser(userId)` | POST | `/api/users/:id/follow` | — | `{ success: true }` |
| `unfollowUser(userId)` | DELETE | `/api/users/:id/follow` | — | `{ success: true }` |
| `getFollowers(userId)` | GET | `/api/users/:id/followers` | — | `{ users: User[] }` |
| `getFollowing(userId)` | GET | `/api/users/:id/following` | — | `{ users: User[] }` |
| `getSuggestedUsers()` | GET | `/api/users/suggested` | — | `{ users: User[] }` |

### `searchApi`
| Function | Method | Path | Params | Expected response |
|---|---|---|---|---|
| `searchUsers(query)` | GET | `/api/search?q=...` | `q` | `{ users: User[] }` |

**Auth header**: every request through `apiClient` automatically attaches
`Authorization: Bearer <token>` if a token exists in `localStorage` (see the
request interceptor in `api.js`). Your backend should expect a standard JWT
bearer token on protected routes.

**Base URL**: controlled by `VITE_API_BASE_URL` in `.env` (see `.env.example`).
Defaults to `/api` if unset — convenient if you proxy the backend behind the
same origin during development.

---

## 5. Data shapes (use these as your Mongoose schema reference)

Taken directly from `src/utils/mockData.js` — this is what the UI expects on
the other end of each response above.

```ts
User {
  id: string
  username: string
  name: string
  avatar: string          // image URL
  bio: string
  followersCount: number
  followingCount: number
  postsCount: number
  isFollowing?: boolean   // relative to the requesting user, omitted for "me"
}

Post {
  id: string
  user: User               // populated, not just an id
  image: string             // image URL
  caption: string
  likesCount: number
  likedByMe: boolean
  savedByMe: boolean
  comments: Comment[]        // full section 5 shows only a couple returned inline;
                              // full list should come from GET /posts/:id/comments
  timestamp: string           // ISO 8601
}

Comment {
  id: string
  user: User    // at least { username, avatar }
  text: string
  timestamp: string   // ISO 8601
}

Story {
  id: string
  user: User
  viewed: boolean
  isOwn?: boolean
}
```

`formatRelativeTime()` and `formatCount()` in `utils/formatters.js` expect
`timestamp` as an ISO string and counts as plain numbers — don't pre-format
numbers or dates server-side, send raw values.

---

## 6. Where mock logic lives (swap these out first)

These are the exact spots with `// TODO` comments pointing at the real API
call to make. This is the complete list — nothing else touches fake data.

| File | What's mocked | Replace with |
|---|---|---|
| `context/AuthContext.jsx` | `login`, `register`, `logout` just set local state/localStorage | `authApi.login`, `authApi.register`, `authApi.logout`; store the returned JWT (e.g. in `localStorage.setItem('token', ...)` so the axios interceptor picks it up) |
| `components/Common/ProtectedRoute.jsx` | Trusts `AuthContext.isAuthenticated` (localStorage flag) | No change needed *if* `AuthContext` is updated correctly — this file just reads context |
| `pages/Home.jsx` | `mockPosts` after a fake 400ms delay | `postsApi.getFeed()` |
| `pages/Profile.jsx` | Looks up user in `mockCurrentUser`/`mockUsers` by username | `usersApi.getUserByUsername(username)`; posts grid uses `mockProfilePosts` — needs its own "get user's posts" endpoint (not yet in `api.js` — add one, e.g. `GET /api/users/:username/posts`) |
| `pages/EditProfile.jsx` | Saves to `AuthContext.updateUser` only | `usersApi.updateProfile(formData)`, then update context with the response |
| `pages/Search.jsx` | Filters `mockUsers` client-side | `searchApi.searchUsers(query)` |
| `pages/CreatePost.jsx` + `components/Modal/CreatePostModal.jsx` | Fakes a 600ms delay, shows a success toast | `postsApi.createPost(formData)` |
| `components/Post/PostCard.jsx` | Like/save/comment all update local component state only | `postsApi.likePost/unlikePost`, `postsApi.savePost/unsavePost`, `postsApi.addComment` |
| `components/ProfileCard/ProfileCard.jsx` | Follow button toggles local state only | `usersApi.followUser/unfollowUser` |
| `components/ProfileCard/SuggestedUsers.jsx` | Reads `mockUsers` prop passed from `Home.jsx` | `usersApi.getSuggestedUsers()` |

---

## 7. Auth flow today vs. what to build

**Today (mock):**
1. User submits the login form → `AuthContext.login()` ignores the actual
   credentials and just sets `mockCurrentUser` as the logged-in user.
2. That user object is saved to `localStorage` under `ig_clone_auth_user`
   so a page refresh keeps you "logged in."
3. `ProtectedRoute` just checks "is there a user object."

**What you need to build:**
1. `POST /api/auth/register` and `/login` should return `{ user, token }`
   where `token` is a signed JWT.
2. On the frontend side (small change needed in `AuthContext.jsx`), store
   the token via `localStorage.setItem('token', token)` — the axios request
   interceptor in `api.js` already reads that key and attaches it to every
   request automatically, so no other change is needed.
3. Protect your Express routes with standard JWT-verification middleware.
4. `GET /api/auth/me` should decode the bearer token and return the current
   user — useful for restoring a session on refresh instead of trusting
   localStorage blindly.

---

## 8. State management summary

- **Context API is used for exactly two things**, per the original spec:
  authentication (`AuthContext`) and toast notifications (`ToastContext`).
  Everything else is local `useState` inside the component/page that owns it
  (e.g. `PostCard` owns its own like/save/comment state).
- There is **no global store** (no Redux/Zustand) — intentional, keeps things
  simple until real API data + caching needs justify one.
- If you add data fetching later, consider introducing a query library
  (e.g. TanStack Query) rather than more Context — it wasn't added here to
  keep the dependency list minimal per the brief.

---

## 9. Environment variables

`client/.env.example`:
```
VITE_API_BASE_URL=http://localhost:5000/api
```
Copy to `.env` and point it at wherever your Express server runs. Vite only
exposes variables prefixed `VITE_` to the frontend.

---

## 10. Quick start checklist for backend integration

1. Stand up Express routes matching every path in section 4.
2. Shape every JSON response to match section 5.
3. In `AuthContext.jsx`, replace the three mock functions with real
   `authApi` calls and store the JWT.
4. Go through the table in section 6 top to bottom, swapping each mock call
   for its real `*Api` function.
5. Delete `utils/mockData.js` imports once nothing references them (keep the
   file around during development for quick UI testing without a live
   backend).
6. Set `VITE_API_BASE_URL` in `.env`.

That's the whole surface area — nothing else in the codebase talks to
mock data or fake auth.
