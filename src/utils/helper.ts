// Currency

export function formatCurrency(value: number, locale = 'en-IN'): string {
  return `₹${value.toLocaleString(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
}

export function formatLargeNumber(num: number): string {
  if (num >= 1_00_00_00_00_000) return `₹${(num / 1_00_00_00_00_000).toFixed(2)}L Cr`;
  if (num >= 1_00_00_00_000) return `₹${(num / 1_00_00_00_000).toFixed(2)}K Cr`;
  if (num >= 10_000_000) return `₹${(num / 10_000_000).toFixed(2)} Cr`;
  if (num >= 100_000) return `₹${(num / 100_000).toFixed(2)} L`;
  return `₹${num.toLocaleString('en-IN')}`;
}

export function formatChange(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}`;
}

// Date

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60_000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTimestamp(dateString: string): string {
  return new Date(dateString).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Format

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

export function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function stripTicker(ticker: string): string {
  return ticker.replace('.NS', '').replace('.BO', '');
}

// Logger

const isDev = __DEV__;

export const logger = {
  info(message: string, ...args: unknown[]): void {
    if (isDev) {
      console.warn(`[INFO] ${message}`, ...args);
    }
  },

  warn(message: string, ...args: unknown[]): void {
    if (isDev) {
      console.warn(`[WARN] ${message}`, ...args);
    }
  },

  error(message: string, ...args: unknown[]): void {
    console.warn(`[ERROR] ${message}`, ...args);
  },

  debug(message: string, ...args: unknown[]): void {
    if (isDev) {
      console.warn(`[DEBUG] ${message}`, ...args);
    }
  },
};

// Validation

export function isValidTicker(ticker: string): boolean {
  return /^[A-Z0-9]{1,10}(\.[A-Z]{2})?$/.test(ticker.toUpperCase());
}

export function isNonEmpty(value: string | null | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
