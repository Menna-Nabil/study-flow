/**
 * Reusable settings card shell: icon + title + description header and a body
 * supplied through the `children` prop (component composition).
 */
export function SettingsSection({
  id,
  icon,
  title,
  description,
  action,
  children,
  tone = 'default',
}) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      className={`card cf-settings-section cf-settings-section--${tone}`}
      aria-labelledby={headingId}
    >
      <header className="cf-settings-section__head">
        {icon ? (
          <span className="cf-settings-section__icon" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <div className="cf-settings-section__heading">
          <h2 id={headingId} className="cf-settings-section__title">
            {title}
          </h2>
          {description ? (
            <p className="cf-settings-section__description">{description}</p>
          ) : null}
        </div>
        {action ? <div className="cf-settings-section__action">{action}</div> : null}
      </header>

      <div className="cf-settings-section__body">{children}</div>
    </section>
  );
}

/**
 * One preference row: title + description on the left, a control on the right.
 * The control is passed through `children`.
 */
export function SettingsRow({ id, title, description, tag, children }) {
  return (
    <div className="cf-settings-row" id={id ? `row-${id}` : undefined} data-setting-row={id}>
      <div className="cf-settings-row__text">
        {tag ? (
          <span className="cf-settings-row__title">{title}</span>
        ) : (
          <label className="cf-settings-row__title" htmlFor={id}>
            {title}
          </label>
        )}
        {description ? (
          <p className="cf-settings-row__description">{description}</p>
        ) : null}
        {tag ? <span className="cf-settings-row__tag">{tag}</span> : null}
      </div>
      <div className="cf-settings-row__control">{children}</div>
    </div>
  );
}

