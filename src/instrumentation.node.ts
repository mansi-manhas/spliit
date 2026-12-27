import { NodeSDK } from '@opentelemetry/sdk-node'
import { PrismaInstrumentation } from '@prisma/instrumentation'

// Everything else is read from the standard OTEL_* environment variables.
// Next.js creates its own spans; Prisma's need its instrumentation.
new NodeSDK({
  serviceName: process.env.OTEL_SERVICE_NAME ?? 'spliit',
  instrumentations: [new PrismaInstrumentation()],
}).start()
