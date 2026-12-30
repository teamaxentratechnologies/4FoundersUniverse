import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** Optional custom fallback. Pass `null` to fail silently for non-critical effects. */
  fallback?: React.ReactNode;
  /** Use full-page recovery layout when wrapping the app root or routes. */
  fullScreen?: boolean;
  label?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Reusable React Error Boundary that isolates optional animation systems
 * (returning null when they fail) and provides a resilient, brand-consistent
 * recovery screen at the application or route level so the site never
 * collapses to a blank white screen.
 */
export default class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message =
      error instanceof Error ? error.message : 'An unexpected rendering error occurred.';
    return { hasError: true, errorMessage: message };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    const scope = this.props.label ? `[${this.props.label}]` : '[App]';
    // Keep a concise console error for diagnostics without crashing recovery.
    console.error(`ErrorBoundary caught error in ${scope}:`, error, info?.componentStack);
  }

  private handleReload = (): void => {
    try {
      window.sessionStorage.removeItem('4fu-chunk-reload');
    } catch {
      // Ignore restricted storage errors.
    }
    window.location.reload();
  };

  private handleGoHome = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
    if (window.location.pathname !== '/') {
      window.location.assign('/');
    } else {
      window.location.reload();
    }
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fallback !== undefined) {
      return this.props.fallback;
    }

    const containerClass = this.props.fullScreen
      ? 'grid min-h-screen place-items-center bg-[#070709] px-6 py-16 text-white light:bg-[#EEF2F7] light:text-slate-900'
      : 'grid min-h-[50vh] place-items-center px-6 py-16 text-white light:text-slate-900';

    return (
      <div className={containerClass} role="alert">
        <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#141418] p-8 text-center shadow-2xl light:border-slate-300 light:bg-white">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E50914] text-base font-black text-white shadow-lg shadow-[#E50914]/35">
            4
          </div>
          <h1 className="text-xl font-extrabold tracking-tight">
            We hit a temporary display issue
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#B3B3B3] light:text-slate-600">
            Something interrupted this view while loading. Reload the page or return to the homepage to continue exploring 4 Founders Universe.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="btn btn-red !px-5 !py-2.5 !text-sm"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              className="btn btn-outline !px-5 !py-2.5 !text-sm"
            >
              Go to Homepage
            </button>
          </div>
        </div>
      </div>
    );
  }
}
