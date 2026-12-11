import { ProgressBar } from '../common';

export function TaskOverviewChart({
  total = 0,
  todo = 0,
  inProgress = 0,
  completed = 0,
}) {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  const doneDash = total > 0 ? (completed / total) * circumference : 0;
  const progressDash = total > 0 ? (inProgress / total) * circumference : 0;
  const todoDash = total > 0 ? (todo / total) * circumference : 0;

  const safeTotal = total > 0 ? total : 1;
  const safeCompleted = total > 0 ? completed : 0;

  return (
    <div className="card cf-overview-card cf-overview-motion">
      <style>{`
        @keyframes cfOverviewEnter {
          0% {
            opacity: 0;
            transform: translateY(12px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes cfDonutCenterPop {
          0% {
            opacity: 0;
            transform: scale(0.84);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes cfOverviewPillEnter {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes cfOverviewShine {
          0% {
            transform: translateX(-120%);
          }
          55%, 100% {
            transform: translateX(220%);
          }
        }

        .cf-overview-motion {
          animation: cfOverviewEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
          transition:
            transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.22s ease,
            box-shadow 0.22s ease,
            background-color 0.22s ease;
        }

        .cf-overview-motion:hover {
          transform: translateY(-2px);
          border-color: rgba(236, 72, 153, 0.38);
          box-shadow: 0 12px 24px rgba(236, 72, 153, 0.08);
        }

        .cf-overview-motion .cf-overview-percent {
          display: inline-block;
          animation: cfDonutCenterPop 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .cf-overview-motion:hover .cf-overview-percent {
          transform: scale(1.06);
          filter: brightness(1.06);
        }

        .cf-overview-motion .cf-donut-ring {
          overflow: visible;
        }

        .cf-overview-motion .cf-donut-segment {
          stroke-linecap: round;
          transition:
            stroke-dasharray 0.75s cubic-bezier(0.22, 1, 0.36, 1),
            stroke-dashoffset 0.75s cubic-bezier(0.22, 1, 0.36, 1),
            stroke-width 0.2s ease,
            opacity 0.2s ease,
            filter 0.2s ease;
        }

        .cf-overview-motion .cf-donut-ring:hover .cf-donut-segment {
          opacity: 0.72;
        }

        .cf-overview-motion .cf-donut-ring .cf-donut-segment:hover {
          opacity: 1;
          stroke-width: 14;
          filter: drop-shadow(0 0 6px rgba(225, 29, 116, 0.28));
        }

        .cf-overview-motion .cf-donut-center {
          transform-box: fill-box;
          transform-origin: center;
          animation: cfDonutCenterPop 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
        }

        .cf-overview-motion .progress-fill {
          position: relative;
          overflow: hidden;
          transition: width 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .cf-overview-motion .progress-fill::after {
          content: '';
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.45),
            transparent
          );
          animation: cfOverviewShine 2.9s ease-in-out infinite;
        }

        .cf-overview-motion .cf-overview-pill {
          animation: cfOverviewPillEnter 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
          transition:
            transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.18s ease,
            background-color 0.18s ease,
            box-shadow 0.18s ease;
        }

        .cf-overview-motion .cf-overview-pill:nth-child(1) {
          animation-delay: 0.16s;
        }
        .cf-overview-motion .cf-overview-pill:nth-child(2) {
          animation-delay: 0.23s;
        }
        .cf-overview-motion .cf-overview-pill:nth-child(3) {
          animation-delay: 0.3s;
        }

        .cf-overview-motion .cf-overview-pill:hover {
          transform: translateY(-2px);
          border-color: rgba(244, 114, 182, 0.55);
          box-shadow: 0 6px 14px rgba(236, 72, 153, 0.09);
        }

        .cf-overview-motion .cf-overview-pill .cf-dot {
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .cf-overview-motion .cf-overview-pill:hover .cf-dot {
          transform: scale(1.3);
        }

        [data-theme='dark'] .cf-overview-motion {
          background: #22192a;
          border-color: rgba(244, 114, 182, 0.24);
        }

        [data-theme='dark'] .cf-overview-motion:hover {
          border-color: #f472b6;
          box-shadow: 0 12px 26px rgba(0, 0, 0, 0.35);
        }

        [data-theme='dark'] .cf-overview-motion .cf-overview-pill {
          background: #492940;
          border-color: rgba(244, 114, 182, 0.25);
        }

        @media (prefers-reduced-motion: reduce) {
          .cf-overview-motion,
          .cf-overview-motion .cf-overview-percent,
          .cf-overview-motion .cf-donut-segment,
          .cf-overview-motion .cf-donut-center,
          .cf-overview-motion .progress-fill,
          .cf-overview-motion .progress-fill::after,
          .cf-overview-motion .cf-overview-pill,
          .cf-overview-motion .cf-overview-pill .cf-dot {
            animation: none !important;
            transition: none !important;
          }

          .cf-overview-motion:hover,
          .cf-overview-motion:hover .cf-overview-percent,
          .cf-overview-motion .cf-donut-ring .cf-donut-segment:hover,
          .cf-overview-motion .cf-overview-pill:hover,
          .cf-overview-motion .cf-overview-pill:hover .cf-dot {
            transform: none !important;
            filter: none !important;
          }
        }
      `}</style>

      <div className="cf-overview-header">
        <div>
          <h2 className="cf-section-title">Task overview</h2>
          <p className="page-subtitle">{total} tasks this semester</p>
        </div>
        <span className="cf-overview-percent">{completionRate}%</span>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0.5rem 0',
        }}
      >
        <svg
          className="cf-donut-ring"
          width="128"
          height="128"
          viewBox="0 0 112 112"
          role="img"
          aria-label={`Task overview: ${completed} completed, ${inProgress} in progress, ${todo} to do`}
        >
          <circle
            cx="56"
            cy="56"
            r={radius}
            fill="none"
            stroke="var(--color-surface-muted)"
            strokeWidth="12"
          />
          {total > 0 && (
            <>
              <circle
                className="cf-donut-segment"
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="var(--color-success)"
                strokeWidth="12"
                strokeDasharray={`${doneDash} ${circumference}`}
                strokeDashoffset={0}
                transform="rotate(-90 56 56)"
              />
              <circle
                className="cf-donut-segment"
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="12"
                strokeDasharray={`${progressDash} ${circumference}`}
                strokeDashoffset={-doneDash}
                transform="rotate(-90 56 56)"
              />
              <circle
                className="cf-donut-segment"
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="var(--color-text-muted)"
                strokeWidth="12"
                strokeDasharray={`${todoDash} ${circumference}`}
                strokeDashoffset={-(doneDash + progressDash)}
                transform="rotate(-90 56 56)"
              />
            </>
          )}
          <g className="cf-donut-center">
            <text
              x="56"
              y="53"
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fill="var(--color-text)"
            >
              {completed}
            </text>
            <text
              x="56"
              y="68"
              textAnchor="middle"
              fontSize="10"
              fill="var(--color-text-muted)"
            >
              completed
            </text>
          </g>
        </svg>
      </div>

      <ProgressBar
        value={safeCompleted}
        max={safeTotal}
        label="Completion rate"
      />

      <div className="cf-overview-stats">
        <span className="cf-overview-pill">
          <span className="cf-dot cf-dot--todo" aria-hidden="true" />
          To do: {todo}
        </span>
        <span className="cf-overview-pill">
          <span className="cf-dot cf-dot--progress" aria-hidden="true" />
          In progress: {inProgress}
        </span>
        <span className="cf-overview-pill">
          <span className="cf-dot cf-dot--done" aria-hidden="true" />
          Completed: {completed}
        </span>
      </div>
    </div>
  );
}