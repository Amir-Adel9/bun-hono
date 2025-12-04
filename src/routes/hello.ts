import { Hono } from 'hono';

const helloRouter = new Hono().get('/', (c) => {
  return c.json({ message: 'Welcome to the API!' });
});

export default helloRouter;
