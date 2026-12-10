export function SkeletonLoader({ rows = 3 }) {
  return (
    <div className="card" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="skeleton-line" />
      ))}
    </div>
  );
}
