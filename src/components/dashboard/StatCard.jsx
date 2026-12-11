export function StatCard({ label, value, caption, icon, tone = 'pink' }) {
  return (
    <div className={`card cf-stat-card cf-stat-card--${tone}`}>
      <div className="cf-stat-card__top">
        <span className="cf-stat-card__label">{label}</span>
        {icon && (
          <span className={`cf-stat-card__icon cf-stat-card__icon--${tone}`}>
            {icon}
          </span>
        )}
      </div>
      <strong className="cf-stat-card__value">{value}</strong>
      {caption && <span className="cf-stat-card__hint">{caption}</span>}
    </div>
  );
}
