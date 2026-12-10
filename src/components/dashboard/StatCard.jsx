export function StatCard({ label, value, caption, icon }) {
  return (
    <div className="card stat-card">
      <div className="stat-card__top">
        <span className="page-subtitle">{label}</span>
        {icon && <span className="stat-card__icon">{icon}</span>}
      </div>
      <strong className="stat-card__value">{value}</strong>
      {caption && <small className="page-subtitle">{caption}</small>}
    </div>
  );
}
