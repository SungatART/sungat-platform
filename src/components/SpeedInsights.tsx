import { SpeedInsights } from '@vercel/speed-insights/react';

/**
 * SpeedInsights Component
 * 
 * Integrates Vercel Speed Insights to track performance metrics.
 * This component should be rendered at the root level of the application.
 * 
 * Speed Insights tracks Web Vitals and helps identify performance issues.
 * Data is sent to Vercel's dashboard and can be viewed at https://vercel.com/dashboard
 */
export function SpeedInsightsComponent() {
  return <SpeedInsights />;
}
