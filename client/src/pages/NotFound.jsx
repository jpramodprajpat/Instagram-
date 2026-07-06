import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold text-ink">Sorry, this page isn&apos;t available.</h1>
      <p className="max-w-sm text-sm text-ink-soft">
        The link you followed may be broken, or the page may have been removed.
      </p>
      <Link to="/" className="font-semibold text-brand-blue">
        Go back to Instagram
      </Link>
    </div>
  );
}
