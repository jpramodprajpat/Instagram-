import { useEffect, useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import ProfileCard from '../components/ProfileCard/ProfileCard';
import Loader from '../components/Loader/Loader';
import { mockUsers } from '../utils/mockData';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    // TODO: replace with searchApi.searchUsers(query), debounce in production
    const timer = setTimeout(() => {
      const filtered = mockUsers.filter(
        (u) =>
          u.username.toLowerCase().includes(query.toLowerCase()) ||
          u.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <h1 className="mb-4 text-xl font-semibold text-ink">Search</h1>

      <div className="mb-4 flex items-center gap-2 rounded-lg bg-canvas px-3 py-2.5">
        <FiSearch size={18} className="text-ink-faint" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
            <FiX size={16} className="text-ink-faint" />
          </button>
        )}
      </div>

      {isLoading && <Loader />}

      {!isLoading && query && results.length === 0 && (
        <p className="pt-8 text-center text-sm text-ink-faint">No results for &ldquo;{query}&rdquo;</p>
      )}

      <div className="flex flex-col divide-y divide-hairline-soft">
        {results.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
