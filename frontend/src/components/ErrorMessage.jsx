const ErrorMessage = ({ message, onRetry }) => {
  if (!message) {
    return null;
  }

  return (
    <div className="error-message" role="alert">
      <div>
        <strong>Unable to load dashboard</strong>
        <p>{message}</p>
      </div>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
