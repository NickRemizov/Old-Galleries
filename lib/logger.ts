/**
 * Unified logging system for the application
 * Replaces mixed console.log patterns with consistent logger
 */
export const logger = {
  debug: (component: string, message: string, data?: any) => {
    console.log(`[DEBUG][${component}] ${message}`, data !== undefined ? data : "")
  },
  info: (component: string, message: string, data?: any) => {
    console.log(`[INFO][${component}] ${message}`, data !== undefined ? data : "")
  },
  warn: (component: string, message: string, data?: any) => {
    console.warn(`[WARN][${component}] ${message}`, data !== undefined ? data : "")
  },
  error: (component: string, message: string, data?: any) => {
    console.error(`[ERROR][${component}] ${message}`, data !== undefined ? data : "")
  },
}
