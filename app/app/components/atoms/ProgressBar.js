export default function ProgressBar({ percentage }) {
  // Ensure percentage is between 0 and 100
  const validPercentage = Math.min(Math.max(percentage, 0), 100);

  return (
    <section className="w-full" aria-labelledby="progress-label">
      <header className="mb-2 flex justify-between text-sm">
        <span id="progress-label" className="font-medium text-gray-700">
          Progress
        </span>
        <span className="font-semibold text-blue-600" aria-live="polite">
          {validPercentage.toFixed(0)}%
        </span>
      </header>
      <meter
        className="h-3 w-full overflow-hidden rounded-full bg-gray-200"
        role="progressbar"
        aria-valuenow={validPercentage}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-labelledby="progress-label"
        aria-describedby="progress-percentage"
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${validPercentage}%` }}
          aria-hidden="true"
        />
      </meter>
      <span id="progress-percentage" className="sr-only">
        {validPercentage.toFixed(0)}% complete
      </span>
    </section>
  );
}