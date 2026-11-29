import { useEffect, useState } from "react";
import { ApiError } from "../utils/api";

// Usage: useFetch(getProduct, id) -> calls getProduct(signal, id)
function useFetch(fetcher, param) {
  const [attempt, setAttempt] = useState(0);

  // The result remembers which request it belongs to
  const [result, setResult] = useState({ requestId: null, data: null, error: null });

  // Changes whenever the param changes or the user presses "Try again"
  const requestId = `${param ?? ""}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    fetcher(controller.signal, param)
      .then((data) => {
        setResult({ requestId, data, error: null });
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // component left the page

        // Turn unexpected errors into a friendly ApiError
        const error =
          err instanceof ApiError
            ? err
            : new ApiError("Something went wrong. Please try again.", "unknown");

        setResult({ requestId, data: null, error });
      });

    // Cancel the request if the page changes before it finishes
    return () => controller.abort();
  }, [fetcher, param, attempt, requestId]);

  // No saved result for the current request yet means we are still loading
  const loading = result.requestId !== requestId;

  const retry = () => setAttempt((current) => current + 1);

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    retry,
  };
}

export default useFetch;