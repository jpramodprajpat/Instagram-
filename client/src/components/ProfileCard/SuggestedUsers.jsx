import ProfileCard from './ProfileCard';

export default function SuggestedUsers({ users }) {
  return (
    <div className="rounded-lg">
      <div className="flex items-center justify-between px-1 pb-2">
        <span className="text-sm font-semibold text-ink-faint">Suggested for you</span>
        <button type="button" className="text-xs font-semibold text-ink">
          See All
        </button>
      </div>
      <div className="flex flex-col divide-y divide-hairline-soft">
        {users.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
