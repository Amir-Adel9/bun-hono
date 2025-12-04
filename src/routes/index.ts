import { Hono } from 'hono';

import { cors } from 'hono/cors';
import { logger } from 'hono/logger';

import helloRouter from './hello';
import authRouter from './auth';

const appRouter = new Hono()
  .basePath('/api')
  .use(cors(), logger())
  .route('/hello', helloRouter)
  .route('/auth', authRouter);

export type AppRouter = typeof appRouter;

export default appRouter;
