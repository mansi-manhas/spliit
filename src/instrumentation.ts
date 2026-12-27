/** Next.js calls this once, when the server starts. */
export async function register() {
  // The OpenTelemetry SDK needs Node.js, and tracing stays off unless the
  // environment says where to send it.
  if (
    process.env.NEXT_RUNTIME === 'nodejs' &&
    process.env.OTEL_EXPORTER_OTLP_ENDPOINT
  ) {
    await import('./instrumentation.node')
  }
}
