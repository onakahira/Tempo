export default function Spinner({ size = 'md' }) {
  const sizeClasses = {
    sm: 'h-8 w-8 border-2',
    md: 'h-12 w-12 border-4',
    lg: 'h-16 w-16 border-4',
  };

  return (
    <aside
      className={`${sizeClasses[size]} animate-spin rounded-full border-blue-600 border-t-transparent`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </aside>
  );
}