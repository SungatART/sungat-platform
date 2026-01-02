/**
 * Environment-aware logging utility for Mobile
 * Provides structured logging with different levels and automatic production filtering
 */

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  data?: unknown;
  context?: string;
}

class Logger {
  private isDevelopment: boolean;

  constructor() {
    // React Native / Expo global for development environment
    this.isDevelopment = __DEV__;
  }

  /**
   * Format log entry for display
   */
  private formatLogEntry(entry: LogEntry): string {
    const contextStr = entry.context ? `[${entry.context}]` : "";
    return `${entry.timestamp} ${entry.level.toUpperCase()} ${contextStr} ${
      entry.message
    }`;
  }

  /**
   * Create log entry object
   */
  private createLogEntry(
    level: LogLevel,
    message: string,
    data?: unknown,
    context?: string
  ): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      data,
      context,
    };
  }

  /**
   * Debug level logging (development only)
   */
  debug(message: string, data?: unknown, context?: string): void {
    if (!this.isDevelopment) return;

    const entry = this.createLogEntry("debug", message, data, context);
    console.debug(this.formatLogEntry(entry), data || "");
  }

  /**
   * Info level logging
   */
  info(message: string, data?: unknown, context?: string): void {
    const entry = this.createLogEntry("info", message, data, context);

    if (this.isDevelopment) {
      console.info(this.formatLogEntry(entry), data || "");
    }
  }

  /**
   * Warning level logging
   */
  warn(message: string, data?: unknown, context?: string): void {
    const entry = this.createLogEntry("warn", message, data, context);

    if (this.isDevelopment) {
      console.warn(this.formatLogEntry(entry), data || "");
    }
  }

  /**
   * Error level logging
   */
  error(message: string, error?: unknown, context?: string): void {
    const entry = this.createLogEntry("error", message, error, context);

    // Always log errors to console
    console.error(this.formatLogEntry(entry), error || "");
  }

  /**
   * Log user action for analytics
   */
  action(actionName: string, data?: unknown, context?: string): void {
    const entry = this.createLogEntry(
      "info",
      `User action: ${actionName}`,
      data,
      context
    );

    if (this.isDevelopment) {
      console.log(`🎯 ${this.formatLogEntry(entry)}`, data || "");
    }
  }

  /**
   * Log performance metric
   */
  performance(metricName: string, duration: number, context?: string): void {
    const entry = this.createLogEntry(
      "info",
      `Performance: ${metricName} took ${duration}ms`,
      { duration },
      context
    );

    if (this.isDevelopment) {
      console.log(`⚡ ${this.formatLogEntry(entry)}`);
    }
  }
}

// Export singleton instance
export const logger = new Logger();

// Export type for use in other files
export type { LogLevel, LogEntry };
