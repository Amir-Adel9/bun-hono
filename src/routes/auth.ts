import { Hono } from 'hono';
import { auth } from '@/auth';

const authRouter = new Hono();

// Mount better-auth handler - matches official Hono integration pattern
authRouter.on(['POST', 'GET'], '*', (c) => {
  return auth.handler(c.req.raw);
});

export default authRouter;
