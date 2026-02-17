/**
 * Centralised Logging Utility
 *
 * DESIGN RATIONALE:
 * - Provides a unified interface for institutional-grade error reporting.
 * - In a production environment, this would forward logs to a service like Sentry or Datadog.
 */

type LogLevel = "info" | "warn" | "error";

interface LogContext {
  component?: string;
  action?: string;
  userId?: string;
  [key: string]: unknown;
}

class Logger {
  private static instance: Logger;

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private formatMessage(
    level: LogLevel,
    message: string,
    context?: LogContext,
  ): string {
    const timestamp = new Date().toISOString();
    const contextString = context
      ? ` | Context: ${JSON.stringify(context)}`
      : "";
    return `[${timestamp}] [${level.toUpperCase()}] ${message}${contextString}`;
  }

  public info(message: string, context?: LogContext): void {
    console.info(this.formatMessage("info", message, context));
  }

  public warn(message: string, context?: LogContext): void {
    console.warn(this.formatMessage("warn", message, context));
  }

  public error(message: string, context?: LogContext): void {
    console.error(this.formatMessage("error", message, context));
  }
}

export const logger = Logger.getInstance();
