const SIZE_MAP = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
};

/**
 * Simple spinner. Use `fullScreen` for page-level loading states.
 */
export default function Loader({ size = 'md', fullScreen = false }) {
  const spinner = (
    <div
      role="status"
      aria-label="Loading"
      className={`animate-spin rounded-full border-hairline border-t-ink ${SIZE_MAP[size]}`}
    />
  );

  if (fullScreen) {
    return <div className="flex min-h-[60vh] w-full items-center justify-center">{spinner}</div>;
  }

  return spinner;
}
