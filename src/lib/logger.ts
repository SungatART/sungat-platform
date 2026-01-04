/**
 * Environment-aware logging utility
 * Provides structured logging with different levels and automatic production filtering
 */

import { supabase } from "./supabase";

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
  private enableRemoteLogging: boolean;

  constructor() {
    this.isDevelopment = import.meta.env.DEV;
    this.enableRemoteLogging =
      import.meta.env.VITE_ENABLE_REMOTE_LOGGING === "true";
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
   * Send log to remote service (if enabled)
   */
  private async sendToRemote(entry: LogEntry): Promise<void> {
    if (!this.enableRemoteLogging) return;

    try {
      const { error } = await supabase.from("application_logs").insert({
        level: entry.level,
        message: entry.message,
        timestamp: entry.timestamp,
        data: entry.data as any, // Cast to any to match Json type
        context: entry.context,
      });

      if (error) {
        console.error("Failed to send log to Supabase:", error);
      }
    } catch (error) {
      // Silently fail - don't want logging to break the app
      console.error("Failed to send log to remote service:", error);
    }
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

    this.sendToRemote(entry);
  }

  /**
   * Warning level logging
   */
  warn(message: string, data?: unknown, context?: string): void {
    const entry = this.createLogEntry("warn", message, data, context);

    if (this.isDevelopment) {
      console.warn(this.formatLogEntry(entry), data || "");
    }

    this.sendToRemote(entry);
  }

  /**
   * Error level logging
   */
  error(message: string, error?: unknown, context?: string): void {
    const entry = this.createLogEntry("error", message, error, context);

    // Always log errors to console
    console.error(this.formatLogEntry(entry), error || "");

    this.sendToRemote(entry);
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

    this.sendToRemote(entry);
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

    this.sendToRemote(entry);
  }

  /**
   * Group related logs (development only)
   */
  group(label: string, callback: () => void): void {
    if (!this.isDevelopment) {
      callback();
      return;
    }

    console.group(label);
    callback();
    console.groupEnd();
  }

  /**
   * Log table data (development only)
   */
  table(data: unknown, context?: string): void {
    if (!this.isDevelopment) return;

    if (context) {
      console.log(`[${context}]`);
    }
    console.table(data);
  }
}

// Export singleton instance
export const logger = new Logger();

// Export type for use in other files
export type { LogLevel, LogEntry };
