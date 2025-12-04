import appRouter from './routes';

Bun.serve({
  hostname: Bun.env.SERVER_HOST,
  port: Bun.env.SERVER_PORT,
  fetch: appRouter.fetch,
});

console.log(
  `API running at http://${Bun.env.SERVER_HOST}:${Bun.env.SERVER_PORT}/api`
);
