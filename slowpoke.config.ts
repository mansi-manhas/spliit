// @ts-nocheck Only Slowpoke reads this file, so the app's own type check skips it.
import { data } from "./slowpoke/data";
import { flows } from "./slowpoke/flows";

const config = {
  app: {
    start: "npm run start",
    url: "http://localhost:3000",
  },
  prepare: [
    "npm ci",
    "npm run build",
  ],
  database: {
    type: "postgres",
    // docker: a new one for each run. local: a separate one on your own server. own: an empty one that you made.
    mode: "docker",
    version: "17-alpine",
    // The variables that the app reads its database's address from.
    env: {
      POSTGRES_PRISMA_URL: "{url}",
      POSTGRES_URL_NON_POOLING: "{url}",
    },
    setup: [
      "npx prisma migrate deploy",
    ],
  },
  data,
  flows,
};

export default config;
