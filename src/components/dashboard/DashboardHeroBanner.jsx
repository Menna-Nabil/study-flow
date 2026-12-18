import { useState } from 'react';
import { CheckSquare, TrendingUp } from 'lucide-react';
import { useAppContext } from '../../context';

export function DashboardHeroBanner({
  completedCount = 3,
  weeklyPercent = 33,
  heroImageSrc = '/assets/hero-planner.png',
  onCreateTask,
  onPlanWeek,
}) {
  const { student } = useAppContext();
  const fullName = student?.fullName || student?.name || '';
  const firstName = fullName.trim().split(/\s+/)[0] || 'Student';
  const [imgBroken, setImgBroken] = useState(false);

  const showImage = Boolean(heroImageSrc) && !imgBroken;

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section className="card cf-hero-banner" aria-label="Welcome overview">
      <div className="cf-hero-banner__content">
        <div className="cf-hero-pill">
          <span className="cf-hero-pill__dot" aria-hidden="true" />
          <span>{todayLabel} · Your week is on track</span>
        </div>

        <h1 className="cf-hero-title">
          Make space for your{' '}
          <span className="cf-hero-title__accent">brightest ideas.</span>
        </h1>

        <p className="cf-hero-subtitle">
          Good morning, {firstName}. Your classes, deadlines, and little wins are
          all beautifully organized in one calm place.
        </p>

        <div className="cf-hero-actions">
          <button
            type="button"
            className="btn btn-primary cf-hero-cta"
            onClick={onCreateTask}
          >
            <span>+ Create a task</span>
          </button>

          <button
            type="button"
            className="cf-hero-link"
            onClick={onPlanWeek}
          >
            <span>Plan my week</span>
            <span aria-hidden="true">&gt;</span>
          </button>
        </div>
      </div>

      <div className="cf-hero-banner__visual">
        <div className="cf-hero-visual-box">
          {showImage ? (
            <img
              src={heroImageSrc}
              alt="Planner workspace illustration"
              className="cf-hero-image"
              onError={() => setImgBroken(true)}
            />
          ) : (
            <div className="cf-hero-placeholder">
              <span>Put image at public/assets/hero-planner.png</span>
            </div>
          )}

          <div className="cf-floating-chip cf-floating-chip--top">
            <span className="cf-floating-chip__icon cf-floating-chip__icon--success">
              <CheckSquare size={15} strokeWidth={2.2} />
            </span>
            <strong>{completedCount} tasks completed</strong>
          </div>

          <div className="cf-floating-chip cf-floating-chip--bottom">
            <span className="cf-floating-chip__icon cf-floating-chip__icon--pink">
              <TrendingUp size={15} strokeWidth={2.2} />
            </span>
            <strong>{weeklyPercent}% this week</strong>
          </div>
        </div>
      </div>
    </section>
  );
}