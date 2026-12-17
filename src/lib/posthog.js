import posthog from 'posthog-js';

const token = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST;

if (token) {
  posthog.init(token, {
    api_host: host || undefined,
    defaults: '2025-05-24',
    // Captura erros não tratados (window.onerror e unhandledrejection) no PostHog.
    capture_exceptions: true,
  });
} else if (import.meta.env.DEV) {
  console.error(
    'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured'
  );
}

export default posthog;
