export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="state-box state-box--error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
