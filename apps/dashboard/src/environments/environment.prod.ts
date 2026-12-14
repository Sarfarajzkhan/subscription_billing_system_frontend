import { AppEnvironment } from '@subscript-frontend/core';

/**
 * Production environment configuration.
 *
 * Swapped in for production builds via `fileReplacements` in
 * apps/dashboard/project.json. `apiUrl` points to the deployed backend (Render)
 * base URL.
 */
export const environment: AppEnvironment = {
  production: true,
  apiUrl: 'https://subscription-billing-api-43be.onrender.com/api',
  // Never mock in production builds.
  useMocks: false,
};
