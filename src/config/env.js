const env = {
  appName: import.meta.env.VITE_APP_NAME || 'Application',

  environment: import.meta.env.VITE_APP_ENV || 'development',

  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,

  apiTimeout: Number(
    import.meta.env.VITE_API_TIMEOUT || 30000
  ),

  enableLogs: import.meta.env.VITE_ENABLE_LOGS === 'true',
};

if (!env.apiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is not configured');
}

export default env;