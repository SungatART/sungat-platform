/**
 * Simple Error Tracking Service Integration
 * This implements a fallback for centralized log management (e.g. Sentry/LogRocket style)
 */

interface ErrorMetrics {
  error: Error;
  errorInfo?: React.ErrorInfo;
  componentName?: string;
  timestamp: string;
  url: string;
  userAgent: string;
}

export const logErrorToService = async (
  error: Error,
  errorInfo?: React.ErrorInfo,
  componentName?: string
) => {
  const metrics: ErrorMetrics = {
    error,
    errorInfo,
    componentName,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    userAgent: navigator.userAgent,
  };

  // Log to console for development verification
  console.log("--- REMOTE ERROR LOG ---");
  console.log(metrics);
  console.log("------------------------");

  // Logic: In a real app, this would be an API call to a logging endpoint
  // fetch('/api/logs/error', { method: 'POST', body: JSON.stringify(metrics) });
};
