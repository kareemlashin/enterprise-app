import { Injectable, isDevMode } from '@angular/core';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  private readonly isDev = isDevMode();

  debug(message: string, ...data: unknown[]): void {
    if (this.isDev) {
      console.debug(`[DEBUG] ${message}`, ...data);
    }
  }

  info(message: string, ...data: unknown[]): void {
    if (this.isDev) {
      console.info(`[INFO] ${message}`, ...data);
    }
  }

  warn(message: string, ...data: unknown[]): void {
    console.warn(`[WARN] ${message}`, ...data);
  }

  error(message: string, error?: unknown, ...data: unknown[]): void {
    console.error(`[ERROR] ${message}`, error, ...data);
  }
}
