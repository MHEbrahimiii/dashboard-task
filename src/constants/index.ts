
export const QUERY_KEYS = {
  USERS: 'users',
  PRODUCTS: 'products',
  DASHBOARD_STATS: 'dashboard-stats',
} as const

export const DEFAULT_LIMITS = {
  USERS: 30,
  PRODUCTS: 30,
} as const

export const QUERY_CONFIG = {
  RETRY: 2,
  RETRY_DELAY: 1000,
  STALE_TIME: 60 * 1000, 
  GC_TIME: 5 * 60 * 1000, 
} as const

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
} as const
