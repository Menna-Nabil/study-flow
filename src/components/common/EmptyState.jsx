export function EmptyState({
  title = 'Nothing here yet',
  description = 'Items you add will appear here.',
  action,
}) {
  return (
    <div className="state-box">
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
