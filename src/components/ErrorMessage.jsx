// Title for each error type created in utils/api.js
const TITLES = {
  offline: "You're offline",
  timeout: "Request timed out",
  network: "Connection problem",
  http: "Server error",
  notfound: "Not found",
  parse: "Unexpected response",
};

function ErrorMessage({ error, onRetry }) {
  const title = TITLES[error?.type] || "Something went wrong";
  const message =
    error?.message || "An unexpected error happened. Please try again.";

  // Retrying a missing item makes no sense
  const canRetry = onRetry && error?.type !== "notfound";

  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center"
    >
      <h2 className="font-display text-xl font-bold text-red-500">{title}</h2>
      <p className="mt-2 text-muted">{message}</p>
      <p className="mt-2 text-muted">{message}</p>
      {error?.detail && (
        <p className="mt-2 text-xs text-muted">Details: {error.detail}</p>
      )}

      {canRetry && (
        <button
          onClick={onRetry}
          className="mt-6 rounded-full bg-gold-solid px-6 py-2 text-sm font-semibold text-black transition hover:bg-gold-light"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
