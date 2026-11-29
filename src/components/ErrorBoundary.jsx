import { Component } from "react";

// Catches crashes while rendering, so the whole app never goes blank
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("UI error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-md px-4 py-24 text-center">
          <h2 className="font-display text-2xl font-bold text-red-500">
            Something broke
          </h2>
          <p className="mt-2 text-muted">
            An unexpected error happened on this page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-gold-solid px-6 py-2 text-sm font-semibold text-black"
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;