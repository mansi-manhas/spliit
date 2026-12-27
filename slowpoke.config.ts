/**
 * How Slowpoke (https://github.com/mansi-manhas/slowpoke-agent) starts Spliit,
 * fills its database and uses it. Slowpoke checks this file when it loads it.
 *
 * From a checkout of Slowpoke beside this one, with Docker running:
 *   pnpm flow --config ../spliit/slowpoke.config.ts
 */
import { data } from './slowpoke/data'
import { flows } from './slowpoke/flows'

const databaseUrl =
  'postgresql://postgres:slowpoke@localhost:55433/spliit?schema=public'

const slowpokeConfig = {
  app: {
    // The production server, as the Dockerfile runs it.
    start: 'node .next/standalone/server.js',
    url: 'http://localhost:3000',
    ready: '/api/health/readiness',
  },
  services: {
    start: 'docker compose -f slowpoke/compose.yaml up -d --wait',
    stop: 'docker compose -f slowpoke/compose.yaml stop',
  },
  prepare: [
    // Also runs the migrations and generates the Prisma client.
    'npm ci',
    'npm run build',
    'rm -rf .next/standalone/.next/static .next/standalone/public',
    'cp -R .next/static .next/standalone/.next/static',
    'cp -R public .next/standalone/public',
  ],
  env: {
    POSTGRES_PRISMA_URL: databaseUrl,
    POSTGRES_URL_NON_POOLING: databaseUrl,
    HOSTNAME: 'localhost',
    PORT: '3000',
    NEXT_TELEMETRY_DISABLED: '1',
  },
  database: { url: databaseUrl },
  data,
  flows,
}

export default slowpokeConfig
