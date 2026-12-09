export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  appName: import.meta.env.VITE_APP_NAME || 'LapTopHub',
  enableMocks: import.meta.env.VITE_ENABLE_MOCKS !== 'false',
} as const;
