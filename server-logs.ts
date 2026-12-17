import { LoggerProvider, BatchLogRecordProcessor } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";

// Dedicated PostHog logger. Only lines emitted through `appLog` are exported;
// the app's own console output and loggers are not attached to this exporter.
const token = process.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.VITE_PUBLIC_POSTHOG_HOST;

let provider: LoggerProvider | null = null;
if (token && host) {
  provider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "site-marimou-server" }),
    processors: [
      new BatchLogRecordProcessor(
        new OTLPLogExporter({
          url: `${host.replace(/\/$/, "")}/i/v1/logs`,
          headers: { Authorization: `Bearer ${token}` },
        })
      ),
    ],
  });
} else if (process.env.NODE_ENV !== "production") {
  const missing = !token ? "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN" : "VITE_PUBLIC_POSTHOG_HOST";
  console.warn(`${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`);
}

const logger = provider?.getLogger("site-marimou-server") ?? null;

type Attributes = Record<string, string | number | boolean>;

// Fire-and-forget: records are batched and sent in the background.
export const appLog = {
  info(body: string, attributes?: Attributes) {
    logger?.emit({ severityText: "info", body, attributes });
  },
  error(body: string, attributes?: Attributes) {
    logger?.emit({ severityText: "error", body, attributes });
  },
};

// Flush buffered logs at shutdown only; never throws.
export async function shutdownLogs(): Promise<void> {
  try { await provider?.shutdown(); } catch { /* ignore */ }
}
