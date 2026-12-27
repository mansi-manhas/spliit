import { SpanStatusCode, trace } from '@opentelemetry/api'

const tracer = trace.getTracer('spliit-trpc')

/**
 * Gives a procedure its own span. The browser sends several calls in one
 * request, and without this their database work is mixed together under that
 * request. Does nothing while tracing is off (see src/instrumentation.ts).
 */
export function traceProcedure<Result extends { ok: boolean }>(
  path: string,
  type: string,
  run: () => Promise<Result>,
): Promise<Result> {
  return tracer.startActiveSpan(
    path,
    {
      attributes: {
        'rpc.system.name': 'trpc',
        'rpc.method': path,
        'trpc.type': type,
      },
    },
    async (span) => {
      try {
        // tRPC reports a failed procedure in the result instead of throwing.
        const result = await run()
        if (!result.ok) span.setStatus({ code: SpanStatusCode.ERROR })
        return result
      } finally {
        span.end()
      }
    },
  )
}
