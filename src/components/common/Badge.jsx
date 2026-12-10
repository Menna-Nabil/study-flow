/**
 * Reusable pill badge for status, priority, or course codes.
 */
export function Badge({ children, variant = 'neutral' }) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}
